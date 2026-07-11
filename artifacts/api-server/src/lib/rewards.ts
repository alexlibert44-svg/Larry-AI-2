import { eq } from "drizzle-orm";
import { db, rewardStateTable, type RewardStateRow } from "@workspace/db";

export async function getOrCreateRewardState(): Promise<RewardStateRow> {
  const [existing] = await db
    .select()
    .from(rewardStateTable)
    .where(eq(rewardStateTable.id, 1));

  if (existing) {
    return existing;
  }

  const [created] = await db
    .insert(rewardStateTable)
    .values({ id: 1 })
    .returning();

  return created!;
}

export async function addXp(amount: number): Promise<RewardStateRow> {
  const state = await getOrCreateRewardState();

  let xp = state.xp + amount;
  let level = state.level;
  let xpToNextLevel = state.xpToNextLevel;

  while (xp >= xpToNextLevel) {
    xp -= xpToNextLevel;
    level += 1;
    xpToNextLevel = Math.round(xpToNextLevel * 1.25);
  }

  const [updated] = await db
    .update(rewardStateTable)
    .set({ xp, level, xpToNextLevel })
    .where(eq(rewardStateTable.id, 1))
    .returning();

  return updated!;
}
