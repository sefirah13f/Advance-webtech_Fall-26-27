import type { AuthSession, SignInValues } from "@/lib/auth-schema";

/**
 * Authentication is outside AWT Lab Task 1.
 * This typed placeholder keeps the unrelated login component type-safe.
 * Replace with the real API integration if the FST login page is needed.
 */
export async function signIn(_values: SignInValues): Promise<AuthSession> {
  throw new Error("Authentication is not configured in this course-registration task.");
}
