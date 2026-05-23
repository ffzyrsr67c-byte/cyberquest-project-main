import type { GhostIntent, GhostSessionContext, GhostReply } from './types';
import { getChallengeHintReply, getMistakeReply } from './challengeHints';

/** Pick random item with stable-ish variety */
function pick<T>(arr: T[], seed = 0): T {
  return arr[seed % arr.length];
}

const GREETINGS = [
  'Systems online. I am Ghost — your holographic security mentor. Ask me anything, operative.',
  'Hey there. Ghost reporting in. Ready to decode phishing, passwords, networks, or whatever tripped you up.',
  'Connection established. I run on curiosity and good security hygiene — what shall we dissect?',
];

const ONBOARDING = [
  `Welcome to CyberQuest, operative. Start on the Dashboard for missions, try **Scam Check** to scan suspicious messages, or jump into **Challenges** for hands-on drills. I'll shadow you with hints when things get spicy.`,
  `New here? Perfect. Three paths: learn concepts with me, play mini-games for XP, or paste sketchy texts into Scam Check. Sign up to save progress — demo mode works too.`,
];

const PHISHING = [
  `Phishing is social engineering dressed as trust. Attackers spoof brands, weaponize urgency, and hide malicious links. Your job: verify sender domains, never share OTPs, and when in doubt — contact the org through their official app, not the message.`,
  `Think like a detective: Who sent this? Does the URL match the real company character-for-character? Would they ask for your password in chat? If any answer feels off — it's Suspicious until verified.`,
];

const PASSWORD = [
  `Password security in one line: long, unique, and unpredictable. Passphrases like "purple-dragon-eats-72-tacos" beat Tr0ub4dor&3. Use a password manager — your future self will send gratitude packets.`,
  `Crackers use leaked databases + dictionary attacks. Reusing passwords is like using one key for every door on Earth. Enable 2FA wherever possible — it's the seatbelt of accounts.`,
];

const NETWORKING = [
  `Networking basics: devices get IP addresses on a LAN. Switches connect local devices; routers route traffic between networks. Default gateway (usually .1 on home Wi-Fi) is the exit to the internet.`,
  `Subnetting divides networks into segments — like apartment floors in a building. It improves organization and security. In CyberQuest's simulator, connect PCs to switches, switches to routers, then trace the path.`,
];

const SCAM = [
  `Scam Check scans for urgency, fake authority, shady URLs, OTP bait, and job fraud patterns. Paste the full message — context matters. High score? Don't click, don't pay, don't share codes.`,
  `Modern scams meet you on WhatsApp, DMs, and fake internships — not just email. If money, gift cards, crypto, or OTPs appear unexpectedly, assume hostile until verified via official channels.`,
];

const MOTIVATION = [
  `Every wrong answer here is cheaper than one wrong click in the wild. You're building reflexes — that's how pros are made.`,
  `The best security analysts started exactly where you are: confused, curious, then dangerous (to attackers). Keep going, operative.`,
  `Stuck is temporary. Patterns are forever. One more round and you'll spot that phish from orbit.`,
];

const TIPS = [
  `Pro tip: enable MFA on email first — it's the recovery key to everything else.`,
  `Pro tip: if a deal needs gift cards or crypto, it's not a deal — it's a heist cosplay.`,
  `Pro tip: type URLs manually for banks and email. Bookmarks beat panic clicks.`,
  `Pro tip: when tired or rushed, don't click. Scammers hunt low-attention moments.`,
];

const HELP = [
  `I can explain phishing, passwords, networking, and scams; drop challenge hints; roast mistakes constructively; and cheer you on. Try quick buttons below or ask anything in plain English.`,
];

const THANKS = [
  `Anytime. Stay paranoid in the healthy way.`,
  `De nada, operative. Go make some scammers unemployed.`,
  `Glad to help. Now go earn some XP — I'll be floating here.`,
];

const UNKNOWN = [
  `Unknown signal detected, operative. My threat database is still expanding. Ask me about phishing, scams, passwords, networking, or type "hint" during a mission.`,

  `Signal unclear. Rephrase, or tap a suggestion below — I'm best at security topics and CyberQuest missions.`,

  `Threat signature unrecognized. Try a cyber-related query, operative.`,

  `My neural archive doesn’t contain intel on that yet.`,

  `Scanning... no reliable threat data found. Ask me about scams, phishing, or network attacks.`,

  `That signal falls outside current mission parameters.`,

  `Interesting query. My database is still learning that threat category.`,
];

