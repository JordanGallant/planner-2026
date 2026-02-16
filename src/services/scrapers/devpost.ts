import * as cheerio from 'cheerio';
import { delay } from '../cache';
import { generateId } from '@/lib/utils';
import { lookupCity, EUROPEAN_COUNTRIES } from '@/lib/constants';
import type { Hackathon } from '@/lib/types';

export async function scrapeDevpost(): Promise<Hackathon[]> {
  const hackathons: Hackathon[] = [];
  const url = 'https://devpost.com/hackathons?status=upcoming&location=Europe';

  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; PlannerBot/1.0)',
      },
    });

    if (!response.ok) return [];

    const html = await response.text();
    const $ = cheerio.load(html);

    const cards = $('.hackathon-tile, .hackathons-container .challenge-listing, [data-hackathon-tile]');

    cards.each((_, el) => {
      try {
        const $el = $(el);
        const name = $el.find('.title, h2, h3').first().text().trim();
        const sourceUrl = $el.find('a').first().attr('href') || '';
        const locationText = $el.find('.submission-period, .info .location, .location').text().trim();
        const dateText = $el.find('.date, .submission-period, .dates').text().trim();
        const description = $el.find('.tagline, .challenge-description, p').first().text().trim();
        const topics = $el.find('.tag, .theme').map((_, t) => $(t).text().trim()).get();

        if (!name) return;

        // Try to extract city/country from location text
        const { city, country } = parseLocation(locationText);
        if (!country || !EUROPEAN_COUNTRIES.includes(country as typeof EUROPEAN_COUNTRIES[number])) return;

        const coords = lookupCity(city);
        const { dateStart, dateEnd } = parseDates(dateText);

        const hackathon: Hackathon = {
          id: generateId([name, city, dateStart]),
          name,
          source: 'devpost',
          sourceUrl: sourceUrl.startsWith('http') ? sourceUrl : `https://devpost.com${sourceUrl}`,
          registrationUrl: null,
          city: city || 'Unknown',
          country: country || 'Unknown',
          latitude: coords?.lat ?? 0,
          longitude: coords?.lng ?? 0,
          dateStart,
          dateEnd,
          topics,
          description,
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

function parseLocation(text: string): { city: string; country: string } {
  // Try patterns like "Berlin, Germany" or "London, United Kingdom"
  const parts = text.split(',').map(p => p.trim());
  if (parts.length >= 2) {
    return { city: parts[0], country: parts[parts.length - 1] };
  }
  return { city: text, country: '' };
}

function parseDates(text: string): { dateStart: string; dateEnd: string } {
  const now = new Date();
  // Default to a month from now if parsing fails
  const defaultDate = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString();

  try {
    // Try to find date patterns like "Jan 15 - 17, 2026" or "2026-01-15"
    const dateMatch = text.match(/(\w+ \d{1,2})[,\s]*[-–]?\s*(\w*\s*\d{1,2})?[,\s]*(\d{4})?/);
    if (dateMatch) {
      const year = dateMatch[3] || '2026';
      const start = new Date(`${dateMatch[1]} ${year}`);
      if (!isNaN(start.getTime())) {
        const end = dateMatch[2]
          ? new Date(`${dateMatch[2]} ${year}`)
          : new Date(start.getTime() + 2 * 24 * 60 * 60 * 1000);
        return {
          dateStart: start.toISOString(),
          dateEnd: isNaN(end.getTime()) ? start.toISOString() : end.toISOString(),
        };
      }
    }
  } catch {
    // Fall through to default
  }

  return { dateStart: defaultDate, dateEnd: defaultDate };
}
