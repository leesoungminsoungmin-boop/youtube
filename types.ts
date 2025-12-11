export interface ScriptAnalysis {
  hookStrategy: string;
  pacingAnalysis: string;
  viralElements: string[];
  structureBreakdown: {
    section: string;
    purpose: string;
  }[];
  suggestedTopics: string[]; // AI recommended topics
}

export interface GeneratedScript {
  title: string;
  thumbnailIdea: string;
  scriptContent: string; // Markdown formatted
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',        // Step 1: Analyzing source script
  TOPIC_SELECTION = 'TOPIC_SELECTION', // Step 2: User selecting topic
  GENERATING = 'GENERATING',      // Step 3: Generating final script
  COMPLETE = 'COMPLETE',          // Result shown
  ERROR = 'ERROR'
}