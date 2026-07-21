"use client";

import { useLang } from "@/lib/i18n";

export default function ContactPage() {
  const { t, lang } = useLang();

  return (
    <div className="mx-auto max-w-lg space-y-6 pt-10">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-blue-50 text-3xl">
          ✉️
        </div>
        <h1 className="text-2xl font-bold text-slate-800">
          {t("contactTitle")[lang]}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          {t("contactDesc")[lang]}
        </p>

        <div className="mt-8 rounded-2xl bg-slate-50 p-6">
          <a
            href="mailto:aria973@yahoo.com"
            className="text-lg font-bold text-blue-600 hover:underline"
          >
            aria973@yahoo.com
          </a>
        </div>

        <div className="mt-10 text-sm font-medium italic text-slate-400">
          “{t("contactCredit")[lang]}”
        </div>
      </div>
    </div>
  );
}
