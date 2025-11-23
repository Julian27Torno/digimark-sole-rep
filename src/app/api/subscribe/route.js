// src/app/api/subscribe/route.js

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const email = (body.email || "").trim();

    if (!email) {
      return Response.json({ error: "Email required" }, { status: 400 });
    }

    const API_KEY = process.env.MAILCHIMP_API_KEY;
    const LIST_ID = process.env.MAILCHIMP_LIST_ID;

    if (!API_KEY || !LIST_ID) {
      return Response.json(
        { error: "Server not configured" },
        { status: 500 }
      );
    }

    const dc = API_KEY.split("-")[1];
    const url = `https://${dc}.api.mailchimp.com/3.0/lists/${LIST_ID}/members`;

    const mcRes = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `apikey ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email_address: email,
        status: "pending", // or "subscribed"
      }),
    });

    const data = await mcRes.json().catch(() => ({}));

    // Treat "Member Exists" as success
    const isMemberExists =
      data?.title === "Member Exists" ||
      (data?.detail || "").toLowerCase().includes("already a list member");

    if (!mcRes.ok && !isMemberExists) {
      return Response.json(
        { error: data?.detail || "Subscription failed" },
        { status: 400 }
      );
    }

    return Response.json(
      { ok: true, alreadySubscribed: isMemberExists },
      { status: 200 }
    );
  } catch (err) {
    console.error("Mailchimp error", err);
    return Response.json({ error: "Network error" }, { status: 500 });
  }
}

export function GET() {
  return new Response("Method Not Allowed", { status: 405 });
}
