import * as cheerio from 'cheerio';
import { delay } from '../cache';
import { generateId } from '@/lib/utils';
import { lookupCity, EUROPEAN_COUNTRIES } from '@/lib/constants';
import type { Hackathon } from '@/lib/types';

export async function scrapeMLH(): Promise<Hackathon[]> {
  const hackathons: Hackathon[] = [];
  const url = 'https://mlh.io/seasons/2026/events';

  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; PlannerBot/1.0)',
      },
    });

    if (!response.ok) return [];

    const html = await response.text();
    const $ = cheerio.load(html);

    const events = $('.event-wrapper, .container .row .event');

    events.each((_, el) => {
      try {
        const $el = $(el);
        const name = $el.find('.event-name, h3').first().text().trim();
        const sourceUrl = $el.find('a').first().attr('href') || '';
        const locationText = $el.find('.event-location, .location').text().trim();
        const dateText = $el.find('.event-date, .date').text().trim();

        if (!name) return;

        const { city, country } = parseMLHLocation(locationText);
        if (!country || !EUROPEAN_COUNTRIES.includes(country as typeof EUROPEAN_COUNTRIES[number])) return;

        const coords = lookupCity(city);
        const { dateStart, dateEnd } = parseMLHDates(dateText);

        const hackathon: Hackathon = {
          id: generateId([name, city, dateStart]),
          name,
          source: 'mlh',
          sourceUrl: sourceUrl.startsWith('http') ? sourceUrl : `https://mlh.io${sourceUrl}`,
          registrationUrl: sourceUrl.startsWith('http') ? sourceUrl : null,
          city: city || 'Unknown',
          country: country || 'Unknown',
          latitude: coords?.lat ?? 0,
          longitude: coords?.lng ?? 0,
          dateStart,
          dateEnd,
          topics: ['mlh'],
          description: '',
          accommodationProvided: 'unknown',
          accommodationNotes: '',
          travelEstimateEur: null,
          cheapestTravelMode: null,
          totalEstimatedCostEur: null,
          isBookmarked: false,
          scrapedAt: new Date().toISOString(),
        };

        hackathons.push(hackathon);
      } catch {
        // Skip malformed entries
      }
    });

    await delay(2000);
  } catch {
    // Scrape failed silently
  }

  return hackathons;
}

function parseMLHLocation(text: string): { city: string; country: string } {
  const parts = text.split(',').map(p => p.trim());
  if (parts.length >= 2) {
    return { city: parts[0], country: parts[parts.length - 1] };
  }
  return { city: text, country: '' };
}

function parseMLHDates(text: string): { dateStart: string; dateEnd: string } {
  const defaultDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
  try {
    const match = text.match(/(\w+\s+\d{1,2})(?:\s*[-–]\s*(\d{1,2}))?,?\s*(\d{4})?/);
    if (match) {
      const year = match[3] || '2026';
      const start = new Date(`${match[1]} ${year}`);
      if (!isNaN(start.getTime())) {
        const endDay = match[2] ? parseInt(match[2]) : start.getDate() + 2;
        const end = new Date(start);
        end.setDate(endDay);
        return { dateStart: start.toISOString(), dateEnd: end.toISOString() };
      }
    }
  } catch {
    // Fall through
  }
  return { dateStart: defaultDate, dateEnd: defaultDate };
}
