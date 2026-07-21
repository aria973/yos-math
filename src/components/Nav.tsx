"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/lib/i18n";

const items = [
  { href: "/", key: "navHome", icon: "🏠" },
  { href: "/lessons", key: "navLessons", icon: "📚" },
  { href: "/practice", key: "navPractice", icon: "📝" },
  { href: "/exam", key: "navExam", icon: "⏱️" },
  { href: "/formulas", key: "navFormulas", icon: "∑" },
  { href: "/bookmarks", key: "navBookmarks", icon: "⭐" },
  { href: "/wrong", key: "navWrong", icon: "❌" },
  { href: "/sessions", key: "navSessions", icon: "📊" },
  { href: "/contact", key: "navContact", icon: "✉️" },
];

export function Nav() {
  const { lang, setLang, t } = useLang();
  const pathname = usePathname();

  return (
    <>
      {/* Top bar (desktop + mobile) */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 text-white">
              Y
            </span>
            <span className="text-blue-700">{t("appName")[lang]}</span>
          </Link>
          <button
            onClick={() => setLang(lang === "tr" ? "en" : "tr")}
            className="rounded-full border border-slate-300 px-3 py-1 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-[0.98]"
            aria-label="Toggle language"
          >
            {t("langToggle")[lang]}
          </button>
        </div>
      </header>

      {/* Desktop side nav (large screens / desktops) */}
      <nav className="desktop-nav fixed left-0 top-0 z-30 hidden h-full w-60 flex-col border-r border-slate-200 bg-white px-3 py-20 lg:flex">
        {items.map((it) => {
          const active =
            it.href === "/"
              ? pathname === "/"
              : pathname.startsWith(it.href);
          return (
            <Link
              key={it.href}
              href={it.href}
              className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                active
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <span className="text-lg">{it.icon}</span>
              <TranslatedLabel k={it.key} />
            </Link>
          );
        })}
      </nav>

      {/* Bottom nav (mobile + tablet, app-like) */}
      <nav className="no-print fixed bottom-0 left-0 z-40 flex w-full overflow-x-auto border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden scrollbar-hide">
        {items.map((it) => {
          const active =
            it.href === "/" ? pathname === "/" : pathname.startsWith(it.href);
          return (
            <Link
              key={it.href}
              href={it.href}
              className={`flex min-w-[72px] flex-col items-center justify-center gap-0.5 py-2 text-[10px] sm:min-w-[80px] ${
                active ? "text-blue-700" : "text-slate-500"
              }`}
            >
              <span className="text-lg">{it.icon}</span>
              <TranslatedLabel k={it.key} short />
            </Link>
          );
        })}
      </nav>
    </>
  );
}

function TranslatedLabel({ k, short }: { k: string; short?: boolean }) {
  const { lang, t } = useLang();
  const label = t(k)[lang];
  if (short && label.length > 9) return <>{label.slice(0, 8)}…</>;
  return <>{label}</>;
}
