import type { TravelEstimate } from '@/lib/types';

export interface PriceEstimate {
  mode: TravelEstimate['mode'];
  provider: string;
  estimatedPriceEur: number;
  estimatedDurationHours: number;
  bookingUrl: string;
}

export function estimateBus(distanceKm: number, city: string): PriceEstimate | null {
  if (distanceKm > 1500) return null;

  const pricePerKm = 0.05;
  const roundTrip = Math.round(distanceKm * pricePerKm * 1.8);
  const speedKmh = 60;
  const duration = Math.round((distanceKm / speedKmh) * 10) / 10;

  const searchCity = encodeURIComponent(city);
  const bookingUrl = `https://www.flixbus.com/bus-routes?route=Utrecht-${searchCity}`;

  return {
    mode: 'bus',
    provider: 'Flixbus',
    estimatedPriceEur: Math.max(roundTrip, 20),
    estimatedDurationHours: duration,
    bookingUrl,
  };
}

export function estimateTrain(distanceKm: number, city: string): PriceEstimate | null {
  if (distanceKm > 1200) return null;

  const pricePerKm = distanceKm < 300 ? 0.08 : 0.10;
  const roundTrip = Math.round(distanceKm * pricePerKm * 1.8);
  const speedKmh = distanceKm < 500 ? 120 : 100;
  const duration = Math.round((distanceKm / speedKmh) * 10) / 10;

  const searchCity = encodeURIComponent(city);
  const bookingUrl = `https://www.nsinternational.com/en/traintickets/#/search/Utrecht/${searchCity}`;

  return {
    mode: 'train',
    provider: 'NS International / DB',
    estimatedPriceEur: Math.max(roundTrip, 30),
    estimatedDurationHours: duration,
    bookingUrl,
  };
}

export function estimateFlight(distanceKm: number, city: string): PriceEstimate | null {
  if (distanceKm < 500) return null;

  // Flat range model for budget flights
  let price: number;
  if (distanceKm < 1000) {
    price = 50 + Math.round((distanceKm - 500) * 0.06);
  } else if (distanceKm < 2000) {
    price = 80 + Math.round((distanceKm - 1000) * 0.04);
  } else {
    price = 120 + Math.round((distanceKm - 2000) * 0.02);
  }
  const roundTrip = Math.round(price * 1.8);

  const flightHours = 1 + distanceKm / 800;
  const totalHours = Math.round((flightHours + 3) * 10) / 10; // +3h for airport overhead

  const searchCity = encodeURIComponent(city);
  const bookingUrl = `https://www.google.com/travel/flights?q=flights+from+Amsterdam+to+${searchCity}`;

  return {
    mode: 'budget_flight',
    provider: 'Ryanair / EasyJet / Transavia',
    estimatedPriceEur: Math.max(roundTrip, 60),
    estimatedDurationHours: totalHours,
    bookingUrl,
  };
}
