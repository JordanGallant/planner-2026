import { callLLM } from '@/lib/openrouter';
import type { Project } from '@/lib/types';

export async function categorizeProject(
  title: string,
  description: string
): Promise<Project['category']> {
  try {
    const prompt = `Categorize this project into exactly one of these categories: security, hardware, science, ai, music, software

Project: ${title}
Description: ${description}

Reply with just the category name (one word).`;

    const response = await callLLM(prompt);
    const category = response.trim().toLowerCase();

    const valid: Project['category'][] = ['security', 'hardware', 'science', 'ai', 'music', 'software'];
    if (valid.includes(category as Project['category'])) {
      return category as Project['category'];
    }

    // Fallback: keyword matching
    const text = `${title} ${description}`.toLowerCase();
    if (text.match(/security|crypto|hack|exploit|ctf|pentest/)) return 'security';
    if (text.match(/hardware|arduino|esp32|pcb|solder|circuit/)) return 'hardware';
    if (text.match(/music|audio|synth|midi|sound/)) return 'music';
    if (text.match(/ai|ml|neural|model|llm|deep learning/)) return 'ai';
    if (text.match(/software|app|web|api|cli|tool|script|plugin/)) return 'software';
    return 'science';
  } catch {
    // Keyword fallback if LLM fails
    const text = `${title} ${description}`.toLowerCase();
    if (text.match(/security|crypto|hack|exploit/)) return 'security';
    if (text.match(/hardware|arduino|esp32|pcb/)) return 'hardware';
    if (text.match(/music|audio|synth|midi/)) return 'music';
    if (text.match(/ai|ml|neural|model/)) return 'ai';
    if (text.match(/software|app|web|api|cli|tool/)) return 'software';
    return 'science';
  }
}
