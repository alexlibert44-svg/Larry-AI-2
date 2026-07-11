import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import {
  db,
  planItemsTable,
  learningPathsTable,
  trainingProgramsTable,
  behaviorProgramsTable,
  waterLogsTable,
  moodEntriesTable,
} from "@workspace/db";
import {
  GetLarryDashboardResponse,
  GetSenseiDashboardResponse,
  GetHassanDashboardResponse,
  GetDrNeoDashboardResponse,
} from "@workspace/api-zod";
import { getOrCreateRewardState } from "../lib/rewards";

const router: IRouter = Router();

function todayKey(): string {
  const keys = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  return keys[new Date().getDay()]!;
}

router.get("/dashboard/larry", async (_req, res): Promise<void> => {
  const items = await db
    .select()
    .from(planItemsTable)
    .where(eq(planItemsTable.dayOfWeek, todayKey()));

  const state = await getOrCreateRewardState();
  const completionPercent =
    items.length === 0
      ? 0
      : (items.filter((i) => i.completed).length / items.length) * 100;

  const pending = items
    .filter((i) => !i.completed)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  res.json(
    GetLarryDashboardResponse.parse({
      todayCompletionPercent: completionPercent,
      currentTaskTitle: pending[0]?.title ?? null,
      nextSessionTitle: pending[1]?.title ?? pending[0]?.title ?? null,
      nextSessionTime: pending[1]?.startTime ?? pending[0]?.startTime ?? null,
      level: state.level,
      xp: state.xp,
      streak: state.streak,
    }),
  );
});

router.get("/dashboard/sensei", async (_req, res): Promise<void> => {
  const paths = await db.select().from(learningPathsTable);
  const active = paths.find((p) => p.status === "in_progress") ?? paths[0];
  const items = await db.select().from(planItemsTable);

  res.json(
    GetSenseiDashboardResponse.parse({
      currentPathTitle: active?.title ?? null,
      currentPathProgress: active?.progressPercent ?? 0,
      currentLessonTitle: active
        ? `Module ${active.modulesCompleted + 1}`
        : null,
      learningHoursThisWeek: items
        .filter((i) => i.character === "sensei" && i.completed)
        .reduce((sum, i) => sum + i.durationMinutes / 60, 0),
    }),
  );
});

router.get("/dashboard/hassan", async (_req, res): Promise<void> => {
  const programs = await db.select().from(trainingProgramsTable);
  const active = programs.find((p) => p.status === "in_progress") ?? programs[0];
  const state = await getOrCreateRewardState();
  const today = new Date().toISOString().slice(0, 10);
  const [water] = await db
    .select()
    .from(waterLogsTable)
    .where(eq(waterLogsTable.date, today));

  res.json(
    GetHassanDashboardResponse.parse({
      currentProgramTitle: active?.title ?? null,
      currentProgramProgress: active?.progressPercent ?? 0,
      streakDays: state.streak,
      waterGlassesToday: water?.glassesConsumed ?? 0,
      waterGoal: water?.dailyGoal ?? 8,
    }),
  );
});

router.get("/dashboard/drneo", async (_req, res): Promise<void> => {
  const programs = await db.select().from(behaviorProgramsTable);
  const active = programs.find((p) => p.status === "in_progress") ?? programs[0];
  const items = await db
    .select()
    .from(planItemsTable)
    .where(eq(planItemsTable.dayOfWeek, todayKey()));
  const todaySession = items.find((i) => i.character === "drneo");

  const moods = await db.select().from(moodEntriesTable);
  const moodScore: Record<string, number> = {
    great: 100,
    good: 80,
    okay: 60,
    low: 35,
    stressed: 20,
  };
  const recentMoods = moods.slice(-5);
  const focusScore =
    recentMoods.length === 0
      ? 70
      : recentMoods.reduce((sum, m) => sum + (moodScore[m.mood] ?? 60), 0) /
        recentMoods.length;

  res.json(
    GetDrNeoDashboardResponse.parse({
      currentProgramTitle: active?.title ?? null,
      currentProgramProgress: active?.progressPercent ?? 0,
      todaySessionTitle: todaySession?.title ?? null,
      focusScore,
    }),
  );
});

export default router;
