import type { PhishingScenario } from '@/types';

export const phishingScenarios: PhishingScenario[] = [
  {
    id: 'p1',
    type: 'email',
    from: 'security@paypa1-support.com',
    subject: 'URGENT: Your account will be suspended',
    body: `Dear Customer,

We detected unusual activity on your account. Verify your identity within 24 hours or your account will be permanently locked.

Click here to verify: http://paypa1-secure-login.xyz/verify

Thank you,
PayPal Security Team`,
    highlights: [
      { start: 6, end: 35, label: 'Misspelled / fake domain in sender' },
      { start: 120, end: 145, label: 'Urgency pressure tactic' },
      { start: 175, end: 215, label: 'Suspicious URL (not paypal.com)' },
    ],
    correctVerdict: 'phishing',
    explanation:
      'This is a classic phishing email. The sender domain uses "1" instead of "l", the link goes to an unrelated .xyz domain, and urgency is used to bypass your judgment.',
    tips: [
      'Always check the sender domain character by character.',
      'Hover over links before clicking — the real URL shows in the preview.',
      'Legitimate companies rarely threaten immediate account closure.',
    ],
  },
  {
    id: 'p2',
    type: 'email',
    from: 'noreply@github.com',
    subject: 'New sign-in from Chrome on macOS',
    body: `Hi there,

A new sign-in to your GitHub account was detected.

Device: Chrome on macOS
Location: San Francisco, CA
Time: May 20, 2026 at 2:14 PM

If this was you, no action is needed. If not, review your security settings at github.com/settings/security.

— The GitHub Team`,
    highlights: [],
    correctVerdict: 'safe',
    explanation:
      'This matches a typical security notification pattern: no password request, links point to the real github.com domain, and it offers a clear action only if the sign-in was not you.',
    tips: [
      'Safe emails often reference official domains without lookalike typos.',
      'They inform rather than pressure you to click immediately.',
    ],
  },
  {
    id: 'p3',
    type: 'sms',
    from: '+1 (888) 555-0192',
    body: `USPS: Your package delivery failed. Update your address and pay $1.99 redelivery fee: bit.ly/pkg-usps-now`,
    highlights: [
      { start: 0, end: 4, label: 'Generic carrier impersonation' },
      { start: 55, end: 75, label: 'Shortened URL hides destination' },
      { start: 80, end: 95, label: 'Small fee to steal card details' },
    ],
    correctVerdict: 'phishing',
    explanation:
      'Smishing (SMS phishing) often uses shortened links and small fees. USPS does not charge redelivery via random text links.',
    tips: [
      'Go directly to usps.com instead of clicking text links.',
      'Be wary of bit.ly and similar shorteners in unexpected texts.',
    ],
  },
  {
    id: 'p4',
    type: 'email',
    from: 'hr@yourcompany-internal.net',
    subject: 'Updated benefits enrollment — action required',
    body: `Hello,

HR has updated the benefits portal. All employees must re-enroll by Friday using the new system.

Sign in with your work credentials: https://yourcompany-benefits-update.co/login

IT Helpdesk`,
    highlights: [
      { start: 6, end: 38, label: 'Unofficial HR domain' },
      { start: 130, end: 175, label: 'External .co domain for internal HR' },
    ],
    correctVerdict: 'suspicious',
    explanation:
      'This could be legitimate internal mail or a targeted phish. The domain is not your company\'s known domain — treat as suspicious until verified through official IT channels.',
    tips: [
      'When unsure, contact IT via a known phone number or internal chat — not reply links.',
      'Suspicious is valid when you need more verification.',
    ],
  },
  {
    id: 'p5',
    difficulty: 'beginner',
    type: 'email',
    from: 'alerts@chase-secure-banking.com',
    subject: 'Unusual withdrawal attempt — $2,847.00',
    body: `Dear Cardholder,

We blocked a withdrawal of $2,847.00 to an international account. If this wasn't you, confirm your identity immediately:

https://chase-verify-secure-login.co/auth

Failure to respond within 2 hours will release the transaction.

Chase Fraud Prevention`,
    highlights: [
      { start: 6, end: 35, label: 'Not chase.com domain' },
      { start: 45, end: 75, label: 'Fear / large dollar amount' },
      { start: 130, end: 170, label: 'Fake chase URL on .co TLD' },
    ],
    correctVerdict: 'phishing',
    explanation: 'Banks do not use random .co domains for fraud alerts. Real Chase links live on chase.com.',
    tips: ['Open your banking app directly — never use email links for fraud alerts.'],
  },
  {
    id: 'p6',
    difficulty: 'beginner',
    type: 'email',
    from: 'careers@techcorp-internships.net',
    subject: 'Congratulations — Remote Internship Offer ($45/hr)',
    body: `Hi,

You were selected for our Software Internship Program. No interview needed — start Monday!

Complete onboarding: http://techcorp-hr-onboarding.xyz/form
Pay $75 equipment deposit (refundable) via wire transfer.

HR — TechCorp Global`,
    highlights: [
      { start: 80, end: 110, label: 'No interview + high pay red flag' },
      { start: 150, end: 190, label: 'Upfront fee / wire transfer' },
    ],
    correctVerdict: 'phishing',
    explanation: 'Legitimate internships never require upfront deposits. Unsolicited offers with fees are job scams.',
    tips: ['Verify companies on LinkedIn and official career pages.'],
  },
  {
    id: 'p7',
    difficulty: 'intermediate',
    type: 'social',
    from: '@MetaSupport_Verified (Instagram DM)',
    body: `Your account will be deleted in 24 hours for copyright violations.

Appeal here: bit.ly/meta-appeal-now

Reply with your login email and password to expedite review.

— Meta Business Team`,
    highlights: [
      { start: 0, end: 30, label: 'Fake verified account name' },
      { start: 95, end: 130, label: 'Requests password via DM' },
    ],
    correctVerdict: 'phishing',
    explanation: 'Platforms never ask for passwords in DMs. Shortened links hide phishing pages.',
    tips: ['Report the account and check violations only inside the official app.'],
  },
  {
    id: 'p8',
    difficulty: 'expert',
    type: 'email',
    from: 'it-security@company.com',
    subject: 'Mandatory MFA reset — action by EOD',
    body: `All staff,

Due to a vendor breach we are resetting MFA tokens. Re-enroll using the temporary portal:

https://login.microsoftonline.com.common-oauth.net/mfa-reset

Use your corporate credentials. This is required by CISO office.

IT Security`,
    highlights: [
      { start: 120, end: 175, label: 'microsoftonline.com buried in fake domain' },
    ],
    correctVerdict: 'phishing',
    explanation: 'Sophisticated spear-phish mimics IT policy. Real Microsoft login is login.microsoftonline.com only.',
    tips: ['Confirm MFA changes through your IT ticket system, not email links.'],
  },
];

export function getPhishingScenarios(difficulty?: 'beginner' | 'intermediate' | 'expert' | 'advanced') {
  if (!difficulty) return phishingScenarios;
  const d = difficulty === 'advanced' ? 'expert' : difficulty;
  if (d === 'beginner') {
    return phishingScenarios.filter((s) => !s.difficulty || s.difficulty === 'beginner');
  }
  if (d === 'intermediate') {
    return phishingScenarios.filter(
      (s) => s.difficulty === 'intermediate' || s.id === 'p4' || s.id === 'p3'
    );
  }
  return phishingScenarios.filter((s) => s.difficulty === 'expert');
}
