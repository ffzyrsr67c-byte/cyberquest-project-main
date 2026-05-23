import type {
  ScamAnalysisResult,
  ScamRiskLevel,
  SuspiciousPhrase,
  SuspiciousUrl,
  DetectedThreat,
} from '@/types/scamCheck';

/** Pattern definitions for mock AI threat detection */
const URGENCY_PATTERNS: { regex: RegExp; label: string }[] = [
  { regex: /\b(urgent|immediately|asap|right now|within \d+ hours?|act now|expires? (today|soon))\b/gi, label: 'Urgency pressure' },
  { regex: /\b(account (will be )?(suspended|closed|locked|terminated))\b/gi, label: 'Account threat' },
  { regex: /\b(last chance|final notice|immediate action required)\b/gi, label: 'Final notice tactic' },
  { regex: /\b(verify (now|immediately)|confirm within)\b/gi, label: 'Verification rush' },
  { regex: /\b(your (package|delivery) (failed|held|pending))\b/gi, label: 'Delivery scare' },
];

const FEAR_PATTERNS: { regex: RegExp; label: string }[] = [
  { regex: /\b(legal action|prosecution|arrest|warrant|police|irs|tax fraud)\b/gi, label: 'Legal intimidation' },
  { regex: /\b(unauthorized (access|transaction|login)|suspicious activity detected)\b/gi, label: 'Security scare' },
  { regex: /\b(you (will )?lose access|funds? (will be )?frozen|money (at risk))\b/gi, label: 'Loss threat' },
  { regex: /\b(compromised|hacked|breach detected)\b/gi, label: 'Breach claim' },
];

const AUTHORITY_PATTERNS: { regex: RegExp; label: string }[] = [
  { regex: /\b(bank|paypal|amazon|apple|microsoft|google|irs|fbi|police|government)\s*(security|support|team|department)\b/gi, label: 'Impersonated organization' },
  { regex: /\b(official (notice|notification|alert)|dear (customer|user|account holder))\b/gi, label: 'Generic official tone' },
  { regex: /\b(hr department|human resources|recruitment team|hiring manager)\b/gi, label: 'HR/recruiter impersonation' },
  { regex: /\b(ceo|founder|director) (needs|requested|asked)\b/gi, label: 'Executive impersonation' },
];

const OTP_SCAM_PATTERNS: { regex: RegExp; label: string }[] = [
  { regex: /\b(otp|one[- ]?time (password|pin|code)|verification code|6[- ]?digit code)\b/gi, label: 'OTP mention' },
  { regex: /\b(share (the )?code|send (us )?the code|reply with (your )?code|do not share.*except)\b/gi, label: 'Code sharing request' },
  { regex: /\b(we sent (you )?a code|enter the code (we|that))\b/gi, label: 'Unsolicited code flow' },
];

const JOB_SCAM_PATTERNS: { regex: RegExp; label: string }[] = [
  { regex: /\b(work from home|easy (money|income)|\$\d+[\d,]*\s*(per day|\/day|weekly|a week))\b/gi, label: 'Too-good job offer' },
  { regex: /\b(internship (offer|position)|hired immediately|no interview required)\b/gi, label: 'Suspicious hiring' },
  { regex: /\b(pay (a )?fee|registration fee|training fee|equipment deposit)\b/gi, label: 'Upfront payment request' },
  { regex: /\b(telegram|whatsapp).{0,30}(interview|offer|job)\b/gi, label: 'Informal channel hiring' },
];

const BANK_SCAM_PATTERNS: { regex: RegExp; label: string }[] = [
  { regex: /\b(unusual (transaction|activity|withdrawal)|reverse (the )?charge)\b/gi, label: 'Fake bank alert' },
  { regex: /\b(confirm your (card|account)|update (your )?banking details|verify (your )?identity)\b/gi, label: 'Credential harvest' },
  { regex: /\b(wire transfer|western union|gift card|bitcoin|crypto wallet)\b/gi, label: 'Untraceable payment' },
];

