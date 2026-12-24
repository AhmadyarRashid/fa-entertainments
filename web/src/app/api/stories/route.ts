import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { authorName, email, title, story } = body;

    if (!title || !story) {
      return NextResponse.json(
        { error: "Story title and details are required." },
        { status: 400 }
      );
    }

    const djangoApiUrl = process.env.DJANGO_API_URL;
    if (djangoApiUrl) {
      await fetch(`${djangoApiUrl}/api/v1/stories/submit/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author_name: authorName || "Anonymous",
          author_email: email || "",
          title,
          story_body: story,
        }),
      }).catch(() => null);
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you for sharing your story with When Hearts Return. Our writing team reviews community submissions every week.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to submit your story right now." },
      { status: 500 }
    );
  }
}
