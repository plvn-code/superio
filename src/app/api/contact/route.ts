import { NextResponse } from "next/server";
import { saveToInbox, str } from "@/lib/inbox";
import { apiMessages } from "@/lib/api-messages";
import { budgetIds, interestIds } from "@/lib/ids";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: apiMessages(null).invalid }, { status: 400 });
  const m = apiMessages(body.lang);

  // Honeypot: pretend success for bots.
  if (str(body.website, 200)) return NextResponse.json({ ok: true });

  const name = str(body.name, 80);
  const email = str(body.email, 120);
  if (!name) return NextResponse.json({ error: m.name }, { status: 422 });
  if (!EMAIL.test(email)) return NextResponse.json({ error: m.email }, { status: 422 });

  const ids = new Set<string>(interestIds);
  const picked = Array.isArray(body.interests) ? body.interests.filter((x: unknown) => typeof x === "string" && ids.has(x)) : [];
  const budget = (budgetIds as readonly string[]).includes(body.budget) ? body.budget : "";

  await saveToInbox("contact", {
    name,
    email,
    company: str(body.company, 100),
    phone: str(body.phone, 40),
    message: str(body.message, 3000),
    interests: picked,
    budget,
    lang: str(body.lang, 5),
  });
  return NextResponse.json({ ok: true });
}
