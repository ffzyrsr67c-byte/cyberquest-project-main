import type { GhostProvider, GhostMessage, GhostSessionContext, GhostReply } from './types';
import { MockGhostProvider } from './mockGhostProvider';
import { LlmGhostProvider, isLlmConfigured } from './llmGhostProvider';
import { getWelcomeMessage } from './responseLibrary';
import { getChallengeHintReply } from './challengeHints';
import type { GhostMistakeContext } from './types';

let provider: GhostProvider = new MockGhostProvider();

/** Swap provider at runtime when LLM credentials are available */
export function setGhostProvider(next: GhostProvider): void {
  provider = next;
}

export function getGhostProvider(): GhostProvider {
  if (isLlmConfigured()) {
    try {
      return new LlmGhostProvider();
    } catch {
      return provider;
    }
  }
  return provider;
}

export async function askGhost(
  userMessage: string,
  context: GhostSessionContext,
  history: GhostMessage[]
): Promise<GhostReply> {
  return getGhostProvider().generateReply(userMessage, context, history);
}

export function getInitialGhostReply(context: GhostSessionContext): GhostReply {
  return getWelcomeMessage(context);
}

export async function requestGhostHint(
  context: GhostSessionContext,
  hintIndex = 0
): Promise<GhostReply> {
  if (context.challengeSlug) {
    const reply = getChallengeHintReply(context.challengeSlug, hintIndex);
    await new Promise((r) => setTimeout(r, reply.delayMs ?? 600));
    return reply;
  }
  return askGhost('give me a hint', context, []);
}

export async function reportGhostMistake(
  mistake: GhostMistakeContext,
  context: GhostSessionContext
): Promise<GhostReply> {
  const ctx: GhostSessionContext = { ...context, mistake };
  return askGhost('why was I wrong?', ctx, []);
}

export { isLlmConfigured };
