import { Router, type IRouter } from "express";
import { db, rewardStateTable, achievementsTable } from "@workspace/db";
import { GetRewardsResponse } from "@workspace/api-zod";
import { getOrCreateRewardState } from "../lib/rewards";

const router: IRouter = Router();

router.get("/rewards", async (_req, res): Promise<void> => {
  const state = await getOrCreateRewardState();
  const achievements = await db.select().from(achievementsTable);

  res.json(
    GetRewardsResponse.parse({
      level: state.level,
      xp: state.xp,
      xpToNextLevel: state.xpToNextLevel,
      streak: state.streak,
      achievements,
    }),
  );
});

export default router;
