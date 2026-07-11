import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, learningPathsTable, flashcardsTable, studyNotesTable } from "@workspace/db";
import {
  ListLearningPathsResponse,
  StartLearningPathParams,
  StartLearningPathResponse,
  ListFlashcardsResponse,
  ListStudyNotesResponse,
  CreateStudyNoteBody,
  CreateStudyNoteResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/sensei/learning-paths", async (_req, res): Promise<void> => {
  const paths = await db.select().from(learningPathsTable);
  res.json(ListLearningPathsResponse.parse(paths));
});

router.post("/sensei/learning-paths/:id/start", async (req, res): Promise<void> => {
  const params = StartLearningPathParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [path] = await db
    .update(learningPathsTable)
    .set({ status: "in_progress" })
    .where(eq(learningPathsTable.id, params.data.id))
    .returning();

  if (!path) {
    res.status(404).json({ error: "Learning path not found" });
    return;
  }

  res.json(StartLearningPathResponse.parse(path));
});

router.get("/sensei/flashcards", async (_req, res): Promise<void> => {
  const flashcards = await db.select().from(flashcardsTable);
  res.json(ListFlashcardsResponse.parse(flashcards));
});

router.get("/sensei/notes", async (_req, res): Promise<void> => {
  const notes = await db
    .select()
    .from(studyNotesTable)
    .orderBy(studyNotesTable.createdAt);
  res.json(ListStudyNotesResponse.parse(notes.reverse()));
});

router.post("/sensei/notes", async (req, res): Promise<void> => {
  const parsed = CreateStudyNoteBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [note] = await db.insert(studyNotesTable).values(parsed.data).returning();
  res.status(201).json(CreateStudyNoteResponse.parse(note));
});

export default router;
