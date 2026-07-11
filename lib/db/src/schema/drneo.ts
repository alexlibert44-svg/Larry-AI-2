import { pgTable, serial, text, integer, real, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const behaviorProgramsTable = pgTable("behavior_programs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  progressPercent: real("progress_percent").notNull().default(0),
  status: text("status").notNull().default("not_started"),
});

export const brainTopicsTable = pgTable("brain_topics", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  readAt: text("read_at"),
});

export const moodEntriesTable = pgTable("mood_entries", {
  id: serial("id").primaryKey(),
  date: text("date").notNull(),
  mood: text("mood").notNull(), // great | good | okay | low | stressed
  note: text("note"),
});

export const developmentSessionsTable = pgTable("development_sessions", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  date: text("date").notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
  completed: boolean("completed").notNull().default(false),
});

export type BehaviorProgramRow = typeof behaviorProgramsTable.$inferSelect;
export type BrainTopicRow = typeof brainTopicsTable.$inferSelect;
export type MoodEntryRow = typeof moodEntriesTable.$inferSelect;
export type DevelopmentSessionRow = typeof developmentSessionsTable.$inferSelect;

export const insertMoodEntrySchema = createInsertSchema(moodEntriesTable).omit({ id: true });
export type InsertMoodEntry = z.infer<typeof insertMoodEntrySchema>;
