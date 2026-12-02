import type { AppDatabase } from "@/db";

// Fork: mailbox sharing is always on (see toLicenseStatus in src/lib/licenses/service.ts).
export async function isTeamMailboxSharingEnabled(_db: AppDatabase): Promise<boolean> {
	return true;
}
