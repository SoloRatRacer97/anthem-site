import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const webhookUrl = process.env.NEXT_PUBLIC_WEBHOOK_URL;

  if (!webhookUrl) {
    console.error("NEXT_PUBLIC_WEBHOOK_URL is not set");
    return NextResponse.json(
      { error: "Server configuration error" },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const phoneCountry = typeof body.phoneCountry === "string" ? body.phoneCountry : "";
    const phone = typeof body.phone === "string" ? body.phone : "";

    const payload = {
      name: body.name || "",
      email: body.email || "",
      phone_country: phoneCountry,
      phone,
      full_phone: [phoneCountry, phone].filter(Boolean).join(" ").trim(),
      location: body.location || "",
      service_type: body.serviceType || "",
      help_needed: body.helpNeeded || "",
      sms_consent: Boolean(body.smsConsent),
      submitted_at: new Date().toISOString(),
      source: "anthem-site",
    };

    console.log("Contact form submission:", JSON.stringify(payload));

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      console.error(`Webhook returned ${response.status}: ${text}`);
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
