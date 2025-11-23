// src/app/api/find-pair/route.js
import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, model, size, budget, notes } = body || {};

    if (!email || !model) {
      return new Response(
        JSON.stringify({ error: "Email and sneaker model are required." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Configure SMTP via env vars
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true", // true for 465, false for 587
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const shopEmail =
      process.env.SOLE_REPRESENT_EMAIL || "youremail@example.com";

    const lines = [
      `New "Find My Pair" request from Sole Represent (drops page):`,
      "",
      `Name: ${name || "N/A"}`,
      `Email: ${email}`,
      `Model: ${model}`,
      `Size: ${size || "N/A"}`,
      `Budget: ${budget || "N/A"}`,
      "",
      `Extra details:`,
      notes || "None provided.",
    ];

    await transporter.sendMail({
      from: `Sole Represent <${process.env.SMTP_FROM || shopEmail}>`,
      to: shopEmail,
      replyTo: email,
      subject: "New Find My Pair Request",
      text: lines.join("\n"),
    });

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Find-pair error:", err);
    return new Response(
      JSON.stringify({ error: "Failed to send email." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
