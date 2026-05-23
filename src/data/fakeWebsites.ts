import type { FakeWebsiteScenario } from '@/types';

export const fakeWebsiteScenarios: FakeWebsiteScenario[] = [
  {
    id: 'w1',
    url: 'https://www.amazon.com/signin',
    isFake: false,
    brand: 'Amazon',
    redFlags: [],
    explanation: 'Correct HTTPS, official amazon.com domain, standard sign-in path.',
  },
  {
    id: 'w2',
    url: 'https://www.amaz0n-deals.com/login',
    isFake: true,
    brand: 'Amazon',
    redFlags: [
      'Zero (0) substituted for letter O',
      'Not amazon.com — extra words in domain',
      'Deals subdomain on unrelated registrar',
    ],
    explanation:
      'Attackers register lookalike domains. "amaz0n-deals.com" is not owned by Amazon.',
  },
  {
    id: 'w3',
    url: 'http://secure-paypal.com.verify-account.net',
    isFake: true,
    brand: 'PayPal',
    redFlags: [
      'HTTP instead of HTTPS',
      'Real brand name buried in subdomain',
      'Actual domain is verify-account.net',
    ],
    explanation:
      'Read domains right-to-left: the TLD owner is verify-account.net. "paypal" is only a subdomain trick.',
  },
  {
    id: 'w4',
    url: 'https://accounts.google.com',
    isFake: false,
    brand: 'Google',
    redFlags: [],
    explanation: 'Official Google accounts hostname with valid HTTPS.',
  },
  {
    id: 'w5',
    url: 'https://www.netfl1x.com/billing',
    isFake: true,
    brand: 'Netflix',
    redFlags: [
      'Number 1 instead of letter l in netflix',
      'Billing urgency pages are common phish templates',
    ],
    explanation: 'Homoglyph attacks swap similar-looking characters in the domain.',
  },
  {
    id: 'w6',
    difficulty: 'beginner',
    url: 'https://www.linkedin.com/login',
    isFake: false,
    brand: 'LinkedIn',
    redFlags: [],
    explanation: 'Official linkedin.com domain with HTTPS.',
  },
  {
    id: 'w7',
    difficulty: 'intermediate',
    url: 'https://secure.linkedin-login.verify-session.com',
    isFake: true,
    brand: 'LinkedIn',
    redFlags: ['linkedin in subdomain only', 'Real host is verify-session.com'],
    explanation: 'Brand name in subdomain — actual site owner is verify-session.com.',
  },
  {
    id: 'w8',
    difficulty: 'beginner',
    url: 'https://www.wellsfargo.com',
    isFake: false,
    brand: 'Wells Fargo',
    redFlags: [],
    explanation: 'Correct wellsfargo.com domain.',
  },
  {
    id: 'w9',
    difficulty: 'expert',
    url: 'https://login.microsoftonline.com.evil-azure.net/common/oauth2',
    isFake: true,
    brand: 'Microsoft',
    redFlags: ['microsoftonline.com is subdomain', 'evil-azure.net owns the domain'],
    explanation: 'Advanced phish mimics Microsoft OAuth path on attacker-controlled domain.',
  },
  {
    id: 'w10',
    difficulty: 'intermediate',
    url: 'https://instagram-security-verification.co',
    isFake: true,
    brand: 'Instagram',
    redFlags: ['Not instagram.com', 'Security-themed keyword domain'],
    explanation: 'Instagram official site is instagram.com — not keyword-stuffed .co domains.',
  },
];

export function getFakeWebsiteScenarios(difficulty?: 'beginner' | 'intermediate' | 'expert' | 'advanced') {
  if (!difficulty) return fakeWebsiteScenarios;
  const d = difficulty === 'advanced' ? 'expert' : difficulty;
  if (d === 'beginner') {
    return fakeWebsiteScenarios.filter((s) => !s.difficulty || s.difficulty === 'beginner');
  }
  if (d === 'intermediate') {
    return fakeWebsiteScenarios.filter((s) => s.difficulty === 'intermediate' || !s.difficulty);
  }
  return fakeWebsiteScenarios.filter((s) => s.difficulty === 'expert');
}
