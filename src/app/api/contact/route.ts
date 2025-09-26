import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  message: z.string().min(10).max(2000),
  consent: z.boolean().refine((v) => v === true, { message: "Richiesto" }),
  website: z.string().max(0).optional(), // honeypot
  context: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = schema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, errors: parsed.error.flatten() }, { status: 400 });
    }

    const { name, email, message, website, context } = parsed.data;
    if (website) return NextResponse.json({ ok: true }); // bot trap

    const info = [
      `Nuovo contatto dal sito Piccolo Dado Rosso`,
      `Nome: ${name}`,
      `Email: ${email}`,
      context ? `Contesto: ${context}` : "",
      `----`,
      message,
    ].filter(Boolean).join("\n");

    const apiKey = process.env.RESEND_API_KEY;
    if (apiKey) {
      const resend = new Resend(apiKey);
      await resend.emails.send({
        from: process.env.MAIL_FROM ?? "noreply@example.com",
        to: [process.env.MAIL_TO ?? "test@example.com"],
        reply_to: email,
        subject: `Contatto dal sito — ${name}`,
        text: info,
      });
    } else {
      // fallback in dev
      console.log("[CONTACT] simulated email:\n" + info);
    }

    return NextResponse.json({ ok: true }, { status: 202 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
