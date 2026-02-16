import { NextRequest, NextResponse } from 'next/server';
import { getHackathons, getHackathonById, upsertHackathon } from '@/lib/json-store';
import { createHackathonPipeline } from '@/services/pipeline/create-hackathon';
import type { HackathonFilters } from '@/lib/types';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const filters: HackathonFilters = {};
  if (searchParams.get('country')) filters.country = searchParams.get('country')!;
  if (searchParams.get('maxCostEur')) filters.maxCostEur = Number(searchParams.get('maxCostEur'));
  if (searchParams.get('accommodationOnly') === 'true') filters.accommodationOnly = true;
  if (searchParams.get('bookmarkedOnly') === 'true') filters.bookmarkedOnly = true;
  if (searchParams.get('search')) filters.search = searchParams.get('search')!;

  const hackathons = await getHackathons(filters);
  return NextResponse.json(hackathons);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, city, country, dateStart, dateEnd, description, topics } = body;

    if (!name || !city || !country) {
      return NextResponse.json(
        { error: 'Missing required fields: name, city, country' },
        { status: 400 }
      );
    }

    const result = await createHackathonPipeline({
      name,
      city,
      country,
      dateStart,
      dateEnd,
      description,
      topics: typeof topics === 'string'
        ? topics.split(',').map((t: string) => t.trim()).filter(Boolean)
        : topics,
    });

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

  const hackathon = await getHackathonById(id);
  if (!hackathon) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  hackathon.isBookmarked = isBookmarked ?? !hackathon.isBookmarked;
  await upsertHackathon(hackathon);

  return NextResponse.json(hackathon);
}
