import { delay } from '../cache';
import { generateId } from '@/lib/utils';
import type { Project } from '@/lib/types';

const HACKADAY_SEARCH_TERMS = [
  'security',
  'hardware',
  'synthesizer',
  'ai machine learning',
  'science sensor',
];

export async function scrapeHackaday(): Promise<Project[]> {
  const projects: Project[] = [];

  for (const term of HACKADAY_SEARCH_TERMS) {
    try {
      const url = `https://hackaday.io/projects?tag=${encodeURIComponent(term)}&sort=date`;

      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; PlannerBot/1.0)',
        },
      });

      if (!response.ok) continue;

      const html = await response.text();

      // Parse project cards from the HTML using regex (lightweight, no cheerio for API-like pages)
      const titleRegex = /<h2[^>]*><a[^>]*href="([^"]*)"[^>]*>([^<]+)<\/a>/g;
      const descRegex = /<p class="project-description[^"]*">([^<]+)<\/p>/g;
      const imgRegex = /<img[^>]*src="([^"]*)"[^>]*class="[^"]*project[^"]*"/g;

      let titleMatch;
      const titles: { url: string; name: string }[] = [];
      while ((titleMatch = titleRegex.exec(html)) !== null) {
        titles.push({ url: titleMatch[1], name: titleMatch[2].trim() });
      }

      let descMatch;
      const descriptions: string[] = [];
      while ((descMatch = descRegex.exec(html)) !== null) {
        descriptions.push(descMatch[1].trim());
      }

      let imgMatch;
      const images: string[] = [];
      while ((imgMatch = imgRegex.exec(html)) !== null) {
        images.push(imgMatch[1]);
      }

      for (let i = 0; i < titles.length && i < 10; i++) {
        const category = inferCategory(term);
        const project: Project = {
          id: generateId([titles[i].name, 'hackaday']),
          title: titles[i].name,
          source: 'hackaday',
          sourceUrl: titles[i].url.startsWith('http')
            ? titles[i].url
            : `https://hackaday.io${titles[i].url}`,
          description: descriptions[i] || '',
          thumbnailUrl: images[i] || null,
          category,
          tags: [term],
          hasBom: false,
          estimatedBomCostEur: null,
          isBookmarked: false,
          scrapedAt: new Date().toISOString(),
        };
        projects.push(project);
      }

      await delay(2000);
    } catch {
      // Continue to next search term
    }
  }

  return projects;
}

function inferCategory(term: string): Project['category'] {
  if (term.includes('security')) return 'security';
  if (term.includes('hardware')) return 'hardware';
  if (term.includes('synth') || term.includes('music')) return 'music';
  if (term.includes('ai') || term.includes('machine')) return 'ai';
  return 'science';
}
