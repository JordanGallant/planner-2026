import { NextResponse } from 'next/server';
import { scrapeHackaday } from '@/services/scrapers/hackaday';
import { scrapeGithubTrending } from '@/services/scrapers/github-trending';
import { scrapeInstructables } from '@/services/scrapers/instructables';
import { categorizeProject } from '@/services/llm/project-categorizer';
import { upsertProjects, addScrapeLog } from '@/lib/json-store';
import type { Project } from '@/lib/types';

export async function POST() {
  const allProjects: Project[] = [];
  const sources = [
    { name: 'hackaday', fn: scrapeHackaday },
    { name: 'github-trending', fn: scrapeGithubTrending },
    { name: 'instructables', fn: scrapeInstructables },
  ];

  for (const { name, fn } of sources) {
    try {
      const results = await fn();
      allProjects.push(...results);

      await addScrapeLog({
        source: name,
        type: 'project',
        timestamp: new Date().toISOString(),
        itemsFound: results.length,
        status: 'success',
      });
    } catch (error) {
      await addScrapeLog({
        source: name,
        type: 'project',
        timestamp: new Date().toISOString(),
        itemsFound: 0,
        status: 'error',
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  // Enrich with LLM categorization if configured
  if (process.env.OPEN_ROUTER_API_KEY !== 'your-key-here') {
    for (const project of allProjects) {
      try {
        project.category = await categorizeProject(project.title, project.description);
      } catch {
        // Keep existing category
      }
    }
  }

  await upsertProjects(allProjects);

  return NextResponse.json({
    count: allProjects.length,
    message: `Scraped ${allProjects.length} projects from ${sources.length} sources`,
  });
}
