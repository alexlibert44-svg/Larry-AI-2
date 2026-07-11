import { pgTable, serial, text, integer, real, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const trainingProgramsTable = pgTable("training_programs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  goal: text("goal").notNull(),
  progressPercent: real("progress_percent").notNull().default(0),
  daysRemaining: integer("days_remaining").notNull().default(0),
  status: text("status").notNull().default("not_started"),
});

export const waterLogsTable = pgTable("water_logs", {
  id: serial("id").primaryKey(),
  date: text("date").notNull(),
  glassesConsumed: integer("glasses_consumed").notNull().default(0),
  dailyGoal: integer("daily_goal").notNull().default(8),
});

export const sleepLogsTable = pgTable("sleep_logs", {
  id: serial("id").primaryKey(),
  date: text("date").notNull(),
  hours: real("hours").notNull(),
});

export const workoutSessionsTable = pgTable("workout_sessions", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  date: text("date").notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
  completed: boolean("completed").notNull().default(false),
});

export type TrainingProgramRow = typeof trainingProgramsTable.$inferSelect;
export type WaterLogRow = typeof waterLogsTable.$inferSelect;
export type SleepLogRow = typeof sleepLogsTable.$inferSelect;
export type WorkoutSessionRow = typeof workoutSessionsTable.$inferSelect;

export const insertSleepLogSchema = createInsertSchema(sleepLogsTable).omit({ id: true });
export type InsertSleepLog = z.infer<typeof insertSleepLogSchema>;
