import { generateId } from '@/lib/utils';
import { lookupCity } from '@/lib/constants';
import { estimateTravel, getCheapestMode } from '@/services/travel/estimator';
import { detectAccommodation } from '@/services/llm/accommodation-detector';
import { upsertHackathon, saveTravelEstimates } from '@/lib/json-store';
import type { Hackathon, TravelEstimate } from '@/lib/types';

interface CreateHackathonInput {
  name: string;
  city: string;
  country: string;
  dateStart?: string;
  dateEnd?: string;
  description?: string;
  topics?: string[];
}

interface CreateHackathonResult {
  hackathon: Hackathon;
  travelEstimates: TravelEstimate[];
}

export async function createHackathonPipeline(
  input: CreateHackathonInput
): Promise<CreateHackathonResult> {
  const id = generateId([input.name, input.city]);

  // Look up city coordinates
  const cityCoords = lookupCity(input.city);
  const lat = cityCoords?.lat ?? 0;
  const lng = cityCoords?.lng ?? 0;

  // Estimate travel from Utrecht
  const travelEstimates = estimateTravel(id, input.city, lat, lng);
  const cheapest = getCheapestMode(travelEstimates);

  // Detect accommodation via LLM if description provided
  let accommodationProvided: 'yes' | 'no' | 'unknown' = 'unknown';
  let accommodationNotes = '';
  if (input.description) {
    const accomResult = await detectAccommodation(input.name, input.description);
    accommodationProvided = accomResult.provided;
    accommodationNotes = accomResult.notes;
  }

  const hackathon: Hackathon = {
    id,
    name: input.name,
    source: 'manual',
    sourceUrl: '',
    registrationUrl: null,
    city: input.city,
    country: input.country,
    latitude: lat,
    longitude: lng,
    dateStart: input.dateStart || '',
    dateEnd: input.dateEnd || '',
    topics: input.topics || [],
    description: input.description || '',
    accommodationProvided,
    accommodationNotes,
    travelEstimateEur: cheapest?.estimatedPriceEur ?? null,
    cheapestTravelMode: cheapest ? (cheapest.mode === 'budget_flight' ? 'flight' : cheapest.mode) : null,
    totalEstimatedCostEur: cheapest?.estimatedPriceEur ?? null,
    isBookmarked: false,
    scrapedAt: new Date().toISOString(),
  };

  await upsertHackathon(hackathon);
  if (travelEstimates.length > 0) {
    await saveTravelEstimates(travelEstimates);
  }

  return { hackathon, travelEstimates };
}
