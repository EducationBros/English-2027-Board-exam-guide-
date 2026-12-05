export type BookKey = 'first-flight-prose' | 'first-flight-poems' | 'footprints';

export interface ChapterCharacterOrDevice {
  name: string;
  roleOrType: string;
  boardInsight: string;
}

export interface ChapterMCQ {
  id: string;
  type: 'Plot / Detail' | 'Character / Message' | 'Assertion & Reason' | 'Extract / Device' | 'Inference / Value';
  prompt: string;
  extract?: string;
  assertion?: string;
  reason?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ChapterNote {
  id: string;
  order: number;
  title: string;
  author: string;
  book: 'First Flight' | 'Footprints Without Feet';
  category: 'Prose' | 'Poem' | 'Supplementary Reader';
  bookKey: BookKey;
  settingLocation: string;
  summary60s: string;
  highYieldNotes: {
    heading: string;
    points: string[];
  }[];
  vaultTitle: string;
  vaultItems: ChapterCharacterOrDevice[];
  examCallout: {
    label: string;
    quoteOrTheme: string;
  };
  recap30s: string[];
  mcqs: ChapterMCQ[];
  audioSegments: {
    section: string;
    text: string;
  }[];
}

export interface PyqQuestion {
  id: string;
  year: number;
  setLabel: string;
  book: 'First Flight (Prose)' | 'First Flight (Poem)' | 'Footprints Without Feet' | 'Reading & Writing';
  chapterTitle: string;
  marks: 2 | 3 | 5 | 6;
  repeatCount: number;
  questionType: 'Repeated PYQ' | '2026 Board Paper' | 'Indirect / HOTS' | '2027 Predicted';
  question: string;
  valuePoints: string[];
  modelAnswer: string;
}

export interface LiteraryMapPin {
  id: string;
  region: 'India' | 'World';
  placeName: string;
  chapterTitle: string;
  book: string;
  xPercent: number;
  yPercent: number;
  significance: string;
  boardQuestion2M: string;
  boardAnswer2M: string;
}
