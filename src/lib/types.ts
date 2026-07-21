export type Lang = "tr" | "en";

export type Bilingual = { tr: string; en: string };

export type RawQuestion = {
  topic: string;
  difficulty: number; // 1..5
  q: Bilingual;
  options: { tr: string[]; en: string[] };
  correct: number; // index
  explanation: Bilingual;
  tags?: string[];
};

export type QuestionDTO = {
  id: number;
  lessonSlug: string;
  topic: string;
  difficulty: number;
  question: Bilingual;
  options: { tr: string[]; en: string[] };
  correctIndex: number;
  explanation: Bilingual;
};

export type TestDTO = {
  id: number;
  slug: string;
  title: Bilingual;
  type: "practice" | "mixed";
  lessonSlug: string | null;
  questionIds: number[];
  durationMinutes: number;
  orderIndex: number;
};

export type ExamDTO = {
  id: number;
  code: string;
  title: Bilingual;
  questionIds: number[];
  durationMinutes: number;
  distribution: Record<string, number>;
  orderIndex: number;
};

export type FormulaDTO = {
  id: number;
  lessonSlug: string;
  title: Bilingual;
  latex: string;
  note: Bilingual;
};

export type LessonDTO = {
  id: number;
  slug: string;
  title: Bilingual;
  subtitle: Bilingual;
  description: Bilingual;
  color: string;
  icon: string;
  topics: Bilingual[];
  orderIndex: number;
};

// ---- Local (browser) progress models ----
export type AnswerRecord = {
  questionId: number;
  selected: number | null;
  correct: number;
  isCorrect: boolean;
};

export type SessionSummary = {
  id: string;
  kind: "exam" | "test" | "practice" | "custom";
  title: string;
  total: number;
  correct: number;
  durationSeconds: number;
  startedAt: number;
  finishedAt: number;
  answers: AnswerRecord[];
  lessonBreakdown?: Record<string, { total: number; correct: number }>;
};

export type ProgressState = {
  sessions: SessionSummary[];
  bookmarks: number[]; // question ids
  wrong: number[]; // question ids (unique)
};
