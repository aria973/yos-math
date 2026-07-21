"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { getSessions, deleteSession } from "@/lib/storage";
import type { SessionSummary } from "@/lib/types";

function fmtDate(ts: number, lang: string) {
  return new Date(ts).toLocaleString(lang === "tr" ? "tr-TR" : "en-US", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function fmtDur(s: number) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

export default function SessionsPage() {
  const { t, lang } = useLang();
  const [sessions, setSessions] = useState<SessionSummary[]>([]);

  useEffect(() => {
    setSessions(getSessions());
  }, []);

  function remove(id: string) {
    deleteSession(id);
    setSessions((s) => s.filter((x) => x.id !== id));
  }

  if (sessions.length === 0) {
    return (
      <div className="space-y-4">
        <h1 className="text-xl font-bold text-slate-800">
          {t("sessionsTitle")[lang]}
        </h1>
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
          {t("sessionsEmpty")[lang]}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-slate-800">
        {t("sessionsTitle")[lang]}
      </h1>
      <div className="space-y-2">
        {sessions.map((s) => {
          const acc = Math.round((s.correct / s.total) * 100);
          return (
            <div
              key={s.id}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
            >
              <div className="min-w-0 flex-1">
                <div className="truncate font-semibold text-slate-800">
                  {s.title}
                </div>
                <div className="text-xs text-slate-400">
                  {fmtDate(s.finishedAt, lang)} · {s.kind}
                </div>
              </div>
              <div className="text-center">
                <div className="text-lg font-extrabold text-blue-700">
                  {s.correct}/{s.total}
                </div>
                <div className="text-[10px] text-slate-400">
                  %{acc}
                </div>
              </div>
              <div className="text-right text-xs text-slate-500">
                <div>{fmtDur(s.durationSeconds)}</div>
              </div>
              <Link
                href={`/sessions/${s.id}`}
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700 transition-all active:scale-[0.98]"
              >
                {t("review")[lang]}
              </Link>
              <button
                onClick={() => remove(s.id)}
                className="rounded-lg border border-slate-300 px-2 py-1.5 text-sm text-slate-500 hover:text-rose-600"
                aria-label={t("delete")[lang]}
              >
                🗑
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
