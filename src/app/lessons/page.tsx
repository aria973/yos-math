"use client";

import Link from "next/link";
import { useData } from "@/lib/data-context";
import { useLang } from "@/lib/i18n";
import { Loader } from "@/components/Loader";

export default function LessonsPage() {
  const { data, loading } = useData();
  const { t, lang } = useLang();

  if (loading || !data) {
    return (
      <Loader text={t("loadingData")[lang]} />
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-slate-800">
          {t("lessonsTitle")[lang]}
        </h1>
        <p className="text-sm text-slate-500">{t("lessonsSub")[lang]}</p>
      </div>

      {data.lessons.map((l, idx) => {
        const count = data.questions.filter((q) => q.lessonSlug === l.slug).length;
        const tests = data.tests.filter(
          (x) => x.type === "practice" && x.lessonSlug === l.slug,
        ).length;
        return (
          <div
            key={l.slug}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span
                className="grid h-12 w-12 place-items-center rounded-xl text-2xl text-white"
                style={{ background: l.color }}
              >
                {l.icon}
              </span>
              <div>
                <div className="text-lg font-bold text-slate-800">
                  {idx + 1}. {l.title[lang]}
                </div>
                <div className="text-sm text-slate-500">{l.subtitle[lang]}</div>
              </div>
            </div>

            <p className="mt-3 text-sm text-slate-600">{l.description[lang]}</p>

            <div className="mt-3 flex flex-wrap gap-2">
              {l.topics.map((tp) => (
                <span
                  key={tp[lang]}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
                >
                  {tp[lang]}
                </span>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-slate-400">
                {count} {t("questionsCount")[lang]} · {tests}{" "}
                {t("navPractice")[lang]}
              </span>
              <Link
                href={`/lessons/${l.slug}`}
                className="rounded-lg bg-blue-600 px-4 py-1.5 font-semibold text-white hover:bg-blue-700 transition-all active:scale-[0.98]"
              >
                {t("startPractice")[lang]}
              </Link>
              <Link
                href="/formulas"
                className="rounded-lg border border-slate-300 px-4 py-1.5 font-medium text-slate-700 hover:bg-slate-50 transition-all active:scale-[0.98]"
              >
                {t("viewFormulas")[lang]}
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
