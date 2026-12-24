import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, whatsapp, packageName, currency, notes, type } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    // Forward to Django backend if DJANGO_API_URL is configured
    const djangoApiUrl = process.env.DJANGO_API_URL;
    if (djangoApiUrl) {
      await fetch(`${djangoApiUrl}/api/v1/orders/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          client_name: name,
          client_email: email,
          whatsapp: whatsapp || "",
          package_name: packageName || "Custom Inquiry",
          currency: currency || "USD",
          brief: notes || "",
          order_type: type || "custom_video",
        }),
      }).catch(() => null);
    }

    return NextResponse.json({
      ok: true,
      referenceId: `FAB-${Math.floor(100000 + Math.random() * 900000)}`,
      message:
        "Your creative brief has been received. Our studio producer will reach out within 24 hours with next steps and a secure payment link.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request right now." },
      { status: 500 }
    );
  }
}
