"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FileText, Loader2, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageThemeSync } from "@/context/theme-context";

export default function SignInPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      router.push("/dashboard");
    } catch (err) {
      setError(err.data?.detail || err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col ">
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <span className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-[#D24726]">
              <FileText className="size-6 text-white" strokeWidth={2.5} />
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-[#1a1a1a]">
              Welcome back
            </h1>
            <p className="mt-2 text-[15px] text-[#666]">
              Sign in to your PDF Converter account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
                <AlertCircle className="size-4 shrink-0" />
                {error}
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoFocus
                placeholder="you@example.com"
                className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-3 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
              />
            </div>
                    <PageThemeSync theme={THEME} />

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="block text-[14px] font-semibold text-[#333]">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-[13px] font-medium text-[#D24726] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
                className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-3 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D24726] py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-[#b83d1f] disabled:opacity-70"
            >
              {loading && <Loader2 className="size-4 animate-spin" />}
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <p className="mt-6 text-center text-[14px] text-[#666]">
            Don&apos;t have an account?{" "}
            <Link
              href="/sign-up"
              className="font-semibold text-[#D24726] hover:underline"
            >
              Sign up free
            </Link>
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
