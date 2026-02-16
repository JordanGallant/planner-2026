import { callLLMJson } from '@/lib/openrouter';

interface ProjectPlan {
  description: string;
  tags: string[];
  keyComponents: string[];
}

export async function planProject(
  title: string,
  userNotes?: string
): Promise<ProjectPlan> {
  try {
    const notesSection = userNotes ? `\nUser notes: ${userNotes}` : '';
    const prompt = `You are a hardware/software project planner. Given a project title, generate a plan.

Project: ${title}${notesSection}

Return a JSON object with:
- "description": 2-4 sentence project outline explaining what the project is and what it does
- "tags": array of 3-6 relevant tags (lowercase, e.g. "arduino", "iot", "3d-printing")
- "keyComponents": array of main parts/components needed (e.g. "ESP32", "OLED Display", "Li-Po Battery")

Use the user notes to inform your response if provided.`;

    const result = await callLLMJson<ProjectPlan>(prompt);

    return {
      description: result.description || `${title} project`,
      tags: Array.isArray(result.tags) ? result.tags.slice(0, 6) : [],
      keyComponents: Array.isArray(result.keyComponents) ? result.keyComponents : [],
    };
  } catch {
    return {
      description: `${title} project`,
      tags: [],
      keyComponents: [],
    };
  }
}
