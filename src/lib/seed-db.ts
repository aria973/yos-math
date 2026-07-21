import { db } from "@/db";
import { lessons, questions, tests, examSheets, formulas, seedMeta } from "@/db/schema";
import { LESSON_GENERATORS, LESSON_SLUGS } from "./generators";
import { mulberry32, shuffle, randInt } from "./prng";
import { LESSON_META, FORMULA_META } from "./content";
import { eq } from "drizzle-orm";
import type { RawQuestion } from "./types";

const PER_GEN = 30; // 30*10 generators/lesson = 300 questions/lesson, 1200 total

function buildQuestionSeeds(): { lessonSlug: string; raw: RawQuestion }[] {
  const out: { lessonSlug: string; raw: RawQuestion }[] = [];
  for (const slug of LESSON_SLUGS) {
    const gens = LESSON_GENERATORS[slug];
    for (let g = 0; g < gens.length; g++) {
      for (let k = 0; k < PER_GEN; k++) {
        const raw = gens[g](g * 1000 + k);
        out.push({ lessonSlug: slug, raw });
      }
    }
  }
  return out;
}

function sample(pool: number[], count: number, rng: () => number): number[] {
  return shuffle(pool, rng).slice(0, Math.min(count, pool.length));
}

export async function runSeed() {
  // Lessons
  await db.delete(lessons);
  await db.insert(lessons).values(
    LESSON_META.map((l, idx) => ({
      slug: l.slug,
      titleTr: l.title.tr,
      titleEn: l.title.en,
      subtitleTr: l.subtitle.tr,
      subtitleEn: l.subtitle.en,
      descriptionTr: l.description.tr,
      descriptionEn: l.description.en,
      color: l.color,
      icon: l.icon,
      orderIndex: idx,
    })),
  );

  // Questions
  const seeds = buildQuestionSeeds();
  await db.delete(questions);
  const inserted = await db
    .insert(questions)
    .values(
      seeds.map(({ lessonSlug, raw }) => ({
        lessonSlug,
        topic: raw.topic,
        difficulty: raw.difficulty,
        questionTr: raw.q.tr,
        questionEn: raw.q.en,
        optionsTr: raw.options.tr,
        optionsEn: raw.options.en,
        correctIndex: raw.correct,
        explanationTr: raw.explanation.tr,
        explanationEn: raw.explanation.en,
        tags: raw.tags ?? [],
      })),
    )
    .returning({ id: questions.id });

  const idsByLesson: Record<string, number[]> = {};
  for (const slug of LESSON_SLUGS) idsByLesson[slug] = [];
  seeds.forEach((s, idx) => {
    idsByLesson[s.lessonSlug].push(inserted[idx].id);
  });
  const allIds = inserted.map((r) => r.id);

  // Practice tests per lesson (8 each)
  const testRows: (typeof tests.$inferInsert)[] = [];
  let to = 0;
  for (const slug of LESSON_SLUGS) {
    for (let n = 0; n < 8; n++) {
      const rng = mulberry32(70000 + to);
      const qids = sample(idsByLesson[slug], 15, rng);
      testRows.push({
        slug: `pr-${slug}-${n + 1}`,
        titleTr: `${LESSON_META.find((l) => l.slug === slug)!.title.tr} - Test ${n + 1}`,
        titleEn: `${LESSON_META.find((l) => l.slug === slug)!.title.en} - Test ${n + 1}`,
        type: "practice",
        lessonSlug: slug,
        questionIds: qids,
        durationMinutes: 20,
        orderIndex: to,
      });
      to++;
    }
  }

  // Mixed tests (30)
  for (let n = 0; n < 30; n++) {
    const rng = mulberry32(80000 + n);
    const qids = sample(allIds, 25, rng);
    testRows.push({
      slug: `mix-${n + 1}`,
      titleTr: `Karışık Deneme ${n + 1}`,
      titleEn: `Mixed Test ${n + 1}`,
      type: "mixed",
      lessonSlug: null,
      questionIds: qids,
      durationMinutes: 35,
      orderIndex: to,
    });
    to++;
  }
  await db.delete(tests);
  await db.insert(tests).values(testRows);

  // 40 full exam sheets
  const examRows: (typeof examSheets.$inferInsert)[] = [];
  for (let n = 0; n < 40; n++) {
    const rng = mulberry32(90000 + n);
    // distribution varies but sums to 40
    let dist: Record<string, number> = {};
    const total = 40;
    let remaining = total;
    for (let li = 0; li < LESSON_SLUGS.length; li++) {
      const slug = LESSON_SLUGS[li];
      const left = LESSON_SLUGS.length - 1 - li; // lessons after this one
      if (left === 0) {
        dist[slug] = remaining; // last lesson takes the rest (stays in [6,14])
      } else {
        const minV = Math.max(6, remaining - 14 * left);
        const maxV = Math.min(14, remaining - 6 * left);
        const v = randInt(rng, minV, maxV);
        dist[slug] = v;
        remaining -= v;
      }
    }
    const qids: number[] = [];
    for (const slug of LESSON_SLUGS) {
      qids.push(...sample(idsByLesson[slug], dist[slug], rng));
    }
    examRows.push({
      code: `YÖS-2026-${String(n + 1).padStart(2, "0")}`,
      titleTr: `YÖS 2026 Tam Deneme ${n + 1}`,
      titleEn: `YÖS 2026 Full Mock ${n + 1}`,
      questionIds: qids,
      durationMinutes: 100,
      distribution: dist,
      orderIndex: n,
    });
  }
  await db.delete(examSheets);
  await db.insert(examSheets).values(examRows);

  // Formulas
  await db.delete(formulas);
  await db.insert(formulas).values(
    FORMULA_META.map((f, idx) => ({
      lessonSlug: f.lessonSlug,
      titleTr: f.title.tr,
      titleEn: f.title.en,
      latex: f.latex,
      noteTr: f.note.tr,
      noteEn: f.note.en,
      orderIndex: idx,
    })),
  );

  await db.insert(seedMeta).values({ key: "seeded_v2", value: "1" }).onConflictDoNothing();
}

export async function ensureSeeded() {
  const meta = await db
    .select()
    .from(seedMeta)
    .where(eq(seedMeta.key, "seeded_v2"))
    .limit(1);
  if (meta.length > 0) return;
  await runSeed();
}
