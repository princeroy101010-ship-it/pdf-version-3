"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  KeyRound,
  Mail,
  Monitor,
  Trash2,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ShieldAlert,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";
import {
  changePassword,
  changeEmail,
  getSessions,
  revokeSession,
  revokeAllSessions,
  deleteAccount,
  getMyAuditLogs,
} from "@/lib/auth";

export default function DashboardSettingsPage() {
  const { user, logout, refreshUser } = useAuth();
  const router = useRouter();

  // Password change
  const [pwForm, setPwForm] = useState({ old_password: "", new_password: "", confirm: "" });
  const [pwLoading, setPwLoading] = useState(false);

  // Email change
  const [emailForm, setEmailForm] = useState({ new_email: "", password: "" });
  const [emailLoading, setEmailLoading] = useState(false);

  // Sessions
  const [sessions, setSessions] = useState([]);
  const [sessionsLoading, setSessionsLoading] = useState(true);

  // Audit logs
  const [auditLogs, setAuditLogs] = useState([]);

  // General UI
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // Delete account
  const [showDelete, setShowDelete] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    loadSessions();
    loadAuditLogs();
  }, []);

  async function loadSessions() {
    setSessionsLoading(true);
    try {
      const data = await getSessions();
      setSessions(Array.isArray(data) ? data : data?.results || []);
    } catch {
      setSessions([]);
    } finally {
      setSessionsLoading(false);
    }
  }

  async function loadAuditLogs() {
    try {
      const data = await getMyAuditLogs();
      setAuditLogs(Array.isArray(data) ? data : data?.results || []);
    } catch {
      setAuditLogs([]);
    }
  }

  function flash(msg) {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  }

  // ── Password change ──────────────────────────────────────────────────
  async function handleChangePassword(e) {
    e.preventDefault();
    setError(null);
    if (pwForm.new_password !== pwForm.confirm) {
      setError("New passwords do not match");
      return;
    }
    if (pwForm.new_password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    setPwLoading(true);
    try {
      await changePassword(pwForm.old_password, pwForm.new_password);
      setPwForm({ old_password: "", new_password: "", confirm: "" });
      flash("Password changed successfully");
    } catch (err) {
      setError(err.data?.detail || err.data?.old_password?.[0] || err.message || "Failed to change password");
    } finally {
      setPwLoading(false);
    }
  }

  // ── Email change ─────────────────────────────────────────────────────
  async function handleChangeEmail(e) {
    e.preventDefault();
    setError(null);
    setEmailLoading(true);
    try {
      await changeEmail(emailForm.new_email, emailForm.password);
      setEmailForm({ new_email: "", password: "" });
      flash("Email change requested. Check your new email to confirm.");
    } catch (err) {
      setError(err.data?.detail || err.data?.new_email?.[0] || err.message || "Failed to change email");
    } finally {
      setEmailLoading(false);
    }
  }

  // ── Sessions ─────────────────────────────────────────────────────────
  async function handleRevokeSession(sessionId) {
    setError(null);
    try {
      await revokeSession(sessionId);
      flash("Session revoked");
      loadSessions();
    } catch (err) {
      setError(err.message || "Failed to revoke session");
    }
  }

  async function handleRevokeAllSessions() {
    setError(null);
    try {
      await revokeAllSessions();
      flash("All other sessions revoked");
      loadSessions();
    } catch (err) {
      setError(err.message || "Failed to revoke sessions");
    }
  }

  // ── Delete account ──────────────────────────────────────────────────
  async function handleDeleteAccount() {
    setDeleteLoading(true);
    try {
      await deleteAccount();
      await logout();
      router.push("/");
    } catch (err) {
      setError(err.message || "Failed to delete account");
    } finally {
      setDeleteLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1a1a1a]">Settings</h1>
        <p className="mt-1 text-[15px] text-[#666]">
          Manage your security, email, sessions, and account.
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
          <AlertCircle className="size-4 shrink-0" />
          {error}
        </div>
      )}
      {successMsg && (
        <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-[14px] text-green-700">
          <CheckCircle2 className="size-4 shrink-0" />
          {successMsg}
        </div>
      )}

      {/* Change Password */}
      <form onSubmit={handleChangePassword} className="rounded-xl border border-[#e5e5e5] bg-white p-6">
        <h2 className="mb-4 flex items-center gap-2 text-[16px] font-bold text-[#1a1a1a]">
          <KeyRound className="size-4 text-[#D24726]" />
          Change Password
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">Current password</label>
            <input
              type="password"
              value={pwForm.old_password}
              onChange={(e) => setPwForm((p) => ({ ...p, old_password: e.target.value }))}
              required
              className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">New password</label>
            <input
              type="password"
              value={pwForm.new_password}
              onChange={(e) => setPwForm((p) => ({ ...p, new_password: e.target.value }))}
              required
              minLength={8}
              className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">Confirm new password</label>
            <input
              type="password"
              value={pwForm.confirm}
              onChange={(e) => setPwForm((p) => ({ ...p, confirm: e.target.value }))}
              required
              minLength={8}
              className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={pwLoading}
          className="mt-4 flex items-center gap-2 rounded-full bg-[#D24726] px-5 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-[#b83d1f] disabled:opacity-70"
        >
          {pwLoading && <Loader2 className="size-4 animate-spin" />}
          {pwLoading ? "Changing…" : "Change Password"}
        </button>
      </form>

      {/* Change Email */}
      <form onSubmit={handleChangeEmail} className="rounded-xl border border-[#e5e5e5] bg-white p-6">
        <h2 className="mb-4 flex items-center gap-2 text-[16px] font-bold text-[#1a1a1a]">
          <Mail className="size-4 text-[#D24726]" />
          Change Email Address
        </h2>
        <p className="mb-3 text-[14px] text-[#666]">
          Current: <span className="font-medium text-[#1a1a1a]">{user?.email}</span>
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">New email</label>
            <input
              type="email"
              value={emailForm.new_email}
              onChange={(e) => setEmailForm((p) => ({ ...p, new_email: e.target.value }))}
              required
              placeholder="new@example.com"
              className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">Confirm password</label>
            <input
              type="password"
              value={emailForm.password}
              onChange={(e) => setEmailForm((p) => ({ ...p, password: e.target.value }))}
              required
              placeholder="Enter your password"
              className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={emailLoading}
          className="mt-4 flex items-center gap-2 rounded-full bg-[#D24726] px-5 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-[#b83d1f] disabled:opacity-70"
        >
          {emailLoading && <Loader2 className="size-4 animate-spin" />}
          {emailLoading ? "Sending…" : "Request Email Change"}
        </button>
      </form>

      {/* Sessions */}
      <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-[16px] font-bold text-[#1a1a1a]">
            <Monitor className="size-4 text-[#D24726]" />
            Active Sessions
          </h2>
          <button
            onClick={handleRevokeAllSessions}
            className="rounded-full border border-[#e5e5e5] px-3 py-1.5 text-[13px] font-medium text-[#666] transition-colors hover:border-red-300 hover:text-red-600"
          >
            Revoke all others
          </button>
        </div>
        {sessionsLoading ? (
          <div className="flex justify-center py-4">
            <Loader2 className="size-5 animate-spin text-[#D24726]" />
          </div>
        ) : sessions.length === 0 ? (
          <p className="text-[14px] text-[#888]">No active sessions found.</p>
        ) : (
          <div className="space-y-2">
            {sessions.map((s) => (
              <div
                key={s.id || s.session_key}
                className="flex items-center justify-between rounded-lg border border-[#e5e5e5] px-4 py-3"
              >
                <div>
                  <p className="text-[14px] font-medium text-[#1a1a1a]">
                    {s.device || s.user_agent || "Unknown device"}
                  </p>
                  <p className="text-[12px] text-[#888]">
                    {s.ip_address || s.last_ip || "Unknown IP"} ·{" "}
                    {s.last_activity || s.last_seen || s.created_at || ""}
                  </p>
                </div>
                <button
                  onClick={() => handleRevokeSession(s.id || s.session_key)}
                  className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium text-[#666] transition-colors hover:bg-red-50 hover:text-red-600"
                >
                  <LogOut className="size-3.5" />
                  Revoke
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Audit Logs */}
      {auditLogs.length > 0 && (
        <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
          <h2 className="mb-4 flex items-center gap-2 text-[16px] font-bold text-[#1a1a1a]">
            <ShieldAlert className="size-4 text-[#D24726]" />
            Recent Activity
          </h2>
          <div className="space-y-2">
            {auditLogs.slice(0, 10).map((log, i) => (
              <div key={log.id || i} className="flex items-center justify-between border-b border-[#f0f0f0] py-2 last:border-0">
                <span className="text-[14px] text-[#333]">{log.action || log.event || "Activity"}</span>
                <span className="text-[12px] text-[#888]">
                  {log.created_at || log.timestamp || ""}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Danger Zone — Delete Account */}
      <div className="rounded-xl border border-red-200 bg-white p-6">
        <h2 className="mb-2 flex items-center gap-2 text-[16px] font-bold text-red-700">
          <Trash2 className="size-4" />
          Delete Account
        </h2>
        <p className="mb-4 text-[14px] text-[#666]">
          Permanently delete your account and all associated data. This action cannot be undone.
        </p>
        {!showDelete ? (
          <button
            onClick={() => setShowDelete(true)}
            className="rounded-full border border-red-300 px-5 py-2.5 text-[14px] font-semibold text-red-600 transition-colors hover:bg-red-50"
          >
            Delete My Account
          </button>
        ) : (
          <div className="space-y-3">
            <div className="rounded-lg bg-red-50 px-4 py-3 text-[14px] text-red-700">
              Are you absolutely sure? This will permanently erase your account, files, and history.
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleDeleteAccount}
                disabled={deleteLoading}
                className="flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-red-700 disabled:opacity-70"
              >
                {deleteLoading && <Loader2 className="size-4 animate-spin" />}
                {deleteLoading ? "Deleting…" : "Yes, delete forever"}
              </button>
              <button
                onClick={() => setShowDelete(false)}
                className="rounded-full border border-[#e5e5e5] px-5 py-2.5 text-[14px] font-semibold text-[#333] transition-colors hover:border-[#ccc]"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
