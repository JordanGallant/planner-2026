import * as cheerio from 'cheerio';
import { delay } from '../cache';
import { generateId } from '@/lib/utils';
import { lookupCity, EUROPEAN_COUNTRIES } from '@/lib/constants';
import type { Hackathon } from '@/lib/types';

export async function scrapeEventbrite(): Promise<Hackathon[]> {
  const hackathons: Hackathon[] = [];
  const url = 'https://www.eventbrite.com/d/europe/hackathon/';

  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
    });

    if (!response.ok) return [];

    const html = await response.text();
    const $ = cheerio.load(html);

    const cards = $('[data-testid="event-card"], .search-event-card, .eds-event-card');

    cards.each((_, el) => {
      try {
        const $el = $(el);
        const name = $el.find('[data-testid="event-card-title"], .event-card__title, h2, h3').first().text().trim();
        const sourceUrl = $el.find('a').first().attr('href') || '';
        const locationText = $el.find('[data-testid="event-card-location"], .event-card__location, .card-text--truncated__one').text().trim();
        const dateText = $el.find('[data-testid="event-card-date"], .event-card__date, time').text().trim();

        if (!name || !name.toLowerCase().includes('hack')) return;

        const { city, country } = parseEventbriteLocation(locationText);
        if (!country || !EUROPEAN_COUNTRIES.includes(country as typeof EUROPEAN_COUNTRIES[number])) return;

        const coords = lookupCity(city);
        const { dateStart, dateEnd } = parseEventbriteDates(dateText);

        const hackathon: Hackathon = {
          id: generateId([name, city, dateStart]),
          name,
          source: 'eventbrite',
          sourceUrl,
          registrationUrl: sourceUrl || null,
          city: city || 'Unknown',
          country: country || 'Unknown',
          latitude: coords?.lat ?? 0,
          longitude: coords?.lng ?? 0,
          dateStart,
          dateEnd,
          topics: ['hackathon'],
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

function parseEventbriteLocation(text: string): { city: string; country: string } {
  const parts = text.split(',').map(p => p.trim());
  if (parts.length >= 2) {
    return { city: parts[0], country: parts[parts.length - 1] };
  }
  return { city: text, country: '' };
}

function parseEventbriteDates(text: string): { dateStart: string; dateEnd: string } {
  const defaultDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
  try {
    const date = new Date(text);
    if (!isNaN(date.getTime())) {
      const end = new Date(date.getTime() + 2 * 24 * 60 * 60 * 1000);
      return { dateStart: date.toISOString(), dateEnd: end.toISOString() };
    }
  } catch {
    // Fall through
  }
  return { dateStart: defaultDate, dateEnd: defaultDate };
}
