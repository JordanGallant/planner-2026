import * as cheerio from 'cheerio';
import { delay } from '../cache';
import { generateId } from '@/lib/utils';
import type { Project } from '@/lib/types';

const CATEGORY_URLS = [
  { url: 'https://www.instructables.com/circuits/', category: 'hardware' as const },
  { url: 'https://www.instructables.com/technology/', category: 'science' as const },
];

export async function scrapeInstructables(): Promise<Project[]> {
  const projects: Project[] = [];

  for (const { url, category } of CATEGORY_URLS) {
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
      });

      if (!response.ok) continue;

      const html = await response.text();
      const $ = cheerio.load(html);

      const cards = $('.category-projects-list a, .ible-card, [class*="ible"]').slice(0, 10);

      cards.each((_, el) => {
        try {
          const $el = $(el);
          const title = $el.find('.title, h2, .ible-title').first().text().trim()
            || $el.attr('title')
            || $el.text().trim().split('\n')[0];
          const href = $el.attr('href') || $el.find('a').first().attr('href') || '';
          const img = $el.find('img').first().attr('src') || null;

          if (!title || title.length < 3) return;

          const project: Project = {
            id: generateId([title, 'instructables']),
            title,
            source: 'instructables',
            sourceUrl: href.startsWith('http') ? href : `https://www.instructables.com${href}`,
            description: '',
            thumbnailUrl: img,
            category,
            tags: [category],
            hasBom: true, // Instructables usually have parts lists
            estimatedBomCostEur: null,
            isBookmarked: false,
            scrapedAt: new Date().toISOString(),
          };

          projects.push(project);
        } catch {
          // Skip
        }
      });

      await delay(2000);
    } catch {
      // Continue
    }
  }

  return projects;
}
