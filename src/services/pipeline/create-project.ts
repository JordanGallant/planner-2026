import { generateId } from '@/lib/utils';
import { planProject } from '@/services/llm/project-planner';
import { categorizeProject } from '@/services/llm/project-categorizer';
import { extractBom } from '@/services/llm/bom-extractor';
import { upsertProject, saveBomItems } from '@/lib/json-store';
import type { Project, BomItem } from '@/lib/types';

interface CreateProjectResult {
  project: Project;
  bomItems: BomItem[];
}

export async function createProjectPipeline(
  title: string,
  userNotes?: string
): Promise<CreateProjectResult> {
  const id = generateId([title]);

  // Step 1: Plan the project (description, tags, key components)
  const plan = await planProject(title, userNotes);

  // Step 2: Categorize the project
  const category = await categorizeProject(title, plan.description);

  // Step 3: Extract BOM with enriched description
  const enrichedDescription = userNotes
    ? `${plan.description}\n\nKey components: ${plan.keyComponents.join(', ')}\n\nUser notes: ${userNotes}`
    : `${plan.description}\n\nKey components: ${plan.keyComponents.join(', ')}`;
  const bomItems = await extractBom(id, title, enrichedDescription);

  const totalBomCost = bomItems.reduce((sum, item) => sum + (item.estimatedPriceEur ?? 0), 0);

  const project: Project = {
    id,
    title,
    source: 'manual',
    sourceUrl: '',
    description: plan.description,
    thumbnailUrl: null,
    category,
    tags: plan.tags,
    hasBom: bomItems.length > 0,
    estimatedBomCostEur: totalBomCost > 0 ? Math.round(totalBomCost * 100) / 100 : null,
    isBookmarked: false,
    scrapedAt: new Date().toISOString(),
  };

  await upsertProject(project);
  if (bomItems.length > 0) {
    await saveBomItems(id, bomItems);
  }

  return { project, bomItems };
}
