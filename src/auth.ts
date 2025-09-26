import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID!,
      clientSecret: process.env.GOOGLE_SECRET!,
    }),
    CredentialsProvider({
      name: "Credenziali",
      credentials: {
        emailOrUsername: { label: "Email o username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const idOrEmail = credentials?.emailOrUsername?.trim() ?? "";
        const pass = credentials?.password ?? "";
        // ⚠️ Demo only: sostituisci con check su DB (bcrypt/argon2) quando sarai pronto
        const isDemoUser =
          (idOrEmail.toLowerCase() === "demo" || idOrEmail.toLowerCase() === "demo@pdr.it") &&
          pass === "Demo123!";
        if (isDemoUser) {
          return { id: "1", name: "Demo User", email: "demo@pdr.it" };
        }
        return null;
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/accedi", // usa la tua pagina custom
  },
};
