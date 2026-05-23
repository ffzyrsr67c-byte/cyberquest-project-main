/** Scam Check feature types — ready for future LLM API integration */

export type ScamRiskLevel = 'low' | 'medium' | 'high' | 'critical';

export interface SuspiciousPhrase {
  text: string;
  start: number;
  end: number;
  reason: string;
}

export interface SuspiciousUrl {
  url: string;
  domain: string;
  reason: string;
}

export interface DetectedThreat {
  id: string;
  category: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
}

export interface ScamAnalysisResult {
  score: number;
  riskLevel: ScamRiskLevel;
  detectedThreats: DetectedThreat[];
  manipulationTactics: string[];
  suspiciousPhrases: SuspiciousPhrase[];
  urgencyIndicators: string[];
  authorityPatterns: string[];
  suspiciousUrls: SuspiciousUrl[];
  grammarFlags: string[];
  safetyActions: string[];
  explanation: string;
  analyzedAt: string;
}

export type ScamAnalysisStatus = 'idle' | 'loading' | 'success' | 'error';
