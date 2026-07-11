import { pgTable, serial, text, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const profilesTable = pgTable("profiles", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  mainGoal: text("main_goal"),
  biggestChallenge: text("biggest_challenge"),
  phoneUsageHours: integer("phone_usage_hours"),
  currentSituation: text("current_situation"),
  onboardingCompleted: boolean("onboarding_completed").notNull().default(false),
  senseiSetupCompleted: boolean("sensei_setup_completed").notNull().default(false),
  hassanSetupCompleted: boolean("hassan_setup_completed").notNull().default(false),
  drneoSetupCompleted: boolean("drneo_setup_completed").notNull().default(false),
  lifestylePlanCompleted: boolean("lifestyle_plan_completed").notNull().default(false),
  wakeTime: text("wake_time"),
  sleepTime: text("sleep_time"),
  scheduleStyle: text("schedule_style"),
  senseiSetup: jsonb("sensei_setup"),
  hassanSetup: jsonb("hassan_setup"),
  drneoSetup: jsonb("drneo_setup"),
});

export const insertProfileSchema = createInsertSchema(profilesTable).omit({ id: true });
export type InsertProfile = z.infer<typeof insertProfileSchema>;
export type ProfileRow = typeof profilesTable.$inferSelect;
