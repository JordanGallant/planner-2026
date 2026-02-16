import { UTRECHT, lookupCity } from '@/lib/constants';
import { haversineDistance } from './distance';
import { estimateBus, estimateTrain, estimateFlight, type PriceEstimate } from './price-models';
import type { TravelEstimate } from '@/lib/types';

export function estimateTravel(
  hackathonId: string,
  city: string,
  lat?: number,
  lng?: number
): TravelEstimate[] {
  let destLat = lat;
  let destLng = lng;

  if (destLat === undefined || destLng === undefined) {
    const lookup = lookupCity(city);
    if (!lookup) return [];
    destLat = lookup.lat;
    destLng = lookup.lng;
  }

  const distance = haversineDistance(UTRECHT.lat, UTRECHT.lng, destLat, destLng);

  const estimates: PriceEstimate[] = [
    estimateBus(distance, city),
    estimateTrain(distance, city),
    estimateFlight(distance, city),
  ].filter((e): e is PriceEstimate => e !== null);

  return estimates.map(e => ({
    hackathonId,
    mode: e.mode,
    provider: e.provider,
    estimatedPriceEur: e.estimatedPriceEur,
    estimatedDurationHours: e.estimatedDurationHours,
    bookingUrl: e.bookingUrl,
  }));
}

export function getCheapestMode(estimates: TravelEstimate[]): TravelEstimate | null {
  if (estimates.length === 0) return null;
  return estimates.reduce((cheapest, e) =>
    e.estimatedPriceEur < cheapest.estimatedPriceEur ? e : cheapest
  );
}
