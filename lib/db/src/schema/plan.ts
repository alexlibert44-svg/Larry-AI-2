import { pgTable, serial, text, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const planItemsTable = pgTable("plan_items", {
  id: serial("id").primaryKey(),
  character: text("character").notNull(), // larry | sensei | hassan | drneo
  category: text("category").notNull(), // learning | health | behavior | personal
  title: text("title").notNull(),
  dayOfWeek: text("day_of_week").notNull(), // mon..sun
  startTime: text("start_time").notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
  completed: boolean("completed").notNull().default(false),
});

export const insertPlanItemSchema = createInsertSchema(planItemsTable).omit({ id: true });
export type InsertPlanItem = z.infer<typeof insertPlanItemSchema>;
export type PlanItemRow = typeof planItemsTable.$inferSelect;
