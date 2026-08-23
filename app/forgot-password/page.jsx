"use client";

import { useState } from "react";
import Link from "next/link";
import { FileText, Loader2, AlertCircle, MailCheck } from "lucide-react";
import { forgotPassword } from "@/lib/auth";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageThemeSync } from "@/context/theme-context";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await forgotPassword(email);
      setSent(true);
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to send reset email");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
                <PageThemeSync theme={THEME} />
      
      <main className="flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <span className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-[#D24726]">
              <FileText className="size-6 text-white" strokeWidth={2.5} />
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-[#1a1a1a]">
              Reset your password
            </h1>
            <p className="mt-2 text-[15px] text-[#666]">
              Enter your email and we&apos;ll send you a reset link
            </p>
          </div>

          {sent ? (
            <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-center">
              <MailCheck className="mx-auto mb-3 size-12 text-green-600" />
              <p className="text-[15px] font-semibold text-[#1a1a1a]">
                Check your inbox
              </p>
              <p className="mt-1 text-[14px] text-[#666]">
                If an account exists for {email}, you&apos;ll receive a password reset link shortly.
              </p>
              <Link
                href="/sign-in"
                className="mt-4 inline-block text-[14px] font-semibold text-[#D24726] hover:underline"
              >
                Back to sign in
              </Link>
            </div>
          ) : (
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

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D24726] py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-[#b83d1f] disabled:opacity-70"
              >
                {loading && <Loader2 className="size-4 animate-spin" />}
                {loading ? "Sending…" : "Send Reset Link"}
              </button>
            </form>
          )}

          <p className="mt-6 text-center text-[14px] text-[#666]">
            Remembered your password?{" "}
            <Link href="/sign-in" className="font-semibold text-[#D24726] hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