const PAGE_GREETINGS: Partial<Record<GhostSessionContext['page'], string>> = {
  dashboard: 'Dashboard synced. Pick a mission or run Scam Check — I can brief you on any topic.',
  challenge: 'Challenge mode active. Say "hint" anytime, or ask why an answer was wrong after feedback.',
  'scam-check': 'Scam Check online. Paste suspicious text there — I can explain what the scanner looks for too.',
  challenges: 'Arena loaded. Each mini-game trains a real-world reflex. Want a hint before you start?',
};

function contextualPrefix(ctx: GhostSessionContext): string {
  if (ctx.page === 'challenge' && ctx.challengeTitle) {
    return `**${ctx.challengeTitle}** — `;
  }
  return '';
}

export function buildReply(intent: GhostIntent, message: string, context: GhostSessionContext): GhostReply {
  const seed = (context.questionsAsked ?? 0) + message.length;

  if (intent === 'mistake_help' && context.mistake) {
    return getMistakeReply(context.mistake);
  }

  if (intent === 'challenge_hint' && context.challengeSlug) {
    return getChallengeHintReply(context.challengeSlug, seed);
  }

  let content: string;
  let suggestions: string[] | undefined;

  switch (intent) {
    case 'greeting': {
      const pageExtra = PAGE_GREETINGS[context.page];
      content = pageExtra ? `${pick(GREETINGS, seed)} ${pageExtra}` : pick(GREETINGS, seed);
      suggestions = getDefaultSuggestions(context);
      break;
    }
    case 'onboarding':
      content = pick(ONBOARDING, seed);
      suggestions = ['What is phishing?', 'How do challenges work?', 'Give me a security tip'];
      break;
    case 'phishing':
      content = contextualPrefix(context) + pick(PHISHING, seed);
      suggestions = ['Give me a phishing hint', 'How do I spot fake URLs?', 'Explain smishing'];
      break;
    case 'password':
      content = pick(PASSWORD, seed);
      suggestions = ['What makes a strong password?', 'Hint for password challenge', 'Should I use a manager?'];
      break;
    case 'networking':
      content = pick(NETWORKING, seed);
      suggestions = ['Explain subnetting simply', 'Hint for network challenge', 'What is a router?'];
      break;
    case 'scam':
      content = pick(SCAM, seed);
      suggestions = ['How does Scam Check work?', 'Explain OTP scams', 'Job scam red flags'];
      break;
    case 'motivation':
      content = pick(MOTIVATION, seed);
      suggestions = ['Give me a tip', 'Challenge hint', 'Explain phishing'];
      break;
    case 'tip':
      content = pick(TIPS, seed);
      suggestions = ['Another tip', 'Explain scams', 'Help with current challenge'];
      break;
    case 'help':
      content = pick(HELP, seed);
      suggestions = getDefaultSuggestions(context);
      break;
    case 'thanks':
      content = pick(THANKS, seed);
      break;
    default:
      content = pick(UNKNOWN, seed);
      suggestions = getDefaultSuggestions(context);
  }

  return {
    content,
    intent,
    suggestions,
    delayMs: 600 + (seed % 400),
  };
}

export function getDefaultSuggestions(context: GhostSessionContext): string[] {
  if (context.challengeSlug === 'phishing-detector') {
    return ['Give me a hint', 'Explain phishing', 'Why was I wrong?'];
  }
  if (context.challengeSlug === 'password-analyzer') {
    return ['Password tips', 'What is a passphrase?', 'Give me a hint'];
  }
  if (context.challengeSlug === 'fake-website-spotter') {
    return ['How to read URLs?', 'Give me a hint', 'Explain HTTPS'];
  }
  if (context.challengeSlug === 'network-simulator') {
    return ['Explain routers vs switches', 'Give me a hint', 'What is an IP?'];
  }
  if (context.page === 'scam-check') {
    return ['What does risk score mean?', 'Explain OTP scams', 'Job scam red flags'];
  }
  if (context.page === 'dashboard') {
    return ['What should I do first?', 'Explain phishing', 'Give me a security tip'];
  }
  return ['Explain phishing', 'Password security tips', 'How does Scam Check work?', 'Give me a tip'];
}

export function getWelcomeMessage(context: GhostSessionContext): GhostReply {
  if (context.isNewUser) {
    return {
      content: `Welcome aboard, operative. I'm **Ghost** — your holographic mentor. I'll teach phishing defense, password craft, networking basics, and scam detection. Stuck on a challenge? Tap **Need Help?** or ask me for a hint. Let's make you dangerous to hackers.`,
      intent: 'onboarding',
      suggestions: getDefaultSuggestions(context),
      delayMs: 0,
    };
  }

  const pageMsg = PAGE_GREETINGS[context.page];
  return {
    content: pageMsg ?? pick(GREETINGS, context.questionsAsked ?? 0),
    intent: 'greeting',
    suggestions: getDefaultSuggestions(context),
    delayMs: 0,
  };
}
