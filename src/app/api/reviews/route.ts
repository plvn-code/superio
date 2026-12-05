import { NextResponse } from "next/server";
import { saveToInbox, str } from "@/lib/inbox";
import { apiMessages } from "@/lib/api-messages";

/** New reviews go to moderation (data/inbox/reviews.jsonl), not straight onto the site. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: apiMessages(null).invalid }, { status: 400 });
  const m = apiMessages(body.lang);

  if (str(body.website, 200)) return NextResponse.json({ ok: true });

  const name = str(body.name, 80);
  const text = str(body.text, 1200);
  const rating = Number(body.rating);
  if (!name) return NextResponse.json({ error: m.name }, { status: 422 });
  if (text.length < 10) return NextResponse.json({ error: m.short }, { status: 422 });
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return NextResponse.json({ error: m.rating }, { status: 422 });

  await saveToInbox("reviews", { name, company: str(body.company, 100), rating, text, lang: str(body.lang, 5) });
  return NextResponse.json({ ok: true, moderated: true });
}
