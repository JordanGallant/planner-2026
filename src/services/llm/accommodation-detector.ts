import { callLLM } from '@/lib/openrouter';

interface AccommodationResult {
  provided: 'yes' | 'no' | 'unknown';
  notes: string;
}

export async function detectAccommodation(
  hackathonName: string,
  description: string
): Promise<AccommodationResult> {
  try {
    const prompt = `Analyze this hackathon and determine if free sleeping accommodation is provided at the venue.

Hackathon: ${hackathonName}
Description: ${description}

Does this hackathon provide free sleeping accommodation at the venue (e.g., sleeping rooms, overnight stay included)?

Reply in this exact format:
ANSWER: yes/no/unknown
NOTES: brief explanation (1-2 sentences)`;

    const response = await callLLM(prompt);
    const answerMatch = response.match(/ANSWER:\s*(yes|no|unknown)/i);
    const notesMatch = response.match(/NOTES:\s*(.+)/i);

    return {
      provided: (answerMatch?.[1]?.toLowerCase() as 'yes' | 'no' | 'unknown') ?? 'unknown',
      notes: notesMatch?.[1]?.trim() ?? '',
    };
  } catch {
    return { provided: 'unknown', notes: 'Could not analyze accommodation info' };
  }
}
