import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, appId, platform } = body;

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const djangoApiUrl = process.env.DJANGO_API_URL;
    if (djangoApiUrl) {
      await fetch(`${djangoApiUrl}/api/v1/waitlist/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          app_slug: appId || "miniworld-kids",
          platform: platform || "ios_and_android",
        }),
      }).catch(() => null);
    }

    return NextResponse.json({
      ok: true,
      message:
        "You're on the early-access list! We'll send you an invite + launch gift as soon as TestFlight & Google Play beta opens.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to join the waitlist right now." },
      { status: 500 }
    );
  }
}
