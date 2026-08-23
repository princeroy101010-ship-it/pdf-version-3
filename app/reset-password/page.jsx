"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { FileText, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { resetPassword } from "@/lib/auth";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageThemeSync } from "@/context/theme-context";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);
    try {
      await resetPassword(token, password);
      setSuccess(true);
      setTimeout(() => router.push("/sign-in"), 2000);
    } catch (err) {
      setError(err.data?.detail || err.data?.token?.[0] || err.message || "Reset failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <span className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-[#D24726]">
              <FileText className="size-6 text-white" strokeWidth={2.5} />
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-[#1a1a1a]">
              Set a new password
            </h1>
            <p className="mt-2 text-[15px] text-[#666]">
              Enter your new password below
            </p>
          </div>

          {success ? (
            <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-center">
              <CheckCircle2 className="mx-auto mb-3 size-12 text-green-600" />
              <p className="text-[15px] font-semibold text-[#1a1a1a]">
                Password reset successfully!
              </p>
              <p className="mt-1 text-[14px] text-[#666]">
                Redirecting you to sign in…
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
                  New password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                  autoFocus
                  placeholder="At least 8 characters"
                  className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-3 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">
                  Confirm new password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={8}
                  placeholder="Re-enter your password"
                  className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-3 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D24726] py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-[#b83d1f] disabled:opacity-70"
              >
                {loading && <Loader2 className="size-4 animate-spin" />}
                {loading ? "Resetting…" : "Reset Password"}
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
                          <PageThemeSync theme={THEME} />
      
      <SiteFooter />
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><Loader2 className="size-8 animate-spin text-[#D24726]" /></div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}
