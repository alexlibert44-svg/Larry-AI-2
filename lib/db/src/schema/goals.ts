import { pgTable, serial, text, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const goalsTable = pgTable("goals", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(), // learning | health | behavior | personal
  targetDate: text("target_date"),
  startDate: text("start_date").notNull(),
  progressPercent: real("progress_percent").notNull().default(0),
  status: text("status").notNull().default("active"), // active | completed | paused
});

export const insertGoalSchema = createInsertSchema(goalsTable).omit({ id: true });
export type InsertGoal = z.infer<typeof insertGoalSchema>;
export type GoalRow = typeof goalsTable.$inferSelect;
