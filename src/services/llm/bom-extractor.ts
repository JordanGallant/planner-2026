import { callLLMJson } from '@/lib/openrouter';
import type { BomItem } from '@/lib/types';

interface RawBomItem {
  componentName: string;
  quantity: number;
  specifications: string;
  estimatedPriceEur?: number;
}

export async function extractBom(
  projectId: string,
  projectTitle: string,
  description: string
): Promise<BomItem[]> {
  try {
    const prompt = `Extract a Bill of Materials (BOM) from this project description.

Project: ${projectTitle}
Description: ${description}

Return a JSON array of components. Each item should have:
- componentName: string (e.g., "Arduino Nano", "10k Resistor")
- quantity: number
- specifications: string (e.g., "through-hole, 1/4W")
- estimatedPriceEur: number or null

If no BOM can be extracted, return an empty array [].`;

    const items = await callLLMJson<RawBomItem[]>(prompt);
    if (!Array.isArray(items)) return [];

    return items.map(item => ({
      projectId,
      componentName: item.componentName || 'Unknown',
      quantity: item.quantity || 1,
      specifications: item.specifications || '',
      estimatedPriceEur: item.estimatedPriceEur ?? null,
      mouserUrl: `https://www.mouser.com/Search/Refine?Keyword=${encodeURIComponent(item.componentName)}`,
      digikeyUrl: `https://www.digikey.com/en/products/filter?keywords=${encodeURIComponent(item.componentName)}`,
      aliexpressUrl: `https://www.aliexpress.com/wholesale?SearchText=${encodeURIComponent(item.componentName)}`,
    }));
  } catch {
    return [];
  }
}
