"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

const schema = z.object({
  emailOrUsername: z.string().min(2, "Inserisci email o username"),
  password: z.string().min(8, "Minimo 8 caratteri"),
});
type FormData = z.infer<typeof schema>;

export default function LoginForm() {
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { emailOrUsername: "", password: "" },
  });

  const onValid: SubmitHandler<FormData> = async (data) => {
    setErrorMsg(null);
    const res = await signIn("credentials", {
      emailOrUsername: data.emailOrUsername,
      password: data.password,
      redirect: false,
    });
    if (res?.ok) {
      router.push("/profilo");
      return;
    }
    setErrorMsg("Credenziali non valide.");
  };

  return (
    <form onSubmit={handleSubmit(onValid)} className="space-y-3">
      <div>
        <label htmlFor="id" className="block text-sm text-neutral-300 mb-1">
          Email o username
        </label>
        <input
          id="id"
          type="text"
          placeholder="es. demo@pdr.it o demo"
          {...register("emailOrUsername")}
          aria-invalid={!!errors.emailOrUsername}
          className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-3 py-2 outline-none focus:border-red-500"
        />
        {errors.emailOrUsername && (
          <p className="text-sm text-red-400 mt-1">{errors.emailOrUsername.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="block text-sm text-neutral-300 mb-1">
          Password
        </label>
        <input
          id="password"
          type="password"
          placeholder="********"
          {...register("password")}
          aria-invalid={!!errors.password}
          className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-3 py-2 outline-none focus:border-red-500"
        />
        {errors.password && (
          <p className="text-sm text-red-400 mt-1">{errors.password.message}</p>
        )}
      </div>

      {errorMsg && <p className="text-sm text-red-400">{errorMsg}</p>}

      {/* CTA: Accedi + Google affiancati */}
      <div className="flex flex-col sm:flex-row gap-2 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="sm:w-auto w-full inline-flex items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-white font-medium hover:bg-red-500 disabled:opacity-50"
        >
          {isSubmitting ? "Accesso..." : "Accedi"}
        </button>

        <button
          type="button"
          onClick={() => signIn("google", { callbackUrl: "/profilo" })}
          className="sm:w-auto w-full inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-800"
        >
          {/* Icona Google */}
          <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#FFC107" d="M43.611 20.083h-1.611V20H24v8h11.303c-1.65 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.158 7.961 3.039l5.657-5.657C34.91 6.092 29.706 4 24 4 12.954 4 4 12.954 4 24s8.954 20 20 20c11.046 0 20-8.954 20-20 0-1.341-.138-2.651-.389-3.917z"/>
            <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 16.377 19.026 14 24 14c3.059 0 5.842 1.158 7.961 3.039l5.657-5.657C34.91 6.092 29.706 4 24 4c-7.438 0-13.82 4.023-17.694 10.691z"/>
            <path fill="#4CAF50" d="M24 44c5.168 0 9.86-1.977 13.409-5.197l-6.199-5.238C29.206 35.725 26.739 36.5 24 36.5c-5.196 0-9.594-3.318-11.246-7.957l-6.58 5.073C9.96 39.594 16.46 44 24 44z"/>
            <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-1.186 3.344-3.834 5.833-7.303 5.833 0 0 8.333 0 0 0 3.144 0 5.99-1.125 8.17-2.966l6.199 5.238C39.49 38.888 32.946 42 24 42c-9.04 0-16.597-5.486-19.827-13.333l6.58-5.073C12.406 33.182 18.804 36.5 24 36.5c5.223 0 9.653-3.343 11.303-8h8.308z"/>
          </svg>
          Accedi con Google
        </button>
      </div>

      {/* Hint demo (finché non colleghi il DB) */}
      <p className="text-xs text-neutral-400 pt-1">
        Demo: <code>demo@pdr.it</code> o <code>demo</code> / <code>Demo123!</code>
      </p>

      <div className="text-sm text-neutral-400">
        <a href="/iscriviti" className="underline">Crea un account</a> ·{" "}
        <a href="/password-dimenticata" className="underline">Password dimenticata?</a>
      </div>
    </form>
  );
}
