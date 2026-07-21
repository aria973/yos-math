import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import { DataProvider } from "@/lib/data-context";
import { Nav } from "@/components/Nav";

const inter = Inter({ subsets: ["latin", "latin-ext"], display: "swap" });

export const metadata: Metadata = {
  title: "YÖS 2026 Math — Full Preparation",
  description:
    "Complete YÖS 2026 math preparation: lessons, hundreds of questions, 40 full mock exams, formulas, exam simulation (TR/EN).",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body className={`${inter.className} bg-slate-50 text-slate-900 antialiased`}>
        <LangProvider>
          <DataProvider>
            <Nav />
            <main className="mx-auto max-w-5xl px-4 pb-32 pt-6 lg:pl-64 lg:pr-4 lg:pb-10">
              {children}
            </main>
          </DataProvider>
        </LangProvider>
      </body>
    </html>
  );
}
