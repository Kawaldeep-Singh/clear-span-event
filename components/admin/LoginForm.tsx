"use client";
import { AlertCircle, Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";

export const adminInput = "h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-base text-slate-800 transition placeholder:text-slate-400 focus:border-brand-navy focus:outline-none focus:ring-4 focus:ring-brand-navy/10 sm:text-sm";

export default function LoginForm({ next }: { next: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setLoading(true); setError("");
    const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: data.get("username"), password: data.get("password") }) }).catch(() => null);
    if (response?.ok) { window.location.assign(next); return; }
    const result = await response?.json().catch(() => ({})) as { error?: string } | undefined;
    setError(result?.error || "Could not sign in. Check your connection.");
    setLoading(false);
  }

  return <form onSubmit={submit} className="rounded-2xl bg-white p-6 shadow-[0_30px_80px_rgba(0,0,0,.35)]">
    <label className="block"><span className="mb-1.5 block text-[13px] font-semibold text-brand-midnight">Username</span><input name="username" required autoComplete="username" autoFocus className={adminInput} /></label>
    <label className="mt-4 block"><span className="mb-1.5 block text-[13px] font-semibold text-brand-midnight">Password</span>
      <span className="relative block"><input name="password" type={show ? "text" : "password"} required autoComplete="current-password" className={`${adminInput} pr-11`} />
        <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-1 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-slate-400 hover:text-brand-midnight">{show ? <EyeOff size={17} /> : <Eye size={17} />}</button>
      </span>
    </label>
    {error && <p role="alert" className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700"><AlertCircle size={16} aria-hidden="true" />{error}</p>}
    <button type="submit" disabled={loading} className="btn-primary mt-5 w-full disabled:opacity-80">{loading ? <Loader2 size={17} className="animate-spin" aria-hidden="true" /> : <LogIn size={17} aria-hidden="true" />} Sign in</button>
  </form>;
}
