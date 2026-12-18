const FORMSPREE = process.env.FORMSPREE_URL ?? "https://formspree.io/f/mgejavkd";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const { email, subject, message } = body ?? {};
  const ok = (v: unknown, max: number) => typeof v === "string" && v.trim().length > 0 && v.length <= max;
  if (!ok(email, 200) || !/^\S+@\S+\.\S+$/.test(email) || !ok(subject, 200) || !ok(message, 5000)) {
    return Response.json({ error: "Please fill in every field with a valid email." }, { status: 400 });
  }
  const res = await fetch(FORMSPREE, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ email, subject, message }),
  });
  if (!res.ok) return Response.json({ error: "Could not send right now, try again later." }, { status: 502 });
  return Response.json({ ok: true });
}
