"use client";

import { useRef } from "react";
import { useData } from "@/lib/data-context";
import { useLang } from "@/lib/i18n";
import { Loader } from "@/components/Loader";
import { Math } from "@/components/Math";
import { exportFormulasPdf, exportElementPng } from "@/lib/export";

export default function FormulasPage() {
  const { data, loading } = useData();
  const { lang, t } = useLang();
  const sheetRef = useRef<HTMLDivElement>(null);

  if (loading || !data) {
    return (
      <Loader text={t("loadingData")[lang]} />
    );
  }

  async function pngAll() {
    if (sheetRef.current) {
      await exportElementPng(sheetRef.current, "YOS-Formulas.png");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-800">
            {t("formulasTitle")[lang]}
          </h1>
          <p className="text-sm text-slate-500">{t("formulasSub")[lang]}</p>
        </div>
        <div className="no-print flex gap-2">
          <button
            onClick={() =>
              exportFormulasPdf(
                t("formulasTitle")[lang] + " — YÖS 2026",
                data!.lessons,
                data!.formulas,
                lang,
              )
            }
            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-all active:scale-[0.98]"
          >
            {t("exportPdf")[lang]}
          </button>
          <button
            onClick={pngAll}
            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all active:scale-[0.98]"
          >
            {t("exportPng")[lang]}
          </button>
        </div>
      </div>

      {/* Capture target: textbook-style sheet */}
      <div
        ref={sheetRef}
        style={{
          background: "#ffffff",
          color: "#111111",
          fontFamily: "Georgia, 'Times New Roman', serif",
          padding: "20px",
        }}
      >
        {data.lessons.map((lesson) => {
          const fs = data.formulas.filter((f) => f.lessonSlug === lesson.slug);
          if (fs.length === 0) return null;
          return (
            <div key={lesson.slug} style={{ marginBottom: "22px" }}>
              <h2
                style={{
                  fontSize: "18px",
                  borderBottom: "2px solid #111",
                  paddingBottom: "4px",
                  marginBottom: "10px",
                }}
              >
                {lesson.icon} {lesson.title[lang]}
              </h2>
              {fs.map((f) => (
                <div
                  key={f.id}
                  style={{
                    margin: "12px 0",
                    pageBreakInside: "avoid",
                  }}
                >
                  <div style={{ fontWeight: "bold", fontSize: "14px" }}>
                    {f.title[lang]}
                  </div>
                  <div className="katex-sheet">
                    <Math tex={f.latex} display />
                  </div>
                  <div
                    style={{
                      color: "#444",
                      fontSize: "13px",
                      fontStyle: "italic",
                    }}
                  >
                    {f.note[lang]}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
