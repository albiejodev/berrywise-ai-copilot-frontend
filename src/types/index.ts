export interface TrendPoint {
  quarter: string;
  value: number;
}

export interface AnalysisResult {
  summary: string;
  positiveSignals: string[];
  risks: string[];
  growthOpportunities: string[];
  managementConcerns: string[];
  investorInsights: string[];
  sentiment: "Positive" | "Neutral" | "Negative";
  confidence: number;
  riskScore?: number;
  revenueTrend?: TrendPoint[];
  profitTrend?: TrendPoint[];
}

export interface Report {
  _id: string;
  companyName: string;
  fileName: string;
  rawText: string;
  analysis?: AnalysisResult;
  createdAt?: string;
}

export interface ComparisonResult {
  revenueDifference: string;
  ebitdaChanges: string;
  costIncrease: string;
  hiringChanges: string;
  growthSlowdown: string;
  newRisks: string[];
  managementChanges: string[];
  summary: string;
}

export interface ChatMessage {
  _id?: string;
  reportId: string;
  role: "user" | "assistant";
  content: string;
  createdAt?: string;
}
