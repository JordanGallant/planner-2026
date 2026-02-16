import { NextResponse } from 'next/server';
import { scrapeDevpost } from '@/services/scrapers/devpost';
import { scrapeMLH } from '@/services/scrapers/mlh';
import { scrapeEventbrite } from '@/services/scrapers/eventbrite';
import { estimateTravel, getCheapestMode } from '@/services/travel/estimator';
import { detectAccommodation } from '@/services/llm/accommodation-detector';
import { upsertHackathons, addScrapeLog } from '@/lib/json-store';
import type { Hackathon } from '@/lib/types';

export async function POST() {
  const allHackathons: Hackathon[] = [];
  const sources = [
    { name: 'devpost', fn: scrapeDevpost },
    { name: 'mlh', fn: scrapeMLH },
    { name: 'eventbrite', fn: scrapeEventbrite },
  ];

  for (const { name, fn } of sources) {
    try {
      const results = await fn();
      allHackathons.push(...results);

      await addScrapeLog({
        source: name,
        type: 'hackathon',
        timestamp: new Date().toISOString(),
        itemsFound: results.length,
        status: 'success',
      });
    } catch (error) {
      await addScrapeLog({
        source: name,
        type: 'hackathon',
        timestamp: new Date().toISOString(),
        itemsFound: 0,
        status: 'error',
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  // Enrich each hackathon with travel estimates and accommodation detection
  for (const hackathon of allHackathons) {
    try {
      // Travel estimates
      const estimates = estimateTravel(hackathon.id, hackathon.city, hackathon.latitude, hackathon.longitude);
      const cheapest = getCheapestMode(estimates);
      if (cheapest) {
        hackathon.travelEstimateEur = cheapest.estimatedPriceEur;
        hackathon.cheapestTravelMode = cheapest.mode === 'budget_flight' ? 'flight' : cheapest.mode;
        hackathon.totalEstimatedCostEur = cheapest.estimatedPriceEur;
      }

      // Accommodation detection (only if description exists and LLM is configured)
      if (hackathon.description && process.env.OPEN_ROUTER_API_KEY !== 'your-key-here') {
        const accom = await detectAccommodation(hackathon.name, hackathon.description);
        hackathon.accommodationProvided = accom.provided;
        hackathon.accommodationNotes = accom.notes;
      }
    } catch {
      // Continue with next hackathon
    }
  }

  await upsertHackathons(allHackathons);

  return NextResponse.json({
    count: allHackathons.length,
    message: `Scraped ${allHackathons.length} hackathons from ${sources.length} sources`,
  });
}
