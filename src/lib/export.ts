"use client";

import { toPng } from "html-to-image";
import katex from "katex";
import type { QuestionDTO, FormulaDTO, LessonDTO, Lang } from "./types";

const KATEX_CSS =
  "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css";

function renderTex(tex: string, display = false): string {
  try {
    return katex.renderToString(tex, {
      displayMode: display,
      throwOnError: false,
      output: "html",
    });
  } catch {
    return tex;
  }
}

// Replace \( ... \) and \[ ... \] with rendered KaTeX html.
function richHtml(text: string): string {
  const re = /\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)/g;
  let out = "";
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    out += escapeHtml(text.slice(last, m.index));
    if (m[1] !== undefined) out += renderTex(m[1], true);
    else out += renderTex(m[2], false);
    last = re.lastIndex;
  }
  out += escapeHtml(text.slice(last));
  return out;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "<br/>");
}

function optsHtml(opts: string[], correct: number): string {
  const letters = ["A", "B", "C", "D", "E"];
  return (
    "<div class='opts'>" +
    opts
      .map(
        (o, i) =>
          `<div class="opt ${i === correct ? "cor" : ""}"><span class="lbl">${letters[i]})</span> <span class="val">${richHtml(o)}</span></div>`,
      )
      .join("") +
    "</div>"
  );
}

function printDocument(title: string, body: string, isExam: boolean = false) {
  const w = window.open("", "_blank", "width=950,height=800");
  if (!w) {
    alert("Lütfen pop-up engelini kaldırın / Please allow pop-ups");
    return;
  }
  const examStyles = isExam
    ? `
  @page { size: A4; margin: 15mm 12mm; }
  body { font-family: 'Times New Roman', Times, serif; font-size: 14px; }
  .exam-header { border: 2px solid #000; padding: 12px; margin-bottom: 25px; display: flex; justify-content: space-between; align-items: stretch; gap: 15px; }
  .exam-title-box { flex: 1; text-align: center; display: flex; flex-direction: column; justify-content: center; border: 1px solid #000; padding: 10px; }
  .exam-title-box h1 { font-size: 20px; margin: 0; padding: 0; text-transform: uppercase; border: none; }
  .exam-info { width: 45%; border: 1px solid #000; padding: 8px; font-size: 13px; line-height: 2; }
  .col-container { column-count: 2; column-gap: 15mm; column-rule: 1px solid #888; }
  .q { break-inside: avoid; margin-bottom: 25px; }
  .q .num { font-weight: bold; float: left; margin-right: 6px; }
  .opts { margin-top: 10px; display: flex; flex-direction: column; gap: 6px; }
  .opt { display: flex; align-items: baseline; gap: 5px; }
  .opt .lbl { font-weight: bold; width: 22px; flex-shrink: 0; }
  .key { margin-top: 40px; page-break-before: always; }
  .key table { border-collapse: collapse; width: 100%; max-width: 400px; margin: 0 auto; }
  .key td, .key th { border: 1px solid #000; padding: 6px; text-align: center; }
  .watermark { position: fixed; bottom: 10px; left: 0; right: 0; text-align: center; font-size: 11px; color: #666; font-style: italic; }
  `
    : `
  @page { margin: 16mm; }
  body { font-family: Georgia, 'Times New Roman', serif; color:#111; line-height:1.5; }
  h1 { font-size: 22px; border-bottom:2px solid #111; padding-bottom:6px; }
  h2 { font-size: 17px; margin-top: 26px; }
  .formula { margin: 12px 0; page-break-inside: avoid; }
  .note { color:#444; font-size:13px; font-style:italic; }
  `;

  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title>
<link rel="stylesheet" href="${KATEX_CSS}">
<style>${examStyles}</style></head><body>
${body}
  <div class="watermark">made with ❤️ by Aria</div>
<script>window.onload=function(){setTimeout(function(){window.print();},500);};</script>
</body></html>`;
  w.document.open();
  w.document.write(html);
  w.document.close();
}

export function exportQuestionsPdf(
  title: string,
  questions: QuestionDTO[],
  lang: Lang,
) {
  const lblName = lang === "tr" ? "Adı / Name" : "Name / Adı";
  const lblSurname = lang === "tr" ? "Soyadı / Surname" : "Surname / Soyadı";
  const lblId = lang === "tr" ? "Aday No / Candidate No" : "Candidate No / Aday No";
  const lblSign = lang === "tr" ? "İmza / Signature" : "Signature / İmza";
  
  let body = `
  <div class="exam-header">
    <div class="exam-title-box">
      <h1>${title}</h1>
      <div style="margin-top:10px; font-size:14px;">YÖS TEMEL MATEMATİK TESTİ / BASIC MATH TEST</div>
    </div>
    <div class="exam-info">
      <div><b>${lblName}:</b> .................................................</div>
      <div><b>${lblSurname}:</b> .................................................</div>
      <div><b>${lblId}:</b> .................................................</div>
      <div><b>${lblSign}:</b> .................................................</div>
    </div>
  </div>
  <div class="col-container">
  `;

  questions.forEach((q, i) => {
    body += `<div class="q"><div class="num">${i + 1}.</div><div class="q-text">${richHtml(q.question[lang])}</div>${optsHtml(
      q.options[lang],
      q.correctIndex,
    )}</div>`;
  });
  
  body += `</div>`; // end col-container

  // answer key
  const keyLabel = lang === "tr" ? "Cevap Anahtarı" : "Answer Key";
  body += `<div class="key"><h2>${title} — ${keyLabel}</h2><table><tr><th>#</th><th>A</th></tr>`;
  const letters = ["A", "B", "C", "D", "E"];
  questions.forEach((q, i) => {
    body += `<tr><td>${i + 1}</td><td>${letters[q.correctIndex]}</td></tr>`;
  });
  body += `</table></div>`;
  
  printDocument(title, body, true);
}

export function exportFormulasPdf(
  title: string,
  lessons: LessonDTO[],
  formulas: FormulaDTO[],
  lang: Lang,
) {
  let body = `<h1>${title}</h1>`;
  for (const lesson of lessons) {
    body += `<h2>${lesson.title[lang]}</h2>`;
    const fs = formulas.filter((f) => f.lessonSlug === lesson.slug);
    for (const f of fs) {
      body += `<div class="formula"><div>${renderTex(f.latex, true)}</div><div class="note">${escapeHtml(
        f.note[lang],
      )}</div></div>`;
    }
  }
  printDocument(title, body);
}

export async function exportElementPng(el: HTMLElement, filename: string) {
  const dataUrl = await toPng(el, {
    pixelRatio: 2,
    cacheBust: true,
    backgroundColor: "#ffffff",
  });
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = filename;
  a.click();
}
