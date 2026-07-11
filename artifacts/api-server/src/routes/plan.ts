import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, planItemsTable } from "@workspace/db";
import {
  GetTodayPlanResponse,
  GetWeekPlanResponse,
  UpdatePlanItemParams,
  UpdatePlanItemBody,
  UpdatePlanItemResponse,
  CompletePlanItemParams,
  CompletePlanItemResponse,
} from "@workspace/api-zod";
import { addXp } from "../lib/rewards";

const router: IRouter = Router();

const DAY_INDEX: Record<string, number> = {
  mon: 0,
  tue: 1,
  wed: 2,
  thu: 3,
  fri: 4,
  sat: 5,
  sun: 6,
};

function todayKey(): string {
  const jsDay = new Date().getDay(); // 0 = Sunday
  const keys = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  return keys[jsDay]!;
}

router.get("/plan/today", async (_req, res): Promise<void> => {
  const items = await db
    .select()
    .from(planItemsTable)
    .where(eq(planItemsTable.dayOfWeek, todayKey()));

  res.json(GetTodayPlanResponse.parse(items));
});

router.get("/plan/week", async (_req, res): Promise<void> => {
  const items = await db.select().from(planItemsTable);
  const sorted = [...items].sort(
    (a, b) => DAY_INDEX[a.dayOfWeek]! - DAY_INDEX[b.dayOfWeek]!,
  );
  res.json(GetWeekPlanResponse.parse(sorted));
});

router.patch("/plan/items/:id", async (req, res): Promise<void> => {
  const params = UpdatePlanItemParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdatePlanItemBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [item] = await db
    .update(planItemsTable)
    .set(parsed.data)
    .where(eq(planItemsTable.id, params.data.id))
    .returning();

  if (!item) {
    res.status(404).json({ error: "Plan item not found" });
    return;
  }

  res.json(UpdatePlanItemResponse.parse(item));
});

router.post("/plan/items/:id/complete", async (req, res): Promise<void> => {
  const params = CompletePlanItemParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [item] = await db
    .update(planItemsTable)
    .set({ completed: true })
    .where(eq(planItemsTable.id, params.data.id))
    .returning();

  if (!item) {
    res.status(404).json({ error: "Plan item not found" });
    return;
  }

  await addXp(10);

  res.json(CompletePlanItemResponse.parse(item));
});

export default router;
