import {
  pgTable,
  serial,
  text,
  integer,
  jsonb,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

// The four YÖS 2026 math lessons requested by the user.
export const lessons = pgTable("lessons", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  titleTr: text("title_tr").notNull(),
  titleEn: text("title_en").notNull(),
  subtitleTr: text("subtitle_tr").notNull(),
  subtitleEn: text("subtitle_en").notNull(),
  descriptionTr: text("description_tr").notNull(),
  descriptionEn: text("description_en").notNull(),
  color: text("color").notNull(),
  icon: text("icon").notNull(),
  orderIndex: integer("order_index").notNull(),
});

// A single multiple-choice question (YÖS style: 5 options A-E? YÖS uses 5 options).
// We store both Turkish and English text.
export const questions = pgTable("questions", {
  id: serial("id").primaryKey(),
  lessonSlug: text("lesson_slug").notNull(),
  topic: text("topic").notNull(),
  difficulty: integer("difficulty").notNull(), // 1 (easy) .. 5 (very hard)
  questionTr: text("question_tr").notNull(),
  questionEn: text("question_en").notNull(),
  optionsTr: jsonb("options_tr").$type<string[]>().notNull(),
  optionsEn: jsonb("options_en").$type<string[]>().notNull(),
  correctIndex: integer("correct_index").notNull(),
  explanationTr: text("explanation_tr").notNull(),
  explanationEn: text("explanation_en").notNull(),
  tags: jsonb("tags").$type<string[]>().notNull().default([]),
});

// Practice / topic / mixed tests.
export const tests = pgTable("tests", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  titleTr: text("title_tr").notNull(),
  titleEn: text("title_en").notNull(),
  type: text("type").notNull(), // "practice" | "mixed"
  lessonSlug: text("lesson_slug"), // null for mixed
  questionIds: integer("question_ids").array().notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
  orderIndex: integer("order_index").notNull(),
});

// Full YÖS simulation sheets (40 of them).
export const examSheets = pgTable("exam_sheets", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  titleTr: text("title_tr").notNull(),
  titleEn: text("title_en").notNull(),
  questionIds: integer("question_ids").array().notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
  distribution: jsonb("distribution").$type<Record<string, number>>().notNull(),
  orderIndex: integer("order_index").notNull(),
});

// Formula reference per lesson.
export const formulas = pgTable("formulas", {
  id: serial("id").primaryKey(),
  lessonSlug: text("lesson_slug").notNull(),
  titleTr: text("title_tr").notNull(),
  titleEn: text("title_en").notNull(),
  latex: text("latex").notNull(),
  noteTr: text("note_tr").notNull(),
  noteEn: text("note_en").notNull(),
  orderIndex: integer("order_index").notNull(),
});

export const seedMeta = pgTable("seed_meta", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
});

export type Lesson = typeof lessons.$inferSelect;
export type Question = typeof questions.$inferSelect;
export type TestRow = typeof tests.$inferSelect;
export type ExamSheet = typeof examSheets.$inferSelect;
export type Formula = typeof formulas.$inferSelect;
