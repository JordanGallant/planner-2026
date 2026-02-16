import { NextRequest, NextResponse } from 'next/server';
import { getProjectById, getBomItems, saveBomItems, upsertProject } from '@/lib/json-store';
import { extractBom } from '@/services/llm/bom-extractor';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const bomItems = await getBomItems(id);
  return NextResponse.json(bomItems);
}

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const project = await getProjectById(id);
  if (!project) {
    return NextResponse.json({ error: 'Project not found' }, { status: 404 });
  }

  try {
    const bomItems = await extractBom(project.id, project.title, project.description);
    if (bomItems.length > 0) {
      await saveBomItems(project.id, bomItems);
      const totalCost = bomItems.reduce((sum, item) => sum + (item.estimatedPriceEur ?? 0), 0);
      project.hasBom = true;
      project.estimatedBomCostEur = totalCost > 0 ? Math.round(totalCost * 100) / 100 : null;
      await upsertProject(project);
    }
    return NextResponse.json({ project, bomItems });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
