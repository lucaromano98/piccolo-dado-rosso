"use client";

import { useEffect, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn, useSession } from "next-auth/react";

const schema = z
  .object({
    name: z.string().min(2, "Almeno 2 caratteri").max(80, "Troppo lungo"),
    email: z.string().email("Email non valida"),
    password: z
      .string()
      .min(8, "Minimo 8 caratteri")
      .regex(/[A-Z]/, "Almeno una maiuscola")
      .regex(/[0-9]/, "Almeno un numero")
      .regex(/[^A-Za-z0-9]/, "Almeno un simbolo"),
    confirmPassword: z.string(),
    terms: z.boolean().refine((v) => v === true, { message: "Devi accettare i Termini" }),
    marketing: z.boolean().optional(),
    website: z.string().max(0).optional(), // honeypot
    context: z.string().optional(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    path: ["confirmPassword"],
    message: "Le password non coincidono",
  });

type FormData = z.infer<typeof schema>;

export default function SubscribeForm({
  context,
  initialEmail,
  initialName,
}: {
  context?: string;
  initialEmail?: string;
  initialName?: string;
}) {
  const { data: session } = useSession();
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: initialName ?? session?.user?.name ?? "",
      email: initialEmail ?? session?.user?.email ?? "",
      password: "",
      confirmPassword: "",
      terms: false,
      marketing: false,
      website: "",
      context,
    },
  });

  useEffect(() => {
    reset((prev) => ({
      ...prev,
      name: initialName ?? session?.user?.name ?? "",
      email: initialEmail ?? session?.user?.email ?? "",
      context,
    }));
  }, [initialEmail, initialName, context, session?.user?.email, session?.user?.name, reset]);

  const [showPwd, setShowPwd] = useState(false);
  const [showPwd2, setShowPwd2] = useState(false);
  const pwd = watch("password");

  const onValid: SubmitHandler<FormData> = async (data) => {
    setStatus("idle");
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Bad response");
      setStatus("ok");
      reset({
        name: data.name,
        email: data.email,
        password: "",
        confirmPassword: "",
        terms: false,
        marketing: data.marketing ?? false,
        website: "",
        context,
      });
    } catch {
      setStatus("error");
    }
  };

  const strength =
    (/[A-Z]/.test(pwd) ? 1 : 0) +
    (/[0-9]/.test(pwd) ? 1 : 0) +
    (/[^A-Za-z0-9]/.test(pwd) ? 1 : 0) +
    (pwd && pwd.length >= 12 ? 1 : 0);

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit(onValid)} className="space-y-3 max-w-xl mx-auto">
        {/* Nome */}
        <div>
          <label htmlFor="name" className="block text-sm text-neutral-300 mb-1">Nome completo</label>
          <input
            id="name"
            type="text"
            placeholder="Nome e Cognome"
            {...register("name")}
            aria-invalid={!!errors.name}
            className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-3 py-2 outline-none focus:border-red-500"
          />
          {errors.name && <p className="text-sm text-red-400 mt-1">{errors.name.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm text-neutral-300 mb-1">Email</label>
          <input
            id="email"
            type="email"
            placeholder="tu@esempio.it"
            {...register("email")}
            aria-invalid={!!errors.email}
            className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-3 py-2 outline-none focus:border-red-500"
          />
          {errors.email && <p className="text-sm text-red-400 mt-1">{errors.email.message}</p>}
        </div>

        {/* Password */}
        <div>
          <label htmlFor="password" className="block text-sm text-neutral-300 mb-1">Password</label>
          <div className="relative">
            <input
              id="password"
              type={showPwd ? "text" : "password"}
              placeholder="Almeno 8 caratteri, con maiuscola, numero e simbolo"
              {...register("password")}
              aria-invalid={!!errors.password}
              className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-3 py-2 pr-16 outline-none focus:border-red-500"
            />
            <button
              type="button"
              onClick={() => setShowPwd((v) => !v)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-neutral-300 hover:text-white"
            >
              {showPwd ? "Nascondi" : "Mostra"}
            </button>
          </div>
          {errors.password ? (
            <p className="text-sm text-red-400 mt-1">{errors.password.message as string}</p>
          ) : (
            pwd && (
              <div className="mt-1">
                <div className="h-1.5 w-full rounded bg-neutral-800 overflow-hidden">
                  <div
                    className={`h-full ${["w-1/4","w-2/4","w-3/4","w-full"][Math.max(0,strength-1)]} bg-red-600`}
                  />
                </div>
                <p className="text-xs text-neutral-400 mt-1">
                  Forza password: {["Debole","OK","Buona","Forte"][Math.max(0,strength-1)]}
                </p>
              </div>
            )
          )}
        </div>

        {/* Conferma */}
        <div>
          <label htmlFor="confirmPassword" className="block text-sm text-neutral-300 mb-1">Conferma password</label>
          <div className="relative">
            <input
              id="confirmPassword"
              type={showPwd2 ? "text" : "password"}
              placeholder="Ripeti la password"
              {...register("confirmPassword")}
              aria-invalid={!!errors.confirmPassword}
              className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-3 py-2 pr-16 outline-none focus:border-red-500"
            />
            <button
              type="button"
              onClick={() => setShowPwd2((v) => !v)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-neutral-300 hover:text-white"
            >
              {showPwd2 ? "Nascondi" : "Mostra"}
            </button>
          </div>
          {errors.confirmPassword && <p className="text-sm text-red-400 mt-1">{errors.confirmPassword.message}</p>}
        </div>

        {/* Consensi */}
        <label className="flex items-start gap-2 text-sm text-neutral-300">
          <input type="checkbox" {...register("terms")} className="mt-0.5" />
          <span>
            Accetto i <a href="/termini" className="underline">Termini</a> e l’{" "}
            <a href="/privacy" className="underline">Informativa privacy</a>.
          </span>
        </label>
        {errors.terms && <p className="text-sm text-red-400">{errors.terms.message}</p>}

        <label className="flex items-start gap-2 text-sm text-neutral-300">
          <input type="checkbox" {...register("marketing")} className="mt-0.5" />
          <span>Voglio ricevere aggiornamenti su eventi e playtest.</span>
        </label>

        {/* campi nascosti */}
        <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register("website")} />
        <input type="hidden" {...register("context")} />

        {/* CTA: Crea account + Continua con Google (affiancati) */}
        <div className="flex flex-col sm:flex-row gap-2 pt-2 justify-center">
          <button
            type="submit"
            disabled={isSubmitting}
            className="sm:w-auto w-full inline-flex items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-white font-medium hover:bg-red-500 disabled:opacity-50"
          >
            {isSubmitting ? "Invio..." : "Crea account"}
          </button>

          <button
            type="button"
            onClick={() => signIn("google", { callbackUrl: "/iscriviti" })}
            className="sm:w-auto w-full inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-800"
          >
            {/* Icona Google inline */}
            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
              <path fill="#FFC107" d="M43.611 20.083h-1.611V20H24v8h11.303c-1.65 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.158 7.961 3.039l5.657-5.657C34.91 6.092 29.706 4 24 4 12.954 4 4 12.954 4 24s8.954 20 20 20c11.046 0 20-8.954 20-20 0-1.341-.138-2.651-.389-3.917z"/>
              <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 16.377 19.026 14 24 14c3.059 0 5.842 1.158 7.961 3.039l5.657-5.657C34.91 6.092 29.706 4 24 4c-7.438 0-13.82 4.023-17.694 10.691z"/>
              <path fill="#4CAF50" d="M24 44c5.168 0 9.86-1.977 13.409-5.197l-6.199-5.238C29.206 35.725 26.739 36.5 24 36.5c-5.196 0-9.594-3.318-11.246-7.957l-6.58 5.073C9.96 39.594 16.46 44 24 44z"/>
              <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-1.186 3.344-3.834 5.833-7.303 5.833 0 0 8.333 0 0 0 3.144 0 5.99-1.125 8.17-2.966l6.199 5.238C39.49 38.888 32.946 42 24 42c-9.04 0-16.597-5.486-19.827-13.333l6.58-5.073C12.406 33.182 18.804 36.5 24 36.5c5.223 0 9.653-3.343 11.303-8h8.308z"/>
            </svg>
            Continua con Google
          </button>
        </div>

        {status === "ok" && <p className="text-sm text-green-400 text-center">Account creato! Controlla la tua email.</p>}
        {status === "error" && <p className="text-sm text-red-400 text-center">Errore di invio. Riprova tra poco.</p>}
      </form>
    </div>
  );
}
