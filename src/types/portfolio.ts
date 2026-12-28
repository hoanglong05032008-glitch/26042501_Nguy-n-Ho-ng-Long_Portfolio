export type PortfolioSection = 'about' | 'projects' | 'reflection' | 'appendix';

export interface ImageSlot {
  id: string;
  sourceFile: string;
  figureLabel: string;
  title: string;
  description?: string;
  aspect?: '16:9' | '4:3' | '3:4';
}

export interface ProcessStep {
  step: string;
  detail: string;
}

export interface AcademicSourceRow {
  sourceName: string;
  title: string;
  authors: string;
  institution: string;
  year: string;
  method: string;
  citations: string;
  recency: string;
  note: string;
}

export interface PromptTaskBlock {
  taskTitle: string;
  context: string;
  basicPrompt: string;
  improvedPrompt: string;
  advancedPrompt: string;
  evaluation: string;
}

export interface ComparisonRow {
  criteria: string;
  basic: string;
  improved: string;
  advanced: string;
}

export interface ToolComparisonRow {
  tool: string;
  role: string;
  strengths: string;
  limitations: string;
}

export interface ProjectItem {
  id: string;
  number: number;
  code: string;
  title: string;
  shortTitle: string;
  moduleName: string;
  sourceFile: string;
  objective: string;
  summary: string;
  toolsUsed: string[];
  stickerKey: 'pixelCoding' | 'pixelWave' | 'realStudy' | 'realHero';
  processSteps: ProcessStep[];
  outcomes: string[];
  highlights?: { label: string; value: string }[];
  externalLink?: { label: string; url: string };
  imageSlots: ImageSlot[];
  academicRanking?: string[];
  academicSources?: AcademicSourceRow[];
  promptTasks?: PromptTaskBlock[];
  promptComparisonTable?: ComparisonRow[];
  promptGoldenRules?: string[];
  workflowColumns?: { name: string; description: string }[];
  collaborationChallenges?: { challenge: string; solution: string }[];
  aiToolsTable?: ToolComparisonRow[];
  colorPalette?: { hex: string; name: string }[];
  sampleQuote?: string;
  processChanges?: string[];
  ethicsAnalysis?: string[];
  policyReferences?: { code: string; title: string; relevance: string }[];
  essayPrompts?: { stage: string; prompt: string; evaluation: string; revision: string }[];
   personalPrinciples?: string[];
  contentModules?: AppendixModule[];
}

export interface UploadedImageRecord {
  dataUrl: string;
  fileName: string;
  updatedAt: number;
}

export interface AppendixModule {
  moduleName: string;
  title: string;
  focus: string;
  items: string[];
}

export interface ReflectionPillar {
  number: string;
  title: string;
  description: string;
}
