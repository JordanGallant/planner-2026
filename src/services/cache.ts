import { promises as fs } from 'fs';
import path from 'path';

const CACHE_FILE = path.join(process.cwd(), 'data', 'scrape-log.json');

interface CacheEntry {
  source: string;
  timestamp: string;
}

export async function shouldScrape(source: string, maxAgeHours: number = 6): Promise<boolean> {
  try {
    const raw = await fs.readFile(CACHE_FILE, 'utf-8');
    const entries: CacheEntry[] = JSON.parse(raw);
    const entry = entries
      .filter(e => e.source === source)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())[0];

    if (!entry) return true;

    const age = Date.now() - new Date(entry.timestamp).getTime();
    return age > maxAgeHours * 60 * 60 * 1000;
  } catch {
    return true;
  }
}

export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
