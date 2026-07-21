"use client";

import { useEffect, useState } from "react";
import { useData } from "@/lib/data-context";
import { useLang } from "@/lib/i18n";
import { Loader } from "@/components/Loader";
import { ReviewList } from "@/components/ReviewList";
import { getProgress, removeWrong, clearWrong } from "@/lib/storage";
import type { QuestionDTO } from "@/lib/types";

export default function WrongPage() {
  const { data, loading } = useData();
  const { t, lang } = useLang();
  const [questions, setQuestions] = useState<QuestionDTO[]>([]);

  useEffect(() => {
    if (!data) return;
    const ids = getProgress().wrong;
    setQuestions(ids.map((id) => data.questionMap[id]).filter(Boolean));
  }, [data]);

  if (loading || !data) {
    return (
      <Loader text={t("loadingData")[lang]} />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800">
            {t("wrongTitle")[lang]}
          </h1>
          <p className="text-sm text-slate-500">{questions.length}</p>
        </div>
        {questions.length > 0 && (
          <button
            onClick={() => {
              clearWrong();
              setQuestions([]);
            }}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 transition-all active:scale-[0.98]"
          >
            {t("clearAll")[lang]}
          </button>
        )}
      </div>

      <ReviewList
        questions={questions}
        emptyLabel={t("wrongEmpty")[lang]}
        onRemove={(id) => {
          removeWrong(id);
          setQuestions((qs) => qs.filter((q) => q.id !== id));
        }}
      />
    </div>
  );
}
