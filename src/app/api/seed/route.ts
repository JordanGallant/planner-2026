import { NextResponse } from 'next/server';
import { SEED_HACKATHONS, SEED_PROJECTS } from '@/lib/seed-data';
import { createHackathonPipeline } from '@/services/pipeline/create-hackathon';
import { createProjectPipeline } from '@/services/pipeline/create-project';

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function POST() {
  const errors: string[] = [];
  let hackathonCount = 0;
  let projectCount = 0;

  // Seed hackathons
  for (const h of SEED_HACKATHONS) {
    try {
      await createHackathonPipeline(h);
      hackathonCount++;
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unknown error';
      errors.push(`Hackathon "${h.name}": ${msg}`);
    }
    await delay(1000);
  }

  // Seed projects
  for (const p of SEED_PROJECTS) {
    try {
      await createProjectPipeline(p.title, p.notes);
      projectCount++;
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unknown error';
      errors.push(`Project "${p.title}": ${msg}`);
    }
    await delay(1500);
  }

  return NextResponse.json({
    hackathons: hackathonCount,
    projects: projectCount,
    errors,
  });
}
