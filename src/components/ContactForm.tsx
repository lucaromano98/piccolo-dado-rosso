"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  name: z.string().min(2, "Almeno 2 caratteri").max(80),
  email: z.string().email("Email non valida"),
  message: z.string().min(10, "Scrivi almeno 10 caratteri").max(2000),
  consent: z.boolean().refine((v) => v === true, { message: "Richiesto" }),
  website: z.string().max(0).optional(), // honeypot
  context: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

export default function ContactForm({ context }: { context?: string }) {
  const [status, setStatus] = useState<"idle"|"ok"|"error">("idle");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<FormData>({
      resolver: zodResolver(schema),
      defaultValues: { name: "", email: "", message: "", consent: false, website: "", context },
    });

  const onSubmit = async (data: FormData) => {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("ok");
      reset({ name: "", email: "", message: "", consent: false, website: "", context });
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 max-w-lg">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="name" className="block text-sm text-neutral-300 mb-1">Nome</label>
          <input id="name" {...register("name")} className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-3 py-2 outline-none focus:border-red-500" />
          {errors.name && <p className="text-sm text-red-400 mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm text-neutral-300 mb-1">Email</label>
          <input id="email" type="email" {...register("email")} className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-3 py-2 outline-none focus:border-red-500" />
          {errors.email && <p className="text-sm text-red-400 mt-1">{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm text-neutral-300 mb-1">Messaggio</label>
        <textarea id="message" rows={5} {...register("message")} className="w-full rounded-lg bg-neutral-900 border border-neutral-700 px-3 py-2 outline-none focus:border-red-500" />
        {errors.message && <p className="text-sm text-red-400 mt-1">{errors.message.message}</p>}
      </div>

      {/* hidden fields */}
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register("website")} />
      <input type="hidden" {...register("context")} />

      <label className="flex items-start gap-2 text-sm text-neutral-300">
        <input type="checkbox" {...register("consent")} className="mt-0.5" />
        <span>
          Acconsento al trattamento dati secondo l’{" "}
          <a href="/privacy" className="underline">Informativa privacy</a>.
        </span>
      </label>
      {errors.consent && <p className="text-sm text-red-400">{errors.consent.message}</p>}

      <div className="flex gap-2 pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-white font-medium hover:bg-red-500 disabled:opacity-50"
        >
          {isSubmitting ? "Invio..." : "Invia"}
        </button>
        {status === "ok" && <span className="text-sm text-green-400 self-center">Messaggio inviato!</span>}
        {status === "error" && <span className="text-sm text-red-400 self-center">Errore. Riprova.</span>}
      </div>
    </form>
  );
}
