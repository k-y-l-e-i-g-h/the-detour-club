"use client";

import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { StreetSign } from "@/components/arcade/StreetSign";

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
      setError("WRONG PASSWORD. TRY AGAIN.");
      return;
    }
    router.replace(next);
    router.refresh();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="w-full max-w-md border-4 border-asphalt bg-white p-6 shadow-[8px_8px_0_#087443] md:p-8"
    >
      <StreetSign tone="yellow">MEMBERS ONLY-ISH</StreetSign>
      <h1 className="mt-4 font-display text-3xl leading-none text-sign">
        THE DETOUR CLUB
      </h1>
      <p className="mt-3 text-sm text-asphalt/70">
        Enter the password from your gift card to get in.
      </p>
      <label className="mt-6 block space-y-2">
        <span className="label-caps">Password</span>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border-4 border-asphalt bg-concrete px-3 py-3 font-mono outline-none focus:bg-taxi/40"
          autoFocus
          required
        />
      </label>
      {error ? (
        <p className="mt-3 font-pixel text-[9px] text-traffic">{error}</p>
      ) : null}
      <button type="submit" className="btn-primary mt-5 w-full" disabled={loading}>
        {loading ? "CHECKING…" : "LET ME IN →"}
      </button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-[linear-gradient(90deg,#087443_0_12px,transparent_12px),linear-gradient(#087443_0_12px,transparent_12px)] bg-[length:48px_48px] px-4 py-12">
      <Suspense
        fallback={
          <div className="font-pixel text-[10px] text-asphalt/50">LOADING…</div>
        }
      >
        <LoginForm />
      </Suspense>
    </div>
  );
}
