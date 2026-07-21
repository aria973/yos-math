"use client";

import { useLang } from "@/lib/i18n";
import type { QuestionDTO } from "@/lib/types";
import { RichText } from "./RichText";

const LETTERS = ["A", "B", "C", "D", "E"];

export function QuestionCard({
  q,
  index,
  selected,
  onSelect,
  showSolution,
  bookmarked,
  onToggleBookmark,
}: {
  q: QuestionDTO;
  index: number;
  selected: number | null;
  onSelect: (i: number) => void;
  showSolution: boolean;
  bookmarked: boolean;
  onToggleBookmark: () => void;
}) {
  const { lang, t } = useLang();
  const opts = q.options[lang];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-blue-600 text-sm font-bold text-white">
            {index}
          </span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">
            {t("difficulty")[lang]} {q.difficulty}/5
          </span>
        </div>
        <button
          onClick={onToggleBookmark}
          className={`rounded-full px-2 py-1 text-sm transition ${
            bookmarked ? "text-amber-500" : "text-slate-400 hover:text-amber-500"
          }`}
          aria-label={t("bookmark")[lang]}
          title={bookmarked ? t("bookmarked")[lang] : t("bookmark")[lang]}
        >
          {bookmarked ? "★" : "☆"}
        </button>
      </div>

      <div className="mb-4 text-[15px] font-medium leading-relaxed text-slate-800">
        <RichText text={q.question[lang]} />
      </div>

      <div className="grid gap-2">
        {opts.map((opt, i) => {
          const isCorrect = i === q.correctIndex;
          const isSelected = i === selected;
          let cls =
            "flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-[15px] transition ";
          if (!showSolution) {
            cls += isSelected
              ? "border-blue-500 bg-blue-50 text-blue-800"
              : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-slate-50";
          } else {
            if (isCorrect)
              cls += "border-emerald-500 bg-emerald-50 text-emerald-800";
            else if (isSelected)
              cls += "border-rose-500 bg-rose-50 text-rose-700";
            else cls += "border-slate-200 bg-white text-slate-500";
          }
          return (
            <button
              key={i}
              className={`${cls} active:scale-[0.98] transition-all`}
              onClick={() => !showSolution && onSelect(i)}
              disabled={showSolution}
            >
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-md text-xs font-bold ${
                  showSolution && isCorrect
                    ? "bg-emerald-500 text-white"
                    : showSolution && isSelected
                      ? "bg-rose-500 text-white"
                      : "bg-slate-100 text-slate-600"
                }`}
              >
                {LETTERS[i]}
              </span>
              <span className="flex-1">
                <RichText text={opt} />
              </span>
              {showSolution && isCorrect && <span>✓</span>}
            </button>
          );
        })}
      </div>

      {showSolution && (
        <div className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
          <div className="mb-1 font-semibold text-slate-800">
            {t("correctAnswer")[lang]}: {LETTERS[q.correctIndex]}
          </div>
          <RichText text={q.explanation[lang]} />
        </div>
      )}
    </div>
  );
}
