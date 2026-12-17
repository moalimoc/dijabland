import { NextResponse } from "next/server";

type Inquiry = {
  name?: string;
  email?: string;
  message?: string;
  paintingTitle?: string;
  locale?: string;
};

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: Inquiry;
  try {
    body = (await request.json()) as Inquiry;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  const paintingTitle = body.paintingTitle?.trim() ?? "";
  const locale = body.locale?.trim() ?? "";

  if (!name || !email || !message || !validEmail(email)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const contact = process.env.CONTACT_EMAIL;
  const key = process.env.RESEND_API_KEY;

  if (contact && key) {
    const subject = paintingTitle ? `DijaBland — ${paintingTitle}` : "DijaBland — contact";
    const text = [
      paintingTitle ? `Painting: ${paintingTitle}` : "General inquiry",
      `Name: ${name}`,
      `Email: ${email}`,
      locale ? `Language: ${locale}` : "",
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "DijaBland <onboarding@resend.dev>",
        to: [contact],
        reply_to: email,
        subject,
        text,
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ ok: false }, { status: 502 });
    }

    return NextResponse.json({ ok: true, emailed: true });
  }

  console.info(
    JSON.stringify({
      inquiry: true,
      emailed: false,
      hasPainting: Boolean(paintingTitle),
      locale: locale || null,
    }),
  );

  return NextResponse.json({ ok: true, emailed: false, recorded: true });
}
