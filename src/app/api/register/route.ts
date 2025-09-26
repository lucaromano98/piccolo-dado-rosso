import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(8).regex(/[A-Z]/).regex(/[0-9]/).regex(/[^A-Za-z0-9]/),
  confirmPassword: z.string(),
  terms: z.boolean(),
  marketing: z.boolean().optional(),
  website: z.string().max(0).optional(),
  context: z.string().optional(),
}).refine(d => d.password === d.confirmPassword, {
  path: ["confirmPassword"],
  message: "Le password non coincidono",
});

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
    }
    const { website } = parsed.data;
    if (website) return NextResponse.json({ ok: true }); // honeypot

    // TODO: salva su DB e invia email di benvenuto.
    // NB: NON salvare mai password in chiaro. Usa hashing (es. bcrypt/scrypt/argon2).

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
