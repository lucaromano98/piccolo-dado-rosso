import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { redirect } from "next/navigation";

export default async function ProfiloPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/api/auth/signin?callbackUrl=/profilo");

  const user = session.user;
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 space-y-4">
      <h1 className="display text-3xl font-bold">Profilo</h1>
      <div className="rounded-xl border border-neutral-800 p-4 bg-neutral-900/60">
        <div className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {user?.image && <img src={user.image} alt="avatar" className="h-14 w-14 rounded-full" />}
          <div>
            <div className="text-lg font-semibold">{user?.name}</div>
            <div className="text-neutral-300 text-sm">{user?.email}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
