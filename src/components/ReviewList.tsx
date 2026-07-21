"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import type { QuestionDTO } from "@/lib/types";
import { QuestionCard } from "./QuestionCard";
import { toggleBookmark, isBookmarked } from "@/lib/storage";

export function ReviewList({
  questions,
  onRemove,
  emptyLabel,
}: {
  questions: QuestionDTO[];
  onRemove?: (id: number) => void;
  emptyLabel: string;
}) {
  const { t, lang } = useLang();
  const [bookmarks, setBookmarks] = useState<Set<number>>(new Set());
  const [removed, setRemoved] = useState<Set<number>>(new Set());

  useEffect(() => {
    const s = new Set<number>();
    questions.forEach((q) => {
      if (isBookmarked(q.id)) s.add(q.id);
    });
    setBookmarks(s);
  }, [questions]);

  if (questions.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
        {emptyLabel}
      </div>
    );
  }

  function toggle(qid: number) {
    const now = toggleBookmark(qid);
    setBookmarks((prev) => {
      const n = new Set(prev);
      if (now) n.add(qid);
      else n.delete(qid);
      return n;
    });
  }

  const visible = questions.filter((q) => !removed.has(q.id));

  return (
    <div className="no-print mx-auto max-w-2xl space-y-4">
      {visible.map((q, i) => (
        <div key={q.id} className="relative">
          <QuestionCard
            q={q}
            index={i + 1}
            selected={null}
            onSelect={() => {}}
            showSolution
            bookmarked={bookmarks.has(q.id)}
            onToggleBookmark={() => toggle(q.id)}
          />
          {onRemove && (
            <button
              onClick={() => {
                onRemove(q.id);
                setRemoved((p) => new Set(p).add(q.id));
              }}
              className="absolute right-3 top-3 z-10 rounded-full bg-white/80 px-2 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50 transition-all active:scale-[0.98]"
            >
              {t("delete")[lang]}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
