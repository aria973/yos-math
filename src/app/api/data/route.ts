import { db } from "@/db";
import { lessons, questions, tests, examSheets, formulas } from "@/db/schema";
import { ensureSeeded } from "@/lib/seed-db";
import { LESSON_META } from "@/lib/content";
import { asc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  await ensureSeeded();

  const [ls, qs, ts, es, fs] = await Promise.all([
    db.select().from(lessons).orderBy(asc(lessons.orderIndex)),
    db.select().from(questions),
    db.select().from(tests).orderBy(asc(tests.orderIndex)),
    db.select().from(examSheets).orderBy(asc(examSheets.orderIndex)),
    db.select().from(formulas).orderBy(asc(formulas.orderIndex)),
  ]);

  const lessonsDTO = ls.map((l) => ({
    id: l.id,
    slug: l.slug,
    title: { tr: l.titleTr, en: l.titleEn },
    subtitle: { tr: l.subtitleTr, en: l.subtitleEn },
    description: { tr: l.descriptionTr, en: l.descriptionEn },
    color: l.color,
    icon: l.icon,
    topics: (LESSON_META.find((m) => m.slug === l.slug)?.topics ?? []),
    orderIndex: l.orderIndex,
  }));

  const questionsDTO = qs.map((q) => ({
    id: q.id,
    lessonSlug: q.lessonSlug,
    topic: q.topic,
    difficulty: q.difficulty,
    question: { tr: q.questionTr, en: q.questionEn },
    options: { tr: q.optionsTr as string[], en: q.optionsEn as string[] },
    correctIndex: q.correctIndex,
    explanation: { tr: q.explanationTr, en: q.explanationEn },
  }));

  const testsDTO = ts.map((t) => ({
    id: t.id,
    slug: t.slug,
    title: { tr: t.titleTr, en: t.titleEn },
    type: t.type as "practice" | "mixed",
    lessonSlug: t.lessonSlug,
    questionIds: t.questionIds,
    durationMinutes: t.durationMinutes,
    orderIndex: t.orderIndex,
  }));

  const examsDTO = es.map((e) => ({
    id: e.id,
    code: e.code,
    title: { tr: e.titleTr, en: e.titleEn },
    questionIds: e.questionIds,
    durationMinutes: e.durationMinutes,
    distribution: e.distribution as Record<string, number>,
    orderIndex: e.orderIndex,
  }));

  const formulasDTO = fs.map((f) => ({
    id: f.id,
    lessonSlug: f.lessonSlug,
    title: { tr: f.titleTr, en: f.titleEn },
    latex: f.latex,
    note: { tr: f.noteTr, en: f.noteEn },
  }));

  return Response.json({
    lessons: lessonsDTO,
    questions: questionsDTO,
    tests: testsDTO,
    exams: examsDTO,
    formulas: formulasDTO,
  });
}
