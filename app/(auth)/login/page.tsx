"use client";

import { useActionState } from "react";
import { loginAction } from "./actions";
import { ThemeToggle } from "@/components/ThemeToggle";

const initialState = { error: "" };

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(
    async (_prev: typeof initialState, formData: FormData) => {
      const result = await loginAction(formData);
      return result ?? initialState;
    },
    initialState
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-th-bg text-th-ink p-4 relative">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-sm bg-th-card border border-th-border overflow-hidden">
        {/* Crisp Blaugrana kit stripe — visible only in .viscabarca mode */}
        <div className="barca-kit-stripe hidden h-[3px] w-full" aria-hidden="true">
          <span className="flex-1 bg-[#004D98]" />
          <span className="flex-1 bg-[#A50044]" />
          <span className="w-12 bg-[#EDBB00]" />
        </div>

        <div className="p-8">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="inline-flex items-center justify-center w-7 h-7 bg-th-btn text-th-btn-ink text-xs font-display font-extrabold">
              DR
            </span>
            <h1 className="font-display text-2xl font-extrabold uppercase tracking-tight text-th-ink">
              Admin Login
            </h1>
          </div>
          <p className="text-th-muted text-sm mb-6">Masuk untuk mengelola portofolio</p>

          <form action={formAction} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-th-muted mb-1.5">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="w-full px-4 py-2.5 bg-th-soft border border-th-border text-th-ink placeholder:text-th-muted focus:outline-none focus:border-th-ink transition-colors text-sm"
                placeholder="admin@portofolio.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-th-muted mb-1.5">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="w-full px-4 py-2.5 bg-th-soft border border-th-border text-th-ink placeholder:text-th-muted focus:outline-none focus:border-th-ink transition-colors text-sm"
                placeholder="••••••••"
              />
            </div>

            {state?.error && (
              <p className="text-[#d30005] text-sm font-medium">{state.error}</p>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="w-full h-11 rounded-full bg-th-btn text-th-btn-ink hover:opacity-85 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm transition-opacity"
            >
              {isPending ? "Memproses..." : "Masuk"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
