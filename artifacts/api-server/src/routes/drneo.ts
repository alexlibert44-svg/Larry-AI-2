import { Router, type IRouter } from "express";
import { db, behaviorProgramsTable, brainTopicsTable, moodEntriesTable, developmentSessionsTable } from "@workspace/db";
import {
  ListBehaviorProgramsResponse,
  ListBrainTopicsResponse,
  ListMoodEntriesResponse,
  LogMoodBody,
  LogMoodResponse,
  ListDrNeoSessionHistoryResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/drneo/programs", async (_req, res): Promise<void> => {
  const programs = await db.select().from(behaviorProgramsTable);
  res.json(ListBehaviorProgramsResponse.parse(programs));
});

router.get("/drneo/brain-topics", async (_req, res): Promise<void> => {
  const topics = await db.select().from(brainTopicsTable);
  res.json(ListBrainTopicsResponse.parse(topics));
});

router.get("/drneo/mood", async (_req, res): Promise<void> => {
  const entries = await db.select().from(moodEntriesTable).orderBy(moodEntriesTable.date);
  res.json(ListMoodEntriesResponse.parse(entries.reverse()));
});

router.post("/drneo/mood", async (req, res): Promise<void> => {
  const parsed = LogMoodBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [entry] = await db
    .insert(moodEntriesTable)
    .values({
      date: new Date().toISOString().slice(0, 10),
      mood: parsed.data.mood,
      note: parsed.data.note,
    })
    .returning();

  res.status(201).json(LogMoodResponse.parse(entry));
});

router.get("/drneo/session-history", async (_req, res): Promise<void> => {
  const sessions = await db
    .select()
    .from(developmentSessionsTable)
    .orderBy(developmentSessionsTable.date);
  res.json(ListDrNeoSessionHistoryResponse.parse(sessions.reverse()));
});

export default router;
