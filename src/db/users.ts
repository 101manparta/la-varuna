import { count, eq } from 'drizzle-orm';
import { db } from './index.ts';
import { users } from './schema.ts';

export async function getOrCreateUser(uid: string, email: string, displayName = '') {
  try {
    const existing = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
    if (existing.length > 0) {
      const updated = await db
        .update(users)
        .set({ email, displayName: displayName || existing[0].displayName })
        .where(eq(users.uid, uid))
        .returning();
      return updated[0];
    }

    const totalUsers = await db.select({ value: count() }).from(users);
    const isFirstUser = Number(totalUsers[0]?.value ?? 0) === 0;
    const ownerEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
    const assignedRole =
      isFirstUser || (ownerEmail && email.toLowerCase() === ownerEmail)
        ? 'admin'
        : 'admin';

    const inserted = await db
      .insert(users)
      .values({
        uid,
        email,
        displayName,
        role: assignedRole,
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: { email, displayName },
      })
      .returning();

    return inserted[0];
  } catch (error) {
    console.error('Database user upsert failed:', error);
    throw new Error('Unable to verify user profile.', { cause: error });
  }
}
