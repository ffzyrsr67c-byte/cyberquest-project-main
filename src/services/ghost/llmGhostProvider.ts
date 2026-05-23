import type { GhostProvider, GhostMessage, GhostSessionContext, GhostReply } from './types';

/**
 * Future LLM provider — wire to OpenAI, Anthropic, etc.
 * Set VITE_GHOST_API_URL and VITE_GHOST_API_KEY in .env when ready.
 */
export class LlmGhostProvider implements GhostProvider {
  readonly name = 'llm';

  async generateReply(
    _userMessage: string,
    _context: GhostSessionContext,
    _history: GhostMessage[]
  ): Promise<GhostReply> {
    const apiUrl = import.meta.env.VITE_GHOST_API_URL;
    if (!apiUrl) {
      throw new Error('LLM provider not configured');
    }

    // Placeholder for real API integration:
    // const response = await fetch(apiUrl, { method: 'POST', body: JSON.stringify({...}) });
    throw new Error('LLM integration not implemented — using mock provider');
  }
}

export function isLlmConfigured(): boolean {
  return Boolean(import.meta.env.VITE_GHOST_API_URL);
}
