import { eq } from "drizzle-orm";
import { db, profilesTable, type ProfileRow } from "@workspace/db";

/**
 * This is a single-user MVP: there is exactly one profile row (id 1),
 * created lazily on first access. No auth/session is layered on yet.
 */
export async function getOrCreateProfile(): Promise<ProfileRow> {
  const [existing] = await db
    .select()
    .from(profilesTable)
    .where(eq(profilesTable.id, 1));

  if (existing) {
    return existing;
  }

  const [created] = await db
    .insert(profilesTable)
    .values({ id: 1, name: "Friend" })
    .returning();

  return created!;
}
