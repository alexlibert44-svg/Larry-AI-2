import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, habitsTable } from "@workspace/db";
import {
  ListHabitsResponse,
  CreateHabitBody,
  CreateHabitResponse,
  UpdateHabitParams,
  UpdateHabitBody,
  UpdateHabitResponse,
  DeleteHabitParams,
  CheckinHabitParams,
  CheckinHabitResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/habits", async (_req, res): Promise<void> => {
  const habits = await db.select().from(habitsTable);
  res.json(ListHabitsResponse.parse(habits));
});

router.post("/habits", async (req, res): Promise<void> => {
  const parsed = CreateHabitBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [habit] = await db.insert(habitsTable).values(parsed.data).returning();
  res.status(201).json(CreateHabitResponse.parse(habit));
});

router.patch("/habits/:id", async (req, res): Promise<void> => {
  const params = UpdateHabitParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateHabitBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [habit] = await db
    .update(habitsTable)
    .set(parsed.data)
    .where(eq(habitsTable.id, params.data.id))
    .returning();

  if (!habit) {
    res.status(404).json({ error: "Habit not found" });
    return;
  }

  res.json(UpdateHabitResponse.parse(habit));
});

router.delete("/habits/:id", async (req, res): Promise<void> => {
  const params = DeleteHabitParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [habit] = await db
    .delete(habitsTable)
    .where(eq(habitsTable.id, params.data.id))
    .returning();

  if (!habit) {
    res.status(404).json({ error: "Habit not found" });
    return;
  }

  res.sendStatus(204);
});

router.post("/habits/:id/checkin", async (req, res): Promise<void> => {
  const params = CheckinHabitParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [existing] = await db
    .select()
    .from(habitsTable)
    .where(eq(habitsTable.id, params.data.id));

  if (!existing) {
    res.status(404).json({ error: "Habit not found" });
    return;
  }

  const today = new Date().toISOString().slice(0, 10);
  if (existing.lastCheckinDate === today) {
    res.json(CheckinHabitResponse.parse(existing));
    return;
  }

  const newStreak = existing.streak + 1;
  const newCompletionRate = Math.min(1, existing.completionRate + 0.05);

  const [habit] = await db
    .update(habitsTable)
    .set({
      streak: newStreak,
      completionRate: newCompletionRate,
      lastCheckinDate: today,
    })
    .where(eq(habitsTable.id, params.data.id))
    .returning();

  res.json(CheckinHabitResponse.parse(habit));
});

export default router;
