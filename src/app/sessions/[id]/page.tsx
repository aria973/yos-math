"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useData } from "@/lib/data-context";
import { useLang } from "@/lib/i18n";
import { Loader } from "@/components/Loader";
import { QuestionCard } from "@/components/QuestionCard";
import { getSessions } from "@/lib/storage";
import type { QuestionDTO, SessionSummary } from "@/lib/types";

export default function SessionReviewPage() {
  const { id } = useParams<{ id: string }>();
  const { data, loading } = useData();
  const { t, lang } = useLang();
  const [session, setSession] = useState<SessionSummary | null>(null);

  useEffect(() => {
    setSession(getSessions().find((s) => s.id === id) ?? null);
  }, [id]);

  if (loading || !data) {
    return (
      <Loader text={t("loadingData")[lang]} />
    );
  }

  if (!session) {
    return (
      <div className="py-20 text-center text-slate-500">
        {t("noQuestions")[lang]}
        <div className="mt-4">
          <Link href="/sessions" className="text-blue-600">
            {t("backToHome")[lang]}
          </Link>
        </div>
      </div>
    );
  }

  const acc = Math.round((session.correct / session.total) * 100);
  const questions: QuestionDTO[] = session.answers
    .map((a) => data.questionMap[a.questionId])
    .filter(Boolean);

  return (
    <div className="no-print space-y-5">
      <Link href="/sessions" className="text-sm text-blue-600 hover:underline">
        ← {t("sessionsTitle")[lang]}
      </Link>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm">
        <div className="font-bold text-slate-800">{session.title}</div>
        <div className="my-1 text-3xl font-extrabold text-blue-700">
          {session.correct}/{session.total}
        </div>
        <div className="text-sm text-slate-500">
          {t("accuracy")[lang]}: <b>%{acc}</b>
        </div>
      </div>

      <div className="space-y-4">
        {session.answers.map((a, i) => {
          const q = data.questionMap[a.questionId];
          if (!q) return null;
          return (
            <QuestionCard
              key={a.questionId}
              q={q}
              index={i + 1}
              selected={a.selected}
              onSelect={() => {}}
              showSolution
              bookmarked={false}
              onToggleBookmark={() => {}}
            />
          );
        })}
      </div>
    </div>
  );
}
