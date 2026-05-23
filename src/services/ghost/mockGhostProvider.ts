import type { GhostProvider, GhostMessage, GhostSessionContext, GhostReply } from './types';
import { detectIntent } from './intentDetector';
import { buildReply } from './responseLibrary';

/** Rule-based mock AI — swap for LlmGhostProvider when API is ready */
export class MockGhostProvider implements GhostProvider {
  readonly name = 'mock';

  async generateReply(
    userMessage: string,
    context: GhostSessionContext,
    _history: GhostMessage[]
  ): Promise<GhostReply> {
    const intent = detectIntent(userMessage, context);
    const reply = buildReply(intent, userMessage, context);
    await delay(reply.delayMs ?? 700);
    return reply;
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
