"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type {
  ExamDTO,
  FormulaDTO,
  LessonDTO,
  QuestionDTO,
  TestDTO,
} from "./types";

export type AppData = {
  lessons: LessonDTO[];
  questions: QuestionDTO[];
  questionMap: Record<number, QuestionDTO>;
  tests: TestDTO[];
  exams: ExamDTO[];
  formulas: FormulaDTO[];
  counts: { questions: number; tests: number; exams: number; formulas: number };
};

const Ctx = createContext<{ data: AppData | null; loading: boolean }>({
  data: null,
  loading: true,
});

export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/data")
      .then((r) => r.json())
      .then((j) => {
        if (!active) return;
        const questionMap: Record<number, QuestionDTO> = {};
        (j.questions as QuestionDTO[]).forEach((q) => {
          questionMap[q.id] = q;
        });
        setData({
          lessons: j.lessons,
          questions: j.questions,
          questionMap,
          tests: j.tests,
          exams: j.exams,
          formulas: j.formulas,
          counts: {
            questions: j.questions.length,
            tests: j.tests.length,
            exams: j.exams.length,
            formulas: j.formulas.length,
          },
        });
        setLoading(false);
      })
      .catch(() => setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return <Ctx.Provider value={{ data, loading }}>{children}</Ctx.Provider>;
}

export function useData() {
  return useContext(Ctx);
}
