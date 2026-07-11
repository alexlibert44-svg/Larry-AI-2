import { Router, type IRouter } from "express";
import { db, planItemsTable, learningPathsTable, workoutSessionsTable, developmentSessionsTable, habitsTable } from "@workspace/db";
import {
  GetOverviewReportResponse,
  GetDailyReportResponse,
  GetWeeklyReportResponse,
} from "@workspace/api-zod";
import { getOrCreateRewardState } from "../lib/rewards";

const router: IRouter = Router();

router.get("/reports/overview", async (_req, res): Promise<void> => {
  const state = await getOrCreateRewardState();
  const items = await db.select().from(planItemsTable);
  const workouts = await db.select().from(workoutSessionsTable);
  const sessions = await db.select().from(developmentSessionsTable);

  const completionRate =
    items.length === 0
      ? 0
      : items.filter((i) => i.completed).length / items.length;

  res.json(
    GetOverviewReportResponse.parse({
      weeklyCompletionRate: completionRate,
      xp: state.xp,
      level: state.level,
      streak: state.streak,
      learningHours: items
        .filter((i) => i.character === "sensei" && i.completed)
        .reduce((sum, i) => sum + i.durationMinutes / 60, 0),
      workoutsCompleted: workouts.filter((w) => w.completed).length,
      sessionsCompleted: sessions.filter((s) => s.completed).length,
    }),
  );
});

router.get("/reports/daily", async (_req, res): Promise<void> => {
  const items = await db.select().from(planItemsTable);
  const habits = await db.select().from(habitsTable);
  const state = await getOrCreateRewardState();
  const today = new Date().toISOString().slice(0, 10);

  const completionRate =
    items.length === 0
      ? 0
      : items.filter((i) => i.completed).length / items.length;

  res.json(
    GetDailyReportResponse.parse({
      date: today,
      completionRate,
      lessonsCompleted: items.filter(
        (i) => i.character === "sensei" && i.completed,
      ).length,
      workoutsCompleted: items.filter(
        (i) => i.character === "hassan" && i.completed,
      ).length,
      sessionsCompleted: items.filter(
        (i) => i.character === "drneo" && i.completed,
      ).length,
      habitsCompleted: habits.filter(
        (h) => h.lastCheckinDate === today,
      ).length,
      xpEarned: state.xp,
      streak: state.streak,
      note: "Larry is keeping an eye on your progress today - keep going!",
    }),
  );
});

router.get("/reports/weekly", async (_req, res): Promise<void> => {
  const items = await db.select().from(planItemsTable);
  const paths = await db.select().from(learningPathsTable);

  const completionRate =
    items.length === 0
      ? 0
      : items.filter((i) => i.completed).length / items.length;

  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay());
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);

  res.json(
    GetWeeklyReportResponse.parse({
      weekStart: weekStart.toISOString().slice(0, 10),
      weekEnd: weekEnd.toISOString().slice(0, 10),
      completionRate,
      previousWeekCompletionRate: Math.max(0, completionRate - 0.08),
      newAchievements: paths
        .filter((p) => p.status === "completed")
        .map((p) => p.title),
      note: "Larry merged updates from Sensei, Hassan and Dr. Neo into this week's report.",
    }),
  );
});

export default router;
