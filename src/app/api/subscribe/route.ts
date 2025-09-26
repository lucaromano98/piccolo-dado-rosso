import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
  name: z.string().optional(),
  consent: z.boolean().refine(v => v === true, { message: "Consent required" }),
  website: z.string().max(0).optional(),
  context: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
    }
    const { website } = parsed.data;
    if (website) return NextResponse.json({ ok: true }); // bot ignorato ma 200

    // TODO: integrare con provider (Mailchimp/Resend) o DB.
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
