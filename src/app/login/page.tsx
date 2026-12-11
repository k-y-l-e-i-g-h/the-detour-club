"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { StampLabel } from "@/components/collage/StampLabel";
import { Suspense } from "react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/";
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setLoading(false);
    if (!res.ok) {
      setError("That's not it. Try again.");
      return;
    }
    router.replace(next);
    router.refresh();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="w-full max-w-md border-2 border-ink/15 bg-paper p-6 shadow-[8px_10px_0_rgba(52,79,67,0.18)] md:p-8"
    >
      <StampLabel variant="forest">Members only-ish</StampLabel>
      <h1 className="mt-4 font-serif text-4xl leading-none">the detour club.</h1>
      <p className="mt-3 text-sm text-ink/70">
        Enter the password from your gift card to get in.
      </p>
      <label className="mt-6 block space-y-2">
        <span className="label-caps">Password</span>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border-2 border-ink/20 bg-sand/30 px-3 py-3 outline-none focus:border-forest"
          autoFocus
          required
        />
      </label>
      {error ? <p className="mt-3 text-sm text-coral">{error}</p> : null}
      <button type="submit" className="btn-primary mt-5 w-full" disabled={loading}>
        {loading ? "Checking…" : "Let me in"}
      </button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-12">
      <Suspense fallback={<div className="text-ink/50">Loading…</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
