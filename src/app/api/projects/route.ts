import { NextRequest, NextResponse } from 'next/server';
import { getProjects, getProjectById, upsertProject, getBomItems, saveBomItems } from '@/lib/json-store';
import { createProjectPipeline } from '@/services/pipeline/create-project';
import { extractBom } from '@/services/llm/bom-extractor';
import type { ProjectFilters } from '@/lib/types';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const filters: ProjectFilters = {};
  if (searchParams.get('category')) filters.category = searchParams.get('category') as ProjectFilters['category'];
  if (searchParams.get('maxBomCostEur')) filters.maxBomCostEur = Number(searchParams.get('maxBomCostEur'));
  if (searchParams.get('bookmarkedOnly') === 'true') filters.bookmarkedOnly = true;
  if (searchParams.get('search')) filters.search = searchParams.get('search')!;

  const projects = await getProjects(filters);
  return NextResponse.json(projects);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Extract BOM for existing project
    if (body.action === 'extract_bom' && body.projectId) {
      const project = await getProjectById(body.projectId);
      if (!project) {
        return NextResponse.json({ error: 'Project not found' }, { status: 404 });
      }
      const bomItems = await extractBom(project.id, project.title, project.description);
      if (bomItems.length > 0) {
        await saveBomItems(project.id, bomItems);
        const totalCost = bomItems.reduce((sum, item) => sum + (item.estimatedPriceEur ?? 0), 0);
        project.hasBom = true;
        project.estimatedBomCostEur = totalCost > 0 ? Math.round(totalCost * 100) / 100 : null;
        await upsertProject(project);
      }
      return NextResponse.json({ project, bomItems });
    }

    // Create new project
    const { title, description } = body;
    if (!title) {
      return NextResponse.json({ error: 'Missing required field: title' }, { status: 400 });
    }

    const result = await createProjectPipeline(title, description);
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const body = await request.json();
  const { id, isBookmarked } = body;

  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }

  const project = await getProjectById(id);
  if (!project) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  project.isBookmarked = isBookmarked ?? !project.isBookmarked;
  await upsertProject(project);

  return NextResponse.json(project);
}
