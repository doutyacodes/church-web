import "server-only";
import type { Result } from "../types";

/** A problem the person can fix. Its message is shown to them. */
export class UserError extends Error {}

const cause = (error: unknown) => (error instanceof Error && error.cause instanceof Error ? error.cause : error) as Error & { code?: string };

export const isDuplicate = (error: unknown) => cause(error).code === "ER_DUP_ENTRY";

/** Logs what failed without the values, which can be personal. */
export function logError(error: unknown) {
  const { code, name, message, stack } = cause(error);
  console.error(`[matrimony] ${code ?? name}: ${code === "ER_DUP_ENTRY" ? "duplicate entry" : message}`, process.env.NODE_ENV === "production" ? "" : stack);
}

/** Turns the outcome of a server action into something the page can show. */
export async function run<T extends object>(work: () => Promise<T | void>): Promise<Result<T>> {
  try {
    return { ok: true, ...((await work()) as T) };
  } catch (error) {
    if (error instanceof UserError) return { ok: false, error: error.message };
    logError(error);
    return { ok: false, error: "Something went wrong on our side. Please try again." };
  }
}
