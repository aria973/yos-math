"use client";

import { useParams, useRouter } from "next/navigation";
import { useData } from "@/lib/data-context";
import { useLang } from "@/lib/i18n";
import { Loader } from "@/components/Loader";
import { TestRunner } from "@/components/TestRunner";
import Link from "next/link";

export default function ExamRunPage() {
  const { code } = useParams<{ code: string }>();
  const router = useRouter();
  const { data, loading } = useData();
  const { t, lang } = useLang();

  if (loading || !data) {
    return (
      <Loader text={t("loadingData")[lang]} />
    );
  }

  const exam = data.exams.find((e) => e.code === code);
  if (!exam) {
    return (
      <div className="py-20 text-center text-slate-500">
        {t("noQuestions")[lang]}
        <div className="mt-4">
          <Link href="/exam" className="text-blue-600">
            {t("backToHome")[lang]}
          </Link>
        </div>
      </div>
    );
  }

  const questions = exam.questionIds
    .map((id) => data.questionMap[id])
    .filter(Boolean);

  return (
    <TestRunner
      title={exam.title[lang]}
      questions={questions}
      durationMinutes={exam.durationMinutes}
      kind="exam"
      onExit={() => router.push("/exam")}
    />
  );
}
