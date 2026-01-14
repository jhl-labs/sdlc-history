export type Lane = 'developer' | 'infrastructure' | 'both';
export type StageType = 'analysis' | 'development' | 'review' | 'test' | 'deploy' | 'operation';

export interface Stage {
  id: string;
  name: string;
  type: StageType;
  lane: Lane;
  subLabel?: string;
  aiEnhanced?: boolean;
  agentDriven?: boolean;
  automationLevel: number;
  tools: string[];
  keywords: string[];
}

export interface CICDConfig {
  enabled: boolean;
  type: 'none' | 'partial' | 'full' | 'gitops' | 'ai-assisted' | 'agentic';
  label?: string;
  coverage: number;
  tools: string[];
}

export interface AIMetrics {
  influence: number;
  automation: number;
  humanRole: string;
  aiRole: string;
  agentCoverage: number;
}

export interface Milestone {
  year: string;
  event: string;
  icon: string;
  impact: string;
  isKey?: boolean;
}

export interface CultureChange {
  before: string;
  after: string;
  icon: string;
}

export interface Quote {
  text: string;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
  type: 'insight' | 'warning' | 'tip' | 'change';
}

export interface LaneInfo {
  title: string;
  desc: string;
  icon: string;
  executor: string; // 누가 실행하는지: Human, Script, AI, Agent
}

export interface Era {
  id: string;
  name: string;
  subtitle: string;
  yearRange: string;
  color: string;
  tagline: string;
  developerLane: LaneInfo;
  infraLane: LaneInfo;
  developerStages: Stage[];
  infraStages: Stage[];
  cicd: CICDConfig;
  ai: AIMetrics;
  milestones: Milestone[];
  cultureChanges: CultureChange[];
  quotes: Quote[];
  keyTools: string[];
  characteristics: string[];
}
