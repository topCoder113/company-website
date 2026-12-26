"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    void supabase.auth.getSession().then(({ data: { session } }) => {
      if (active && session) router.replace("/admin");
    });

    return () => {
      active = false;
    };
  }, [router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (signInError) throw signInError;
      router.replace("/admin");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Sign in failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Image
            src="/logo.png"
            alt="Nebro Company"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover"
          />
          <span className="font-display font-semibold text-2xl text-white">
            Nebro Company
          </span>
        </div>

        <div className="admin-card p-8">
          <div className="relative h-32 w-full overflow-hidden rounded-xl mb-6">
            <Image
              src="/images/healthcare-laptop.jpg"
              alt="A laptop and stethoscope illustrating healthcare software"
              fill
              sizes="(max-width: 640px) 100vw, 384px"
              className="object-cover"
            />
          </div>
          <h1
            className="font-display font-semibold text-xl mb-1"
            style={{ color: "var(--navy)" }}
          >
            Admin Sign In
          </h1>
          <p className="text-sm mb-6" style={{ color: "var(--grey)" }}>
            Developer, Super Admin, and Staff accounts all sign in here.
          </p>

          <form className="grid gap-4" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="login-email"
                className="font-mono text-xs uppercase tracking-widest"
                style={{ color: "var(--grey)" }}
              >
                Email
              </label>
              <input
                required
                type="email"
                id="login-email"
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full px-4 py-3 rounded-xl border hairline bg-white focus:outline-none focus:ring-2"
                style={{ "--tw-ring-color": "var(--lime)" } as CSSProperties}
              />
            </div>
            <div>
              <label
                htmlFor="login-password"
                className="font-mono text-xs uppercase tracking-widest"
                style={{ color: "var(--grey)" }}
              >
                Password
              </label>
              <input
                required
                type="password"
                id="login-password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-2 w-full px-4 py-3 rounded-xl border hairline bg-white focus:outline-none focus:ring-2"
                style={{ "--tw-ring-color": "var(--lime)" } as CSSProperties}
              />
            </div>
            {error && (
              <p
                role="alert"
                className="text-xs px-3 py-2 rounded-lg"
                style={{ background: "#FEE2E2", color: "#B91C1C" }}
              >
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="font-mono text-sm font-medium px-6 py-3 rounded-full text-white btn-glow-navy disabled:opacity-60"
              style={{ background: "var(--navy)" }}
            >
              {submitting ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-white/40 mt-6">
          No account yet? Ask a Developer or Super Admin to invite you from
          Settings → Roles &amp; Permissions.
        </p>
      </div>
    </div>
  );
}
