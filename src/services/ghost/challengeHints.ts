import type { GhostMistakeContext, GhostReply } from './types';

/** Challenge-specific hints — keyed by slug */
const CHALLENGE_HINTS: Record<string, string[]> = {
  'phishing-detector': [
    'Read the sender domain character by character — scammers love lookalikes like paypa1.com.',
    'Hover mentally over links: would the real company use a .xyz or random subdomain?',
    'Urgency is a classic pressure tactic. Real security teams rarely threaten instant lockout.',
    'If it asks for passwords, OTPs, or payment in a message — treat it as hostile until proven otherwise.',
  ],
  'password-analyzer': [
    'Length beats complexity theater — aim for 12+ characters or a memorable passphrase.',
    'Never reuse passwords across sites. Attackers spray leaked passwords everywhere.',
    'Dictionary words + leetspeak (P@ssw0rd) are still in every cracking list.',
    'A password manager is your best friend — one master password, unique everywhere else.',
  ],
  'fake-website-spotter': [
    'Read URLs right-to-left: the domain right before .com (or .xyz) is who owns the site.',
    'Subdomains are free — paypal.secure-login.evil.com is still evil.com.',
    'Watch for 0 vs O, 1 vs l — homoglyphs are designed to fool your eyes.',
    'HTTPS alone does not mean safe — scammers get certificates too.',
  ],
  'network-simulator': [
    'PCs usually connect to a switch; the switch connects to the router for internet access.',
    'The router (e.g. 192.168.1.1) is typically the default gateway for the LAN.',
    'Packets need a path: source → switch → router → destination on the same network.',
    'Click one device, then another to draw a cable between them.',
  ],
};

const MISTAKE_RESPONSES: Record<string, (m: GhostMistakeContext) => string> = {
  'phishing-detector': (m) => {
    if (m.userChoice && m.correctChoice) {
      return `You picked "${m.userChoice}" but this one was "${m.correctChoice}". ${m.detail ?? 'Scan for urgency, fake domains, and odd links.'} No shame — even pros almost click sometimes.`;
    }
    return 'Phishing triage: Safe = legit patterns, Suspicious = needs verification, Phishing = clear fraud. When unsure, choose Suspicious and verify out-of-band.';
  },
  'fake-website-spotter': (m) => {
    if (m.userChoice === 'real' && m.correctChoice === 'fake') {
      return 'This URL looked official but the domain was wrong — classic homoglyph or subdomain bait. Always read the hostname, not the brand name in the path.';
    }
    if (m.userChoice === 'fake' && m.correctChoice === 'real') {
      return 'This one was actually legitimate — good caution though! Check for exact brand domain + HTTPS without typos before calling it safe.';
    }
    return 'Compare the URL to the company\'s known domain. One wrong character = different owner.';
  },
  'network-simulator': () =>
    'Devices on the same LAN talk through the switch. The router connects your LAN to the outside world. Try linking PC → Switch → Router first.',
  'password-analyzer': () =>
    'Boost entropy: more length, mixed character types, no dictionary words, no personal info. Try a silly sentence with numbers — easier to remember, harder to crack.',
};

export function getChallengeHint(slug: string, index = 0): string {
  const hints = CHALLENGE_HINTS[slug];
  if (!hints?.length) return 'Break the problem into small checks: who sent it, what do they want, and does the link/domain match reality?';
  return hints[index % hints.length];
}

export function getMistakeReply(mistake: GhostMistakeContext): GhostReply {
  const fn = MISTAKE_RESPONSES[mistake.challengeSlug];
  const content = fn
    ? fn(mistake)
    : `That answer didn't land — ${mistake.detail ?? 'review the explanation and watch for patterns in the next round.'} You've got this.`;

  return {
    content,
    intent: 'mistake_help',
    suggestions: ['Give me a hint', 'Explain the concept', 'Next tip'],
    delayMs: 900,
  };
}

export function getChallengeHintReply(slug: string, hintIndex: number): GhostReply {
  return {
    content: getChallengeHint(slug, hintIndex),
    intent: 'challenge_hint',
    suggestions: ['Another hint', 'Why was I wrong?', 'Explain the concept'],
    delayMs: 700,
  };
}
