"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useData } from "@/lib/data-context";
import { useLang } from "@/lib/i18n";
import { Loader } from "@/components/Loader";
import { TestRunner } from "@/components/TestRunner";
import type { QuestionDTO } from "@/lib/types";

export default function ExamPage() {
  const { data, loading } = useData();
  const { t, lang } = useLang();
  const [mode, setMode] = useState<"list" | "custom">("list");
  const [customQuestions, setCustomQuestions] = useState<QuestionDTO[] | null>(
    null,
  );
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [count, setCount] = useState(40);
  const [duration, setDuration] = useState(100);

  const shuffled = useMemo(() => {
    if (!data) return [];
    return [...data.questions].sort(() => Math.random() - 0.5);
  }, [data]);

  if (loading || !data) {
    return (
      <Loader text={t("loadingData")[lang]} />
    );
  }

  function startCustom() {
    const chosen = data!.lessons.filter((l) => selected[l.slug]);
    const pool = shuffled.filter(
      (q) => chosen.length === 0 || chosen.some((l) => l.slug === q.lessonSlug),
    );
    setCustomQuestions(pool.slice(0, Math.max(5, Math.min(count, pool.length))));
    setMode("custom");
  }

  if (mode === "custom" && customQuestions) {
    return (
      <TestRunner
        title={
          data!.lessons
            .filter((l) => selected[l.slug])
            .map((l) => l.title[lang])
            .join(" + ") || t("customExam")[lang]
        }
        questions={customQuestions}
        durationMinutes={duration}
        kind="custom"
        onExit={() => {
          setCustomQuestions(null);
          setMode("list");
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-800">{t("examTitle")[lang]}</h1>
        <p className="text-sm text-slate-500">{t("examSub")[lang]}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          onClick={() => setMode("list")}
          className={`rounded-2xl border p-4 text-left transition ${
            mode === "list"
              ? "border-blue-500 bg-blue-50"
              : "border-slate-200 bg-white"
          }`}
        >
          <div className="font-bold text-slate-800">{t("fullExam")[lang]}</div>
          <div className="text-xs text-slate-500">{t("fullExamDesc")[lang]}</div>
        </button>
        <button
          onClick={() => setMode("custom")}
          className={`rounded-2xl border p-4 text-left transition ${
            mode === "custom"
              ? "border-blue-500 bg-blue-50"
              : "border-slate-200 bg-white"
          }`}
        >
          <div className="font-bold text-slate-800">{t("customExam")[lang]}</div>
          <div className="text-xs text-slate-500">
            {t("chooseLessons")[lang]}
          </div>
        </button>
      </div>

      {mode === "list" ? (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {data.exams.map((e) => (
            <Link
              key={e.code}
              href={`/exam/${e.code}`}
              className="rounded-xl border border-slate-200 bg-white p-3 text-sm shadow-sm transition hover:border-blue-300 hover:shadow active:scale-[0.98]"
            >
              <div className="font-bold text-blue-700">{e.code}</div>
              <div className="mt-1 text-xs text-slate-500">
                {e.questionIds.length} {t("questionsCount")[lang]} ·{" "}
                {e.durationMinutes} {t("min")[lang]}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
          <div>
            <div className="mb-2 text-sm font-semibold text-slate-700">
              {t("chooseLessons")[lang]}
            </div>
            <div className="flex flex-wrap gap-2">
              {data.lessons.map((l) => (
                <button
                  key={l.slug}
                  onClick={() =>
                    setSelected((s) => ({ ...s, [l.slug]: !s[l.slug] }))
                  }
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                    selected[l.slug]
                      ? "text-white"
                      : "border border-slate-300 text-slate-600"
                  }`}
                  style={
                    selected[l.slug] ? { background: l.color } : undefined
                  }
                >
                  {l.title[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <label className="text-sm text-slate-700">
              {t("numQuestions")[lang]}
              <input
                type="number"
                min={5}
                max={80}
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </label>
            <label className="text-sm text-slate-700">
              {t("duration")[lang]} ({t("min")[lang]})
              <input
                type="number"
                min={5}
                max={180}
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </label>
          </div>

          <button
            onClick={startCustom}
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 transition-all active:scale-[0.98]"
          >
            {t("startExam")[lang]}
          </button>
        </div>
      )}
    </div>
  );
}
