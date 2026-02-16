import * as cheerio from 'cheerio';
import { delay } from '../cache';
import { generateId } from '@/lib/utils';
import type { Project } from '@/lib/types';

const TOPIC_SEARCHES = [
  { query: 'security', category: 'security' as const },
  { query: 'hardware', category: 'hardware' as const },
  { query: 'machine-learning', category: 'ai' as const },
  { query: 'music', category: 'music' as const },
  { query: 'science', category: 'science' as const },
];

export async function scrapeGithubTrending(): Promise<Project[]> {
  const projects: Project[] = [];

  for (const { query, category } of TOPIC_SEARCHES) {
    try {
      const url = `https://github.com/trending?since=weekly&spoken_language_code=en`;

      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
      });

      if (!response.ok) continue;

      const html = await response.text();
      const $ = cheerio.load(html);

      const rows = $('article.Box-row, .Box .Box-row');

      rows.each((i, el) => {
        if (i >= 5) return false; // Limit per category
        try {
          const $el = $(el);
          const repoPath = $el.find('h2 a, h1 a').attr('href')?.trim() || '';
          const title = repoPath.replace(/^\//, '').replace(/\//g, ' / ');
          const description = $el.find('p').first().text().trim();
          const language = $el.find('[itemprop="programmingLanguage"]').text().trim();

          if (!title) return;

          // Check if repo is related to our category by keyword matching
          const text = `${title} ${description} ${language}`.toLowerCase();
          const keywords: Record<string, string[]> = {
            security: ['security', 'crypto', 'hack', 'pentest', 'vulnerability', 'exploit', 'ctf'],
            hardware: ['hardware', 'embedded', 'arduino', 'raspberry', 'esp32', 'iot', 'pcb', 'fpga'],
            ai: ['ai', 'ml', 'machine learning', 'neural', 'deep learning', 'llm', 'transformer', 'gpt'],
            music: ['music', 'audio', 'synthesizer', 'midi', 'sound', 'daw'],
            science: ['science', 'physics', 'chemistry', 'biology', 'sensor', 'data', 'research'],
          };

          const isRelevant = keywords[category]?.some(kw => text.includes(kw));
          if (!isRelevant && i > 0) return; // First item always included

          const project: Project = {
            id: generateId([title, 'github']),
            title,
            source: 'github',
            sourceUrl: `https://github.com${repoPath}`,
            description,
            thumbnailUrl: null,
            category,
            tags: [language, query].filter(Boolean),
            hasBom: false,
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
