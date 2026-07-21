"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import type { QuestionDTO, SessionSummary } from "@/lib/types";
import { QuestionCard } from "./QuestionCard";
import {
  toggleBookmark as toggleBookmarkStore,
  isBookmarked as isBookmarkedStore,
  addWrong,
  saveSession,
} from "@/lib/storage";
import { exportQuestionsPdf } from "@/lib/export";

export function TestRunner({
  title,
  questions,
  durationMinutes,
  kind,
  onExit,
}: {
  title: string;
  questions: QuestionDTO[];
  durationMinutes: number;
  kind: SessionSummary["kind"];
  onExit: () => void;
}) {
  const { lang, t } = useLang();
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number | null>>({});
  const [timeLeft, setTimeLeft] = useState(durationMinutes * 60);
  const [bookmarks, setBookmarks] = useState<Set<number>>(new Set());
  const [session, setSession] = useState<SessionSummary | null>(null);
  const startRef = useRef<number>(0);

  useEffect(() => {
    const bms = new Set<number>();
    questions.forEach((q) => {
      if (isBookmarkedStore(q.id)) bms.add(q.id);
    });
    setBookmarks(bms);
  }, [questions]);

  const total = questions.length;

  useEffect(() => {
    if (!started || finished) return;
    const id = setInterval(() => {
      setTimeLeft((s) => {
        if (s <= 1) {
          clearInterval(id);
          finish();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, finished]);

  function select(i: number) {
    const q = questions[current];
    setAnswers((a) => ({ ...a, [q.id]: i }));
  }

  function toggleBookmark(qid: number) {
    const now = toggleBookmarkStore(qid);
    setBookmarks((prev) => {
      const n = new Set(prev);
      if (now) n.add(qid);
      else n.delete(qid);
      return n;
    });
  }

  function finish() {
    const startedAt = startRef.current || Date.now();
    const finishedAt = Date.now();
    const recs = questions.map((q) => {
      const sel = answers[q.id] ?? null;
      return {
        questionId: q.id,
        selected: sel,
        correct: q.correctIndex,
        isCorrect: sel === q.correctIndex,
      };
    });
    const correct = recs.filter((r) => r.isCorrect).length;
    const durationSeconds = Math.round((finishedAt - startedAt) / 1000);
    const breakdown: Record<string, { total: number; correct: number }> = {};
    questions.forEach((q) => {
      const b = (breakdown[q.lessonSlug] ??= { total: 0, correct: 0 });
      b.total++;
      if (answers[q.id] === q.correctIndex) b.correct++;
    });
    const sess: SessionSummary = {
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : String(Date.now()),
      kind,
      title,
      total,
      correct,
      durationSeconds,
      startedAt,
      finishedAt,
      answers: recs,
      lessonBreakdown: breakdown,
    };
    saveSession(sess);
    recs.forEach((r) => {
      if (!r.isCorrect) addWrong(r.questionId);
    });
    setSession(sess);
    setFinished(true);
  }

  function begin() {
    startRef.current = Date.now();
    setStarted(true);
  }

  const fmtTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const answeredCount = useMemo(
    () => Object.values(answers).filter((v) => v !== null && v !== undefined).length,
    [answers],
  );

  if (total === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
        {t("noQuestions")[lang]}
      </div>
    );
  }

  if (!started) {
    return (
      <div className="no-print mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
        <h2 className="text-xl font-bold text-slate-800">{title}</h2>
        <div className="my-4 flex justify-center gap-6 text-sm text-slate-600">
          <div>
            <div className="text-2xl font-bold text-blue-600">{total}</div>
            {t("questionsCount")[lang]}
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-600">
              {durationMinutes}
            </div>
            {t("min")[lang]}
          </div>
        </div>
        <button
          onClick={begin}
          className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
        >
          {t("startExam")[lang]}
        </button>
        <button
          onClick={onExit}
          className="mt-2 w-full rounded-xl py-2 text-sm text-slate-500 hover:text-slate-700"
        >
          {t("backToHome")[lang]}
        </button>
      </div>
    );
  }

  if (finished && session) {
    const acc = Math.round((session.correct / session.total) * 100);
    return (
      <div className="no-print mx-auto max-w-2xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <div className="text-sm font-medium text-slate-500">
            {session.title}
          </div>
          <div className="my-2 text-4xl font-extrabold text-blue-700">
            {session.correct}/{session.total}
          </div>
          <div className="text-slate-600">
            {t("accuracy")[lang]}: <b>%{acc}</b> · {t("time")[lang]}:{" "}
            {fmtTime(session.durationSeconds)}
          </div>
          {acc === 100 ? (
            <div className="mt-3 rounded-lg bg-emerald-50 p-2 text-emerald-700">
              {t("fullMark")[lang]}
            </div>
          ) : acc >= 70 ? (
            <div className="mt-3 rounded-lg bg-blue-50 p-2 text-blue-700">
              {t("goodJob")[lang]}
            </div>
          ) : (
            <div className="mt-3 rounded-lg bg-rose-50 p-2 text-rose-700">
              {t("needWork")[lang]}
            </div>
          )}

          {session.lessonBreakdown && (
            <div className="mt-4 grid grid-cols-2 gap-2 text-left text-sm">
              {Object.entries(session.lessonBreakdown).map(([slug, b]) => (
                <div
                  key={slug}
                  className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2"
                >
                  <span className="text-slate-600">{slug}</span>
                  <span className="font-semibold text-slate-800">
                    {b.correct}/{b.total}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button
              onClick={() => exportQuestionsPdf(title, questions, lang)}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all active:scale-[0.98]"
            >
              {t("exportQuestions")[lang]}
            </button>
            <button
              onClick={onExit}
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-all active:scale-[0.98]"
            >
              {t("backToHome")[lang]}
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <h3 className="px-1 text-lg font-bold text-slate-700">
            {t("review")[lang]}
          </h3>
          {questions.map((q, i) => (
            <QuestionCard
              key={q.id}
              q={q}
              index={i + 1}
              selected={session.answers[i]?.selected ?? null}
              onSelect={() => {}}
              showSolution
              bookmarked={bookmarks.has(q.id)}
              onToggleBookmark={() => toggleBookmark(q.id)}
            />
          ))}
        </div>
      </div>
    );
  }

  const q = questions[current];
  const progress = ((current + 1) / total) * 100;

  return (
    <div className="no-print mx-auto max-w-2xl">
      {/* status bar */}
      <div className="sticky top-16 z-20 mb-3 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2 shadow-sm">
        <div className="text-sm font-semibold text-slate-700">
          {t("question")[lang]} {current + 1}
          {t("of")[lang]}
          {total}
        </div>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full bg-blue-600 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div
          className={`rounded-lg px-2 py-1 text-sm font-bold ${
            timeLeft < 60 ? "bg-rose-100 text-rose-700" : "bg-slate-100 text-slate-700"
          }`}
        >
          {fmtTime(timeLeft)}
        </div>
        <button
          onClick={finish}
          className="rounded-lg bg-blue-600 px-3 py-1 text-sm font-semibold text-white hover:bg-blue-700 transition-all active:scale-[0.98]"
        >
          {t("submit")[lang]}
        </button>
      </div>

      <QuestionCard
        q={q}
        index={current + 1}
        selected={answers[q.id] ?? null}
        onSelect={select}
        showSolution={false}
        bookmarked={bookmarks.has(q.id)}
        onToggleBookmark={() => toggleBookmark(q.id)}
      />

      <div className="mt-4 flex items-center justify-between">
        <button
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
          className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 disabled:opacity-40 hover:bg-slate-50 transition-all active:scale-[0.98]"
        >
          {t("prev")[lang]}
        </button>
        <span className="text-xs text-slate-400">
          {answeredCount}/{total} {t("solved")[lang]}
        </span>
        <button
          onClick={() => setCurrent((c) => Math.min(total - 1, c + 1))}
          disabled={current === total - 1}
          className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 disabled:opacity-40 hover:bg-slate-50 transition-all active:scale-[0.98]"
        >
          {t("next")[lang]}
        </button>
      </div>
    </div>
  );
}
