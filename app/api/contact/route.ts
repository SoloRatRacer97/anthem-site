import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const webhookUrl = process.env.ZAPIER_WEBHOOK_URL;

  if (!webhookUrl) {
    console.error("ZAPIER_WEBHOOK_URL is not set");
    return NextResponse.json(
      { error: "Server configuration error" },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();

    const payload = {
      name: body.name,
      phone: body.phone,
      email: body.email || "",
      address: body.address || "",
      service: body.service || "",
      message: body.message || "",
      submitted_at: new Date().toISOString(),
      source: "groundsman-site",
    };

    // Log payload so submissions aren't lost if webhook is down
    console.log("Contact form submission:", JSON.stringify(payload));

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      console.error(`Webhook returned ${response.status}: ${text}`);
      // Still return success to user — submission is logged
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to submit form" },
      { status: 500 }
    );
  }
}
