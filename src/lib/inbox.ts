import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

/**
 * Temporary storage for form submissions: appends a JSON line to
 * data/inbox/<name>.jsonl. Works locally; on serverless hosting the disk is
 * read-only, so before launch replace this with email / Telegram notifications
 * (see docs/STATUS.md). Never throws — a failed write is only logged.
 */
export async function saveToInbox(name: "contact" | "reviews", record: Record<string, unknown>) {
  const line = JSON.stringify({ ...record, receivedAt: new Date().toISOString() }) + "\n";
  try {
    const dir = path.join(process.cwd(), "data", "inbox");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, `${name}.jsonl`), line, "utf8");
    return true;
  } catch (err) {
    console.error(`[inbox:${name}] could not store submission`, err, line);
    return false;
  }
}

export function str(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}
