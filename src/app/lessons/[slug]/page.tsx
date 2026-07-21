"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useData } from "@/lib/data-context";
import { useLang } from "@/lib/i18n";
import { Loader } from "@/components/Loader";
import { Math } from "@/components/Math";
import { exportFormulasPdf } from "@/lib/export";

export default function LessonPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, loading } = useData();
  const { lang, t } = useLang();

  if (loading || !data) {
    return (
      <Loader text={t("loadingData")[lang]} />
    );
  }

  const lesson = data.lessons.find((l) => l.slug === slug);
  if (!lesson) {
    return (
      <div className="py-20 text-center text-slate-500">
        {t("noQuestions")[lang]}
      </div>
    );
  }

  const tests = data.tests.filter(
    (x) => x.type === "practice" && x.lessonSlug === slug,
  );
  const formulas = data.formulas.filter((f) => f.lessonSlug === slug);
  const count = data.questions.filter((q) => q.lessonSlug === slug).length;

  return (
    <div className="space-y-6">
      <Link
        href="/lessons"
        className="text-sm text-blue-600 hover:underline"
      >
        ← {t("navLessons")[lang]}
      </Link>

      <div
        className="rounded-3xl p-6 text-white shadow-lg"
        style={{ background: lesson.color }}
      >
        <div className="text-3xl">{lesson.icon}</div>
        <h1 className="mt-1 text-2xl font-extrabold">{lesson.title[lang]}</h1>
        <p className="mt-1 text-sm opacity-90">{lesson.subtitle[lang]}</p>
        <p className="mt-3 max-w-2xl text-sm opacity-95">
          {lesson.description[lang]}
        </p>
        <div className="mt-3 text-sm font-semibold">
          {count} {t("questionsCount")[lang]}
        </div>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-bold text-slate-800">
          {t("topic")[lang]}
        </h2>
        <div className="flex flex-wrap gap-2">
          {lesson.topics.map((tp) => (
            <span
              key={tp[lang]}
              className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600"
            >
              {tp[lang]}
            </span>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">
            {t("startPractice")[lang]}
          </h2>
          <Link
            href="/formulas"
            className="text-sm text-blue-600 hover:underline"
          >
            {t("viewFormulas")[lang]} →
          </Link>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {tests.map((tt) => (
            <Link
              key={tt.slug}
              href={`/practice/${tt.slug}`}
              className="rounded-xl border border-slate-200 bg-white p-3 text-sm font-medium shadow-sm transition hover:border-blue-300 hover:shadow active:scale-[0.98]"
            >
              <div className="text-slate-800">{tt.title[lang]}</div>
              <div className="mt-1 text-xs text-slate-400">
                {tt.questionIds.length} {t("questionsCount")[lang]} ·{" "}
                {tt.durationMinutes} {t("min")[lang]}
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">
            {t("navFormulas")[lang]}
          </h2>
          <button
            onClick={() =>
              exportFormulasPdf(lesson.title[lang] + " — Formüller", [lesson], formulas, lang)
            }
            className="rounded-lg border border-slate-300 px-3 py-1 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all active:scale-[0.98]"
          >
            {t("exportPdf")[lang]}
          </button>
        </div>
        <div className="space-y-2">
          {formulas.map((f) => (
            <div
              key={f.id}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="text-sm font-semibold text-slate-700">
                {f.title[lang]}
              </div>
              <Math tex={f.latex} display />
              <div className="text-xs italic text-slate-500">
                {f.note[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
