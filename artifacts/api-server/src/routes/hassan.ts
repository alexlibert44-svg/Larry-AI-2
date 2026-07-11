import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, trainingProgramsTable, waterLogsTable, sleepLogsTable, workoutSessionsTable } from "@workspace/db";
import {
  ListTrainingProgramsResponse,
  GetWaterTodayResponse,
  LogWaterBody,
  LogWaterResponse,
  ListSleepLogsResponse,
  LogSleepBody,
  LogSleepResponse,
  ListWorkoutHistoryResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

router.get("/hassan/programs", async (_req, res): Promise<void> => {
  const programs = await db.select().from(trainingProgramsTable);
  res.json(ListTrainingProgramsResponse.parse(programs));
});

router.get("/hassan/water", async (_req, res): Promise<void> => {
  const today = todayStr();
  const [log] = await db
    .select()
    .from(waterLogsTable)
    .where(eq(waterLogsTable.date, today));

  res.json(
    GetWaterTodayResponse.parse(
      log ?? { date: today, glassesConsumed: 0, dailyGoal: 8 },
    ),
  );
});

router.post("/hassan/water", async (req, res): Promise<void> => {
  const parsed = LogWaterBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const today = todayStr();
  const [existing] = await db
    .select()
    .from(waterLogsTable)
    .where(eq(waterLogsTable.date, today));

  let log;
  if (existing) {
    [log] = await db
      .update(waterLogsTable)
      .set({ glassesConsumed: existing.glassesConsumed + parsed.data.glasses })
      .where(eq(waterLogsTable.id, existing.id))
      .returning();
  } else {
    [log] = await db
      .insert(waterLogsTable)
      .values({ date: today, glassesConsumed: parsed.data.glasses })
      .returning();
  }

  res.json(LogWaterResponse.parse(log));
});

router.get("/hassan/sleep", async (_req, res): Promise<void> => {
  const logs = await db.select().from(sleepLogsTable).orderBy(sleepLogsTable.date);
  res.json(ListSleepLogsResponse.parse(logs.reverse()));
});

router.post("/hassan/sleep", async (req, res): Promise<void> => {
  const parsed = LogSleepBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [log] = await db
    .insert(sleepLogsTable)
    .values({ date: todayStr(), hours: parsed.data.hours })
    .returning();

  res.status(201).json(LogSleepResponse.parse(log));
});

router.get("/hassan/workout-history", async (_req, res): Promise<void> => {
  const sessions = await db.select().from(workoutSessionsTable).orderBy(workoutSessionsTable.date);
  res.json(ListWorkoutHistoryResponse.parse(sessions.reverse()));
});

export default router;
