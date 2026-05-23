import type { GhostIntent, GhostSessionContext } from './types';

interface IntentMatch {
  intent: GhostIntent;
  confidence: number;
}

const INTENT_PATTERNS: { intent: GhostIntent; patterns: RegExp[] }[] = [
  { intent: 'greeting', patterns: [/^(hi|hello|hey|yo|sup|greetings)\b/i, /good (morning|evening|day)/i] },
  { intent: 'thanks', patterns: [/\b(thanks|thank you|ty|appreciate|cheers)\b/i] },
  { intent: 'onboarding', patterns: [/\b(start|begin|new here|how (do i|to) (start|use)|what is cyberquest)\b/i, /\b(getting started|first time)\b/i] },
  { intent: 'challenge_hint', patterns: [/\b(hint|clue|stuck|nudge|help me with this)\b/i] },
  { intent: 'mistake_help', patterns: [/\b(wrong|incorrect|failed|mistake|why was i wrong|got it wrong)\b/i] },
  { intent: 'phishing', patterns: [/\b(phish|phishing|email scam|spear.?phish|smish)\b/i] },
  { intent: 'password', patterns: [/\b(password|passphrase|credential|hash|brute.?force|entropy)\b/i] },
  { intent: 'networking', patterns: [/\b(network|router|switch|subnet|ip address|packet|lan|wan|dns)\b/i] },
  { intent: 'scam', patterns: [/\b(scam|fraud|otp|whatsapp|job offer|internship scam|scam check)\b/i] },
  { intent: 'motivation', patterns: [/\b(motivat|encourage|give up|hard|difficult|can't do)\b/i, /\b(you got this|keep going)\b/i] },
  { intent: 'tip', patterns: [/\b(tip|advice|best practice|pro tip|daily)\b/i, /\b(how (can|do) i (stay|be) safe)\b/i] },
  { intent: 'help', patterns: [/\b(help|assist|support|what can you do)\b/i] },
];

export function detectIntent(message: string, context: GhostSessionContext): GhostIntent {
  const q = message.trim().toLowerCase();

  if (context.mistake && /\b(why|wrong|mistake|explain)\b/i.test(q)) {
    return 'mistake_help';
  }

  if (context.challengeSlug && /\b(hint|help|stuck)\b/i.test(q)) {
    return 'challenge_hint';
  }

  let best: IntentMatch = { intent: 'unknown', confidence: 0 };

  for (const { intent, patterns } of INTENT_PATTERNS) {
    for (const pattern of patterns) {
      if (pattern.test(q)) {
        const confidence = 0.8;
        if (confidence > best.confidence) best = { intent, confidence };
      }
    }
  }

  if (best.confidence > 0) return best.intent;

  if (context.isNewUser && context.questionsAsked === 0) return 'onboarding';

  return 'unknown';
}
