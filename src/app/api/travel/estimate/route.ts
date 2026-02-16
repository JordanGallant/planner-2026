import { NextRequest, NextResponse } from 'next/server';
import { estimateTravel } from '@/services/travel/estimator';
import { saveTravelEstimates, getHackathonById, upsertHackathon } from '@/lib/json-store';
import { getCheapestMode } from '@/services/travel/estimator';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { hackathonId, city, lat, lng } = body;

  if (!hackathonId || !city) {
    return NextResponse.json({ error: 'Missing hackathonId or city' }, { status: 400 });
  }

  const estimates = estimateTravel(hackathonId, city, lat, lng);

  if (estimates.length === 0) {
    return NextResponse.json({ error: 'Could not estimate travel. City not found.' }, { status: 404 });
  }

  await saveTravelEstimates(estimates);

  // Update hackathon with cheapest option
  const hackathon = await getHackathonById(hackathonId);
  if (hackathon) {
    const cheapest = getCheapestMode(estimates);
    if (cheapest) {
      hackathon.travelEstimateEur = cheapest.estimatedPriceEur;
      hackathon.cheapestTravelMode = cheapest.mode === 'budget_flight' ? 'flight' : cheapest.mode;
      hackathon.totalEstimatedCostEur = cheapest.estimatedPriceEur;
      await upsertHackathon(hackathon);
    }
  }

  return NextResponse.json({ estimates });
}
