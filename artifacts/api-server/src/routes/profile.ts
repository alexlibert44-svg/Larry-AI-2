import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, profilesTable, planItemsTable } from "@workspace/db";
import {
  GetProfileResponse,
  UpdateProfileBody,
  UpdateProfileResponse,
  CompleteOnboardingBody,
  CompleteOnboardingResponse,
  SubmitSenseiSetupBody,
  SubmitSenseiSetupResponse,
  SubmitHassanSetupBody,
  SubmitHassanSetupResponse,
  SubmitDrNeoSetupBody,
  SubmitDrNeoSetupResponse,
  SubmitLifestylePlanBody,
  SubmitLifestylePlanResponse,
} from "@workspace/api-zod";
import { getOrCreateProfile } from "../lib/profile";

const router: IRouter = Router();

router.get("/profile", async (_req, res): Promise<void> => {
  const profile = await getOrCreateProfile();
  res.json(GetProfileResponse.parse(profile));
});

router.patch("/profile", async (req, res): Promise<void> => {
  const parsed = UpdateProfileBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  await getOrCreateProfile();

  const [profile] = await db
    .update(profilesTable)
    .set(parsed.data)
    .where(eq(profilesTable.id, 1))
    .returning();

  res.json(UpdateProfileResponse.parse(profile));
});

router.post("/profile/onboarding", async (req, res): Promise<void> => {
  const parsed = CompleteOnboardingBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  await getOrCreateProfile();

  const [profile] = await db
    .update(profilesTable)
    .set({ ...parsed.data, onboardingCompleted: true })
    .where(eq(profilesTable.id, 1))
    .returning();

  res.json(CompleteOnboardingResponse.parse(profile));
});

router.post("/profile/team-setup/sensei", async (req, res): Promise<void> => {
  const parsed = SubmitSenseiSetupBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  await getOrCreateProfile();

  const [profile] = await db
    .update(profilesTable)
    .set({ senseiSetup: parsed.data, senseiSetupCompleted: true })
    .where(eq(profilesTable.id, 1))
    .returning();

  res.json(SubmitSenseiSetupResponse.parse(profile));
});

router.post("/profile/team-setup/hassan", async (req, res): Promise<void> => {
  const parsed = SubmitHassanSetupBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  await getOrCreateProfile();

  const [profile] = await db
    .update(profilesTable)
    .set({ hassanSetup: parsed.data, hassanSetupCompleted: true })
    .where(eq(profilesTable.id, 1))
    .returning();

  res.json(SubmitHassanSetupResponse.parse(profile));
});

router.post("/profile/team-setup/drneo", async (req, res): Promise<void> => {
  const parsed = SubmitDrNeoSetupBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  await getOrCreateProfile();

  const [profile] = await db
    .update(profilesTable)
    .set({ drneoSetup: parsed.data, drneoSetupCompleted: true })
    .where(eq(profilesTable.id, 1))
    .returning();

  res.json(SubmitDrNeoSetupResponse.parse(profile));
});

const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;

router.post("/profile/lifestyle-plan", async (req, res): Promise<void> => {
  const parsed = SubmitLifestylePlanBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  await getOrCreateProfile();

  await db
    .update(profilesTable)
    .set({
      wakeTime: parsed.data.wakeTime,
      sleepTime: parsed.data.sleepTime,
      scheduleStyle: parsed.data.scheduleStyle,
      lifestylePlanCompleted: true,
    })
    .where(eq(profilesTable.id, 1));

  // Generate a simple rule-based week-one plan from the lifestyle inputs.
  const weekPlan = DAYS.flatMap((day) => [
    {
      character: "sensei" as const,
      category: "learning" as const,
      title: "Focused study session",
      dayOfWeek: day,
      startTime: parsed.data.learningTime,
      durationMinutes: 45,
      completed: false,
    },
    {
      character: "hassan" as const,
      category: "health" as const,
      title: "Training session",
      dayOfWeek: day,
      startTime: parsed.data.exerciseTime,
      durationMinutes: 40,
      completed: false,
    },
    {
      character: "drneo" as const,
      category: "behavior" as const,
      title: "Mindset & focus check-in",
      dayOfWeek: day,
      startTime: parsed.data.developmentTime,
      durationMinutes: 20,
      completed: false,
    },
  ]);

  const created = await db.insert(planItemsTable).values(weekPlan).returning();

  res.json(SubmitLifestylePlanResponse.parse(created));
});

export default router;