const MANIPULATION_TACTICS: { regex: RegExp; tactic: string }[] = [
  { regex: /\b(limited (time|spots?)|only \d+ left|exclusive offer)\b/gi, tactic: 'Scarcity manipulation' },
  { regex: /\b(congratulations|you('ve| have) (won|been selected)|lucky winner)\b/gi, tactic: 'Prize/lottery lure' },
  { regex: /\b(confidential|do not (tell|share)|keep this (between|secret))\b/gi, tactic: 'Secrecy pressure' },
  { regex: /\b(friend in need|stranded|emergency.{0,20}money)\b/gi, tactic: 'Emotional exploitation' },
  { regex: /\b(click (here|below|link)|tap here|open (the )?attachment)\b/gi, tactic: 'Push to click' },
];

const GRAMMAR_PATTERNS: { regex: RegExp; flag: string }[] = [
  { regex: /\b(dear (customer|user|sir\/madam|valued))\b/gi, flag: 'Generic greeting (common in mass scams)' },
  { regex: /\b(click here to)\b/gi, flag: 'Awkward call-to-action phrasing' },
  { regex: /\s{2,}/g, flag: 'Irregular spacing detected' },
  { regex: /[A-Z]{4,}/g, flag: 'Excessive capitalization' },
  { regex: /\b(recieve|occured|seperate|acount|verifiy|bannk)\b/gi, flag: 'Common scam misspellings' },
];

const URL_REGEX =
  /https?:\/\/[^\s<>"{}|\\^`[\]]+|www\.[^\s<>"{}|\\^`[\]]+|bit\.ly\/[^\s]+|t\.co\/[^\s]+/gi;

const SUSPICIOUS_DOMAIN_HINTS = [
  { test: (d: string) => /\d/.test(d.replace(/\./g, '')) && /[a-z]/.test(d), reason: 'Numbers mixed into domain (lookalike trick)' },
  { test: (d: string) => /(secure|login|verify|account|update|support)-/.test(d), reason: 'Security-keyword subdomain bait' },
  { test: (d: string) => /\.(xyz|top|click|buzz|loan|tk|ml|ga|cf)\b/i.test(d), reason: 'High-risk TLD often used in scams' },
  { test: (d: string) => /paypa[1l]|amaz[o0]n|goo[g9]le|micr[o0]s[o0]ft|app[1l]e/i.test(d), reason: 'Brand lookalike domain' },
  { test: (d: string) => d.split('.').length > 3, reason: 'Excessive subdomains hiding real host' },
  { test: (d: string) => /bit\.ly|tinyurl|t\.co|goo\.gl|rb\.gy/i.test(d), reason: 'URL shortener hides destination' },
];

function extractDomain(url: string): string {
  try {
    const normalized = url.startsWith('http') ? url : `https://${url}`;
    return new URL(normalized).hostname.toLowerCase();
  } catch {
    return url.toLowerCase();
  }
}

function findMatches(
  text: string,
  patterns: { regex: RegExp; label: string }[]
): { labels: string[]; phrases: SuspiciousPhrase[] } {
  const labels = new Set<string>();
  const phrases: SuspiciousPhrase[] = [];

  for (const { regex, label } of patterns) {
    const re = new RegExp(regex.source, regex.flags);
    let match: RegExpExecArray | null;
    while ((match = re.exec(text)) !== null) {
      labels.add(label);
      const matched = match[0];
      if (matched.length < 3) continue;
      const exists = phrases.some((p) => p.start === match!.index && p.text === matched);
      if (!exists) {
        phrases.push({
          text: matched,
          start: match.index,
          end: match.index + matched.length,
          reason: label,
        });
      }
    }
  }

  return { labels: [...labels], phrases };
}

function analyzeUrls(text: string): SuspiciousUrl[] {
  const urls = [...text.matchAll(URL_REGEX)].map((m) => m[0]);
  const results: SuspiciousUrl[] = [];

  for (const url of urls) {
    const domain = extractDomain(url);
    for (const { test, reason } of SUSPICIOUS_DOMAIN_HINTS) {
      if (test(domain) || test(url)) {
        results.push({ url, domain, reason });
        break;
      }
    }
    // Only flag URLs with concrete suspicious signals (avoid scoring every link)
  }

  return results;
}

function scoreToRiskLevel(score: number): ScamRiskLevel {
  if (score >= 75) return 'critical';
  if (score >= 50) return 'high';
  if (score >= 25) return 'medium';
  return 'low';
}

function buildExplanation(
  score: number,
  riskLevel: ScamRiskLevel,
  tactics: string[],
  urlCount: number
): string {
  if (riskLevel === 'low') {
    return 'This message shows few classic scam indicators, but stay cautious — sophisticated scams can look legitimate. When in doubt, verify through official channels.';
  }
  if (riskLevel === 'medium') {
    return `Several warning signs were detected (${tactics.slice(0, 2).join(', ') || 'suspicious patterns'}). Treat this as potentially deceptive until you confirm the sender through a trusted contact method.`;
  }
  if (riskLevel === 'high') {
    return `This message matches multiple scam patterns including ${tactics.slice(0, 3).join(', ') || 'manipulation tactics'}. Do not click links, share codes, or send money.`;
  }
  return `Critical risk (${score}%): This strongly resembles known fraud templates${urlCount ? ' with dangerous links' : ''}. Do not engage — report and delete.`;
}

function buildSafetyActions(riskLevel: ScamRiskLevel, hasUrls: boolean, hasOtp: boolean): string[] {
  const actions = [
    'Do not click links or open attachments in the suspicious message.',
    'Verify the sender by contacting the organization through their official website or app — not reply links.',
  ];
  if (hasUrls) {
    actions.push('Type official website addresses manually instead of using pasted links.');
  }
  if (hasOtp) {
    actions.push('Never share OTPs, PINs, or verification codes — legitimate services never ask for them via message.');
  }
  if (riskLevel === 'high' || riskLevel === 'critical') {
    actions.push('Report the message to your email provider, carrier, or platform abuse team.');
    actions.push('If you already shared information, contact your bank and change passwords immediately.');
  }
  actions.push('When unsure, ask a trusted person or use CyberQuest challenges to practice spotting red flags.');
  return actions;
}

/**
 * Mock AI scam analysis — replace with API call when integrating real LLM.
 * Simulates network delay via Promise in the hook/page layer.
 */
export function analyzeScamText(text: string): ScamAnalysisResult {
  const trimmed = text.trim();

  if (trimmed.length < 10) {
    throw new Error('Please paste at least 10 characters of the suspicious message for analysis.');
  }

  const urgency = findMatches(trimmed, URGENCY_PATTERNS);
  const fear = findMatches(trimmed, FEAR_PATTERNS);
  const authority = findMatches(trimmed, AUTHORITY_PATTERNS);
  const otp = findMatches(trimmed, OTP_SCAM_PATTERNS);
  const job = findMatches(trimmed, JOB_SCAM_PATTERNS);
  const bank = findMatches(trimmed, BANK_SCAM_PATTERNS);

  const manipulationTactics = new Set<string>();
  for (const { regex, tactic } of MANIPULATION_TACTICS) {
    if (regex.test(trimmed)) manipulationTactics.add(tactic);
  }

  const grammarFlags = new Set<string>();
  for (const { regex, flag } of GRAMMAR_PATTERNS) {
    if (regex.test(trimmed)) grammarFlags.add(flag);
  }

  const suspiciousUrls = analyzeUrls(trimmed);

  const allPhrases = [
    ...urgency.phrases,
    ...fear.phrases,
    ...authority.phrases,
    ...otp.phrases,
    ...job.phrases,
    ...bank.phrases,
  ]
    .sort((a, b) => a.start - b.start)
    .filter(
      (p, i, arr) => arr.findIndex((x) => x.start === p.start && x.end === p.end) === i
    );

  const urgencyIndicators = [...new Set([...urgency.labels, ...fear.labels])];
  const authorityPatterns = authority.labels;

  let score = 0;
  score += Math.min(urgencyIndicators.length * 8, 24);
  score += Math.min(authorityPatterns.length * 7, 21);
  score += Math.min(manipulationTactics.size * 6, 24);
  score += Math.min(suspiciousUrls.length * 12, 24);
  score += Math.min(otp.labels.length * 10, 20);
  score += Math.min(job.labels.length * 8, 16);
  score += Math.min(bank.labels.length * 8, 16);
  score += Math.min(grammarFlags.size * 3, 9);
  score += Math.min(allPhrases.length * 2, 10);

  if (trimmed.length < 50) score = Math.max(0, score - 5);

  const finalScore = Math.min(100, Math.max(0, score));
  const riskLevel = scoreToRiskLevel(finalScore);

  const threats: DetectedThreat[] = [];
  const addThreat = (category: string, description: string, severity: 'low' | 'medium' | 'high') => {
    threats.push({
      id: `t-${threats.length}`,
      category,
      description,
      severity,
    });
  };

  if (urgencyIndicators.length) addThreat('Urgency / Fear', `${urgencyIndicators.length} pressure tactic(s) detected`, 'high');
  if (authorityPatterns.length) addThreat('Fake Authority', `Impersonation patterns: ${authorityPatterns.join(', ')}`, 'high');
  if (manipulationTactics.size) addThreat('Manipulation', [...manipulationTactics].join('; '), 'medium');
  if (suspiciousUrls.length) addThreat('Malicious Links', `${suspiciousUrls.length} suspicious URL(s) found`, 'high');
  if (otp.labels.length) addThreat('OTP Scam', 'Requests involving verification codes detected', 'high');
  if (job.labels.length) addThreat('Job / Internship Scam', 'Employment fraud indicators present', 'medium');
  if (bank.labels.length) addThreat('Financial Fraud', 'Fake banking or payment patterns detected', 'high');
  if (grammarFlags.size) addThreat('Grammar / Style', `${grammarFlags.size} writing red flag(s)`, 'low');

  const explanation = buildExplanation(
    finalScore,
    riskLevel,
    [...manipulationTactics],
    suspiciousUrls.length
  );

  return {
    score: finalScore,
    riskLevel,
    detectedThreats: threats,
    manipulationTactics: [...manipulationTactics],
    suspiciousPhrases: allPhrases,
    urgencyIndicators,
    authorityPatterns,
    suspiciousUrls,
    grammarFlags: [...grammarFlags],
    safetyActions: buildSafetyActions(
      riskLevel,
      suspiciousUrls.length > 0,
      otp.labels.length > 0
    ),
    explanation,
    analyzedAt: new Date().toISOString(),
  };
}

/** Simulated API delay for mock AI */
export function analyzeScamTextAsync(text: string, delayMs = 1800): Promise<ScamAnalysisResult> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(analyzeScamText(text));
      } catch (e) {
        reject(e);
      }
    }, delayMs);
  });
}
