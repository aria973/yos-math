"use client";

import Link from "next/link";
import { useState } from "react";
import { useData } from "@/lib/data-context";
import { useLang } from "@/lib/i18n";
import { Loader } from "@/components/Loader";

export default function PracticePage() {
  const { data, loading } = useData();
  const { t, lang } = useLang();
  const [tab, setTab] = useState<"practice" | "mixed">("practice");

  if (loading || !data) {
    return (
      <Loader text={t("loadingData")[lang]} />
    );
  }

  const practice = data.tests.filter((x) => x.type === "practice");
  const mixed = data.tests.filter((x) => x.type === "mixed");

  const practiceByLesson = data.lessons.map((l) => ({
    lesson: l,
    tests: practice.filter((x) => x.lessonSlug === l.slug),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-800">
          {t("practiceTitle")[lang]}
        </h1>
        <p className="text-sm text-slate-500">{t("practiceSub")[lang]}</p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setTab("practice")}
          className={`rounded-xl px-4 py-2 text-sm font-semibold ${
            tab === "practice"
              ? "bg-blue-600 text-white"
              : "border border-slate-300 text-slate-600"
          }`}
        >
          {t("practiceTab")[lang]}
        </button>
        <button
          onClick={() => setTab("mixed")}
          className={`rounded-xl px-4 py-2 text-sm font-semibold ${
            tab === "mixed"
              ? "bg-blue-600 text-white"
              : "border border-slate-300 text-slate-600"
          }`}
        >
          {t("mixedTab")[lang]}
        </button>
      </div>

      {tab === "practice" ? (
        <div className="space-y-6">
          {practiceByLesson.map(({ lesson, tests }) => (
            <div key={lesson.slug}>
              <h2 className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-700">
                <span
                  className="grid h-6 w-6 place-items-center rounded-md text-white"
                  style={{ background: lesson.color }}
                >
                  {lesson.icon}
                </span>
                {lesson.title[lang]}
              </h2>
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
          ))}
        </div>
      ) : (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {mixed.map((tt) => (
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
      )}
    </div>
  );
}
