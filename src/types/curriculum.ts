export type ModuleId = 'nanomaterials' | 'polymers' | 'green-chemistry';

export type AppView = 'overview' | 'learn' | 'labs' | 'recall' | 'quiz' | 'notes';

export type LabId = 'spr-bandgap' | 'magnetism' | 'tg-explorer' | 'mw-pdi' | 'oled-sim' | 'atom-economy';

export interface PdfSource {
  id: ModuleId;
  title: string;
  subtitle: string;
  path: string;
  pageCount: number;
  pagesLabel: string;
}

export interface ModuleMeta {
  id: ModuleId;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  accentHex: string;
  accentTextClass: string;
  accentBgSoftClass: string;
  accentBorderClass: string;
  pdfPath: string;
  pdfPages: number;
}

export type LessonBlock =
  | { type: 'heading'; text: string }
  | { type: 'prose'; text: string }
  | { type: 'bullets'; items: string[] }
  | { type: 'formula'; label: string; equation: string; note?: string }
  | { type: 'note'; label: string; text: string }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | {
      type: 'grid';
      columns: 2 | 3;
      items: { title: string; detail: string; sub?: string }[];
    }
  | {
      type: 'reaction';
      title: string;
      reactants: string;
      conditions: string;
      products: string;
      mechanism?: string;
    }
  | {
      type: 'lab-link';
      labId: LabId;
      title: string;
      description: string;
    }
  | {
      type: 'monomer-exercise';
      rows: { molecule: string; formula: string; isMonomer: boolean; reason: string }[];
    };

export interface LessonCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  moduleId: ModuleId;
  order: number;
  title: string;
  pdfPageRef: string;
  summary: string;
  keyTakeaways: string[];
  blocks: LessonBlock[];
  quickCheck?: LessonCheck;
}

export interface Flashcard {
  id: string;
  moduleId: ModuleId;
  topic: string;
  front: string;
  back: string;
  hint?: string;
}

export type CardRating = 'again' | 'good' | 'mastered';

export interface QuizQuestion {
  id: string;
  moduleId: ModuleId;
  topic: string;
  question: string;
  equation?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  timestamp: number;
  moduleFilter: ModuleId | 'all';
  score: number;
  total: number;
  breakdown: Record<ModuleId, { correct: number; total: number }>;
}

export interface StudyProgress {
  completedLessons: string[];
  cardRatings: Record<string, CardRating>;
  quizHistory: QuizAttempt[];
  lastLessonId?: string;
}
