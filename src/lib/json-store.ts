import { promises as fs } from 'fs';
import path from 'path';
import type {
  Hackathon,
  HackathonFilters,
  Project,
  ProjectFilters,
  TravelEstimate,
  BomItem,
  ScrapeLogEntry,
} from './types';

const DATA_DIR = path.join(process.cwd(), 'data');

async function readJson<T>(filename: string): Promise<T[]> {
  const filePath = path.join(DATA_DIR, filename);
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeJson<T>(filename: string, data: T[]): Promise<void> {
  const filePath = path.join(DATA_DIR, filename);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

// Hackathons
export async function getHackathons(filters?: HackathonFilters): Promise<Hackathon[]> {
  let items = await readJson<Hackathon>('hackathons.json');

  if (filters?.country) {
    items = items.filter(h => h.country === filters.country);
  }
  if (filters?.maxCostEur) {
    items = items.filter(h => h.totalEstimatedCostEur !== null && h.totalEstimatedCostEur <= filters.maxCostEur!);
  }
  if (filters?.accommodationOnly) {
    items = items.filter(h => h.accommodationProvided === 'yes');
  }
  if (filters?.bookmarkedOnly) {
    items = items.filter(h => h.isBookmarked);
  }
  if (filters?.search) {
    const q = filters.search.toLowerCase();
    items = items.filter(h =>
      h.name.toLowerCase().includes(q) ||
      h.city.toLowerCase().includes(q) ||
      h.topics.some(t => t.toLowerCase().includes(q))
    );
  }

  return items.sort((a, b) => new Date(a.dateStart).getTime() - new Date(b.dateStart).getTime());
}

export async function getHackathonById(id: string): Promise<Hackathon | null> {
  const items = await readJson<Hackathon>('hackathons.json');
  return items.find(h => h.id === id) ?? null;
}

export async function upsertHackathon(hackathon: Hackathon): Promise<void> {
  const items = await readJson<Hackathon>('hackathons.json');
  const idx = items.findIndex(h => h.id === hackathon.id);
  if (idx >= 0) {
    items[idx] = { ...items[idx], ...hackathon };
  } else {
    items.push(hackathon);
  }
  await writeJson('hackathons.json', items);
}

export async function upsertHackathons(hackathons: Hackathon[]): Promise<void> {
  const existing = await readJson<Hackathon>('hackathons.json');
  const map = new Map(existing.map(h => [h.id, h]));
  for (const h of hackathons) {
    map.set(h.id, { ...map.get(h.id), ...h });
  }
  await writeJson('hackathons.json', Array.from(map.values()));
}

// Projects
export async function getProjects(filters?: ProjectFilters): Promise<Project[]> {
  let items = await readJson<Project>('projects.json');

  if (filters?.category) {
    items = items.filter(p => p.category === filters.category);
  }
  if (filters?.maxBomCostEur) {
    items = items.filter(p => p.estimatedBomCostEur !== null && p.estimatedBomCostEur <= filters.maxBomCostEur!);
  }
  if (filters?.bookmarkedOnly) {
    items = items.filter(p => p.isBookmarked);
  }
  if (filters?.search) {
    const q = filters.search.toLowerCase();
    items = items.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  return items.sort((a, b) => new Date(b.scrapedAt).getTime() - new Date(a.scrapedAt).getTime());
}

export async function getProjectById(id: string): Promise<Project | null> {
  const items = await readJson<Project>('projects.json');
  return items.find(p => p.id === id) ?? null;
}

export async function upsertProject(project: Project): Promise<void> {
  const items = await readJson<Project>('projects.json');
  const idx = items.findIndex(p => p.id === project.id);
  if (idx >= 0) {
    items[idx] = { ...items[idx], ...project };
  } else {
    items.push(project);
  }
  await writeJson('projects.json', items);
}

export async function upsertProjects(projects: Project[]): Promise<void> {
  const existing = await readJson<Project>('projects.json');
  const map = new Map(existing.map(p => [p.id, p]));
  for (const p of projects) {
    map.set(p.id, { ...map.get(p.id), ...p });
  }
  await writeJson('projects.json', Array.from(map.values()));
}

// Travel Estimates
export async function getTravelEstimates(hackathonId: string): Promise<TravelEstimate[]> {
  const items = await readJson<TravelEstimate>('travel-estimates.json');
  return items.filter(t => t.hackathonId === hackathonId);
}

export async function saveTravelEstimates(estimates: TravelEstimate[]): Promise<void> {
  const existing = await readJson<TravelEstimate>('travel-estimates.json');
  const filtered = existing.filter(
    e => !estimates.some(n => n.hackathonId === e.hackathonId && n.mode === e.mode)
  );
  await writeJson('travel-estimates.json', [...filtered, ...estimates]);
}

// BOM Items
export async function getBomItems(projectId: string): Promise<BomItem[]> {
  const items = await readJson<BomItem>('bom-items.json');
  return items.filter(b => b.projectId === projectId);
}

export async function saveBomItems(projectId: string, bomItems: BomItem[]): Promise<void> {
  const existing = await readJson<BomItem>('bom-items.json');
  const filtered = existing.filter(b => b.projectId !== projectId);
  await writeJson('bom-items.json', [...filtered, ...bomItems]);
}

// Scrape Log
export async function addScrapeLog(entry: ScrapeLogEntry): Promise<void> {
  const items = await readJson<ScrapeLogEntry>('scrape-log.json');
  items.push(entry);
  // Keep last 100 entries
  const trimmed = items.slice(-100);
  await writeJson('scrape-log.json', trimmed);
}

export async function getScrapeLog(): Promise<ScrapeLogEntry[]> {
  return readJson<ScrapeLogEntry>('scrape-log.json');
}
