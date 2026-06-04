import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const TO_EMAIL = process.env.TO_EMAIL;
    const FROM_EMAIL = process.env.FROM_EMAIL;

    if (!RESEND_API_KEY || !TO_EMAIL || !FROM_EMAIL) {
      return NextResponse.json(
        {
          ok: false,
          error: "Missing env vars",
          missing: {
            RESEND_API_KEY: !RESEND_API_KEY,
            TO_EMAIL: !TO_EMAIL,
            FROM_EMAIL: !FROM_EMAIL,
          },
        },
        { status: 500 },
      );
    }

    const body = await req.json().catch(() => null);
    const choice = body?.choice;

    if (!choice || !["message", "friends", "think"].includes(choice)) {
      return NextResponse.json(
        { ok: false, error: "Invalid choice" },
        { status: 400 },
      );
    }

    const subject = `Website choice: ${choice}`;
    const now = new Date().toISOString();

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`, // must be Bearer re_... :contentReference[oaicite:3]{index=3}
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        subject,
        html: `
          <h2>New choice received</h2>
          <p><b>Choice:</b> ${choice}</p>
          <p><b>Time (UTC):</b> ${now}</p>
        `,
      }),
    });

    const data = await resendRes.json().catch(() => ({}));

    if (!resendRes.ok) {
      // Helpful error returned to you instead of 502
      return NextResponse.json(
        {
          ok: false,
          error: "Resend rejected request",
          status: resendRes.status,
          data,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, id: data?.id ?? null });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message ?? "Unknown error" },
      { status: 500 },
    );
  }
}
