"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { FileText, Loader2, AlertCircle, CheckCircle2, Send } from "lucide-react";
import { verifyEmail, resendVerification } from "@/lib/auth";
import { useAuth } from "@/context/auth-context";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageThemeSync } from "@/context/theme-context";

function VerifyEmailForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const { user, refreshUser } = useAuth();
  const [otp, setOtp] = useState(token);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await verifyEmail(otp);
      setSuccess(true);
      if (user) await refreshUser();
      setTimeout(() => router.push("/dashboard"), 2000);
    } catch (err) {
      setError(err.data?.detail || err.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    setError(null);
    setResending(true);
    try {
      await resendVerification();
      setError("Verification email sent. Check your inbox.");
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to resend");
    } finally {
      setResending(false);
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
              Verify your email
            </h1>
            <p className="mt-2 text-[15px] text-[#666]">
              Enter the verification code sent to your email
            </p>
          </div>

          {success ? (
            <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-center">
              <CheckCircle2 className="mx-auto mb-3 size-12 text-green-600" />
              <p className="text-[15px] font-semibold text-[#1a1a1a]">
                Email verified successfully!
              </p>
              <p className="mt-1 text-[14px] text-[#666]">
                Redirecting you to your dashboard…
              </p>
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
                  Verification code
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  required
                  autoFocus
                  placeholder="Enter code from your email"
                  className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-3 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D24726] py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-[#b83d1f] disabled:opacity-70"
              >
                {loading && <Loader2 className="size-4 animate-spin" />}
                {loading ? "Verifying…" : "Verify Email"}
              </button>

              <button
                type="button"
                onClick={handleResend}
                disabled={resending}
                className="flex w-full items-center justify-center gap-2 text-[14px] font-medium text-[#D24726] hover:underline disabled:opacity-70"
              >
                {resending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Send className="size-4" />
                )}
                {resending ? "Sending…" : "Resend verification email"}
              </button>
            </form>
          )}

          <p className="mt-6 text-center text-[14px] text-[#666]">
            <Link href="/sign-in" className="font-semibold text-[#D24726] hover:underline">
              Back to sign in
            </Link>
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><Loader2 className="size-8 animate-spin text-[#D24726]" /></div>}>
      <VerifyEmailForm />
    </Suspense>
  );
}
