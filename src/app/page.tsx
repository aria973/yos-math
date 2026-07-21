"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { Loader } from "@/components/Loader";
import { useData } from "@/lib/data-context";

export default function HomePage() {
  const { t, lang } = useLang();
  const { data, loading } = useData();

  if (loading || !data) {
    return (
      <Loader text={t("loadingData")[lang]} />
    );
  }

  const stats = [
    { v: data.counts.questions, l: t("statsQuestions")[lang] },
    { v: data.counts.tests, l: t("statsTests")[lang] },
    { v: data.counts.exams, l: t("statsExams")[lang] },
    { v: data.counts.formulas, l: t("statsFormulas")[lang] },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-7 text-white shadow-lg">
        <div className="text-xs font-semibold uppercase tracking-wide text-blue-100">
          YÖS 2026
        </div>
        <h1 className="mt-1 text-2xl font-extrabold leading-tight sm:text-3xl">
          {t("homeHeroTitle")[lang]}
        </h1>
        <p className="mt-2 max-w-xl text-sm text-blue-50">
          {t("homeHeroSub")[lang]}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/exam"
            className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-blue-700 shadow hover:bg-blue-50 transition-all active:scale-[0.98]"
          >
            {t("startNow")[lang]}
          </Link>
          <Link
            href="/lessons"
            className="rounded-xl border border-white/40 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-all active:scale-[0.98]"
          >
            {t("browseLessons")[lang]}
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.l}
            className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm"
          >
            <div className="text-2xl font-extrabold text-blue-700">{s.v}</div>
            <div className="text-xs text-slate-500">{s.l}</div>
          </div>
        ))}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold text-slate-800">
          {t("lessonsTitle")[lang]}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {data.lessons.map((l) => {
            const count = data.questions.filter(
              (q) => q.lessonSlug === l.slug,
            ).length;
            return (
              <Link
                key={l.slug}
                href={`/lessons/${l.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-xl text-xl text-white"
                    style={{ background: l.color }}
                  >
                    {l.icon}
                  </span>
                  <div>
                    <div className="font-bold text-slate-800">
                      {l.title[lang]}
                    </div>
                    <div className="text-xs text-slate-500">
                      {count} {t("questionsCount")[lang]}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-600">{l.subtitle[lang]}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
