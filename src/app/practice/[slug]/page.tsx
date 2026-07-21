"use client";

import { useParams, useRouter } from "next/navigation";
import { useData } from "@/lib/data-context";
import { useLang } from "@/lib/i18n";
import { Loader } from "@/components/Loader";
import { TestRunner } from "@/components/TestRunner";
import Link from "next/link";

export default function PracticeRunPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const { data, loading } = useData();
  const { t, lang } = useLang();

  if (loading || !data) {
    return (
      <Loader text={t("loadingData")[lang]} />
    );
  }

  const test = data.tests.find((x) => x.slug === slug);
  if (!test) {
    return (
      <div className="py-20 text-center text-slate-500">
        {t("noQuestions")[lang]}
        <div className="mt-4">
          <Link href="/practice" className="text-blue-600">
            {t("backToHome")[lang]}
          </Link>
        </div>
      </div>
    );
  }

  const questions = test.questionIds
    .map((id) => data.questionMap[id])
    .filter(Boolean);

  return (
    <TestRunner
      title={test.title[lang]}
      questions={questions}
      durationMinutes={test.durationMinutes}
      kind={test.type === "mixed" ? "test" : "practice"}
      onExit={() => router.push("/practice")}
    />
  );
}
