import { pgTable, serial, text, integer, boolean, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const habitsTable = pgTable("habits", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(), // learning | health | behavior | personal
  streak: integer("streak").notNull().default(0),
  completionRate: real("completion_rate").notNull().default(0),
  active: boolean("active").notNull().default(true),
  lastCheckinDate: text("last_checkin_date"),
});

export const insertHabitSchema = createInsertSchema(habitsTable).omit({ id: true });
export type InsertHabit = z.infer<typeof insertHabitSchema>;
export type HabitRow = typeof habitsTable.$inferSelect;
