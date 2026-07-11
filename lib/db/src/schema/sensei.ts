import { pgTable, serial, text, integer, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const learningPathsTable = pgTable("learning_paths", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  progressPercent: real("progress_percent").notNull().default(0),
  status: text("status").notNull().default("not_started"), // not_started | in_progress | completed
  modulesCompleted: integer("modules_completed").notNull().default(0),
  totalModules: integer("total_modules").notNull(),
});

export const flashcardsTable = pgTable("flashcards", {
  id: serial("id").primaryKey(),
  front: text("front").notNull(),
  back: text("back").notNull(),
  pathTitle: text("path_title").notNull(),
});

export const studyNotesTable = pgTable("study_notes", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type LearningPathRow = typeof learningPathsTable.$inferSelect;
export type FlashcardRow = typeof flashcardsTable.$inferSelect;
export type StudyNoteRow = typeof studyNotesTable.$inferSelect;

export const insertStudyNoteSchema = createInsertSchema(studyNotesTable).omit({ id: true, createdAt: true });
export type InsertStudyNote = z.infer<typeof insertStudyNoteSchema>;
