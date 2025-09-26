import NextAuth from "next-auth";
import { authOptions } from "@/auth"; // oppure: "../../../../../lib/auth"

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
