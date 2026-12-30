"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Shield,
  Users,
  KeyRound,
  ScrollText,
  Loader2,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  X,
  Ban,
  UserCheck,
  Trash2,
  RotateCcw,
  Lock,
  Activity,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";
import {
  listUsers,
  getUserDetail,
  suspendUser,
  reactivateUser,
  deleteUser,
  restoreUser,
  changeUserRole,
  forcePasswordReset,
  getUserActivity,
  listRoles,
  listPermissions,
  listAuditLogs,
} from "@/lib/admin";

const TABS = [
  { id: "users", label: "Users", icon: Users },
  { id: "roles", label: "Roles & Permissions", icon: KeyRound },
  { id: "audit", label: "Audit Logs", icon: ScrollText },
];

export default function DashboardAdminPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("users");
  const [authorized, setAuthorized] = useState(false);

  // Check if user is admin/staff
  useEffect(() => {
    if (!loading) {

      if (
        user?.is_staff ||
        user?.is_superuser ||
        user?.role === "admin" ||
        user?.role === "staff"
      ) {
        setAuthorized(true);
      } else {
        setAuthorized(false);
      }
    }
  }, [user, router]);

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Loader2 className="size-6 animate-spin text-[#D24726]" />
      </div>
    );
  }

  if (!authorized) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a1a]">Admin Panel</h1>
          <p className="mt-1 text-[15px] text-[#666]">Administrative controls.</p>
        </div>
        <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center">
          <Shield className="mx-auto mb-3 size-10 text-red-400" />
          <p className="text-[16px] font-semibold text-red-700">Access Denied</p>
          <p className="mt-1 text-[14px] text-red-600">
            You don&apos;t have permission to access the admin panel.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1a1a1a]">Admin Panel</h1>
        <p className="mt-1 text-[15px] text-[#666]">Manage users, roles, and system audit logs.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-lg border border-[#e5e5e5] bg-white p-1">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-[14px] font-medium transition-colors ${
                active ? "bg-[#FDF0EC] text-[#D24726]" : "text-[#666] hover:bg-[#f5f5f5]"
              }`}
            >
              <Icon className="size-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "users" && <UsersTab />}
      {activeTab === "roles" && <RolesTab />}
      {activeTab === "audit" && <AuditTab />}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// USERS TAB
// ═══════════════════════════════════════════════════════════════════════

function UsersTab() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listUsers();
      setUsers(Array.isArray(data) ? data : data?.results || []);
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  function flash(msg) {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 4000);
  }

  function formatDateTime(dateStr) {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function getStatusBadge(user) {
    if (user.is_deleted || user.deleted) {
      return (
        <span className="inline-flex rounded-full bg-gray-200 px-2 py-0.5 text-[12px] font-semibold text-gray-600">
          Deleted
        </span>
      );
    }
    if (user.is_suspended || user.suspended) {
      return (
        <span className="inline-flex rounded-full bg-orange-100 px-2 py-0.5 text-[12px] font-semibold text-orange-700">
          Suspended
        </span>
      );
    }
    return (
      <span className="inline-flex rounded-full bg-green-100 px-2 py-0.5 text-[12px] font-semibold text-green-700">
        Active
      </span>
    );
  }

  async function handleAction(userId, action, successText) {
    setActionLoading(`${action}-${userId}`);
    setError(null);
    try {
      if (action === "suspend") await suspendUser(userId);
      else if (action === "reactivate") await reactivateUser(userId);
      else if (action === "delete") await deleteUser(userId);
      else if (action === "restore") await restoreUser(userId);
      else if (action === "force-reset") await forcePasswordReset(userId);
      flash(successText);
      await loadUsers();
      if (selectedUser) {
        try {
          const detail = await getUserDetail(userId);
          setSelectedUser(detail);
        } catch {
          // ignore detail refresh error
        }
      }
    } catch (err) {
      setError(err.data?.detail || err.message || `Failed to ${action} user`);
    } finally {
      setActionLoading(null);
    }
  }

  async function handleRoleChange(userId, newRole) {
    setActionLoading(`role-${userId}`);
    setError(null);
    try {
      await changeUserRole(userId, { role: newRole });
      flash("User role updated.");
      await loadUsers();
      if (selectedUser) {
        try {
          const detail = await getUserDetail(userId);
          setSelectedUser(detail);
        } catch {
          // ignore
        }
      }
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to change user role");
    } finally {
      setActionLoading(null);
    }
  }

  async function handleViewUser(userId) {
    setSelectedUser({ loading: true });
    try {
      const detail = await getUserDetail(userId);
      setSelectedUser(detail);
    } catch (err) {
      setSelectedUser({ error: err.data?.detail || err.message || "Failed to load user details" });
    }
  }

  const filtered = search
    ? users.filter(
        (u) =>
          (u.email || "").toLowerCase().includes(search.toLowerCase()) ||
          `${u.first_name || ""} ${u.last_name || ""}`.toLowerCase().includes(search.toLowerCase()),
      )
    : users;

  return (
    <div className="space-y-4">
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

      <div className="flex items-center justify-between gap-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users…"
          className="w-full max-w-xs rounded-lg border border-[#e5e5e5] bg-white px-4 py-2 text-[14px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
        />
        <button
          onClick={loadUsers}
          className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#e5e5e5] px-3 py-2 text-[13px] font-medium text-[#666] transition-colors hover:border-[#D24726] hover:text-[#D24726]"
        >
          <RefreshCw className="size-3.5" />
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="size-6 animate-spin text-[#D24726]" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-[#e5e5e5] bg-white p-12 text-center">
          <Users className="mx-auto mb-3 size-12 text-[#ddd]" />
          <p className="text-[16px] font-semibold text-[#333]">No users found</p>
          <p className="mt-1 text-[14px] text-[#888]">
            {search ? "Try a different search." : "No users registered yet."}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#e5e5e5] bg-white">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#e5e5e5] bg-[#f8f8f8]">
                <th className="px-4 py-3 text-left text-[13px] font-semibold text-[#666]">User</th>
                <th className="hidden px-4 py-3 text-left text-[13px] font-semibold text-[#666] sm:table-cell">
                  Role
                </th>
                <th className="hidden px-4 py-3 text-left text-[13px] font-semibold text-[#666] md:table-cell">
                  Status
                </th>
                <th className="hidden px-4 py-3 text-left text-[13px] font-semibold text-[#666] lg:table-cell">
                  Joined
                </th>
                <th className="px-4 py-3 text-right text-[13px] font-semibold text-[#666]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => {
                const isDeleted = u.is_deleted || u.deleted;
                const isSuspended = u.is_suspended || u.suspended;
                return (
                  <tr
                    key={u.id}
                    className="border-b border-[#f0f0f0] text-[14px] last:border-0 hover:bg-[#fafafa]"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#FDF0EC] text-[13px] font-bold text-[#D24726]">
                          {(u.first_name?.[0] || u.email?.[0] || "U").toUpperCase()}
                        </span>
                        <div className="min-w-0">
                          <p className="font-medium text-[#1a1a1a]">
                            {u.first_name ? `${u.first_name} ${u.last_name || ""}`.trim() : u.email}
                          </p>
                          {u.first_name && (
                            <p className="truncate text-[12px] text-[#888]">{u.email}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 sm:table-cell">
                      <select
                        value={u.role || u.user_role || "user"}
                        onChange={(e) => handleRoleChange(u.id, e.target.value)}
                        disabled={actionLoading === `role-${u.id}`}
                        className="rounded-lg border border-[#e5e5e5] bg-white px-2 py-1 text-[13px] text-[#666] outline-none focus:border-[#D24726] disabled:opacity-60"
                      >
                        <option value="user">user</option>
                        <option value="admin">admin</option>
                        <option value="staff">staff</option>
                        <option value="moderator">moderator</option>
                      </select>
                    </td>
                    <td className="hidden px-4 py-3 md:table-cell">{getStatusBadge(u)}</td>
                    <td className="hidden px-4 py-3 text-[#666] lg:table-cell">
                      {formatDateTime(u.date_joined || u.created_date)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleViewUser(u.id)}
                          title="View details"
                          className="rounded-lg p-2 text-[#666] transition-colors hover:bg-[#f5f5f5] hover:text-[#D24726]"
                        >
                          <Activity className="size-4" />
                        </button>
                        {!isDeleted && !isSuspended && (
                          <button
                            onClick={() => handleAction(u.id, "suspend", "User suspended.")}
                            disabled={actionLoading === `suspend-${u.id}`}
                            title="Suspend"
                            className="rounded-lg p-2 text-[#666] transition-colors hover:bg-orange-50 hover:text-orange-600 disabled:opacity-60"
                          >
                            {actionLoading === `suspend-${u.id}` ? (
                              <Loader2 className="size-4 animate-spin" />
                            ) : (
                              <Ban className="size-4" />
                            )}
                          </button>
                        )}
                        {isSuspended && !isDeleted && (
                          <button
                            onClick={() => handleAction(u.id, "reactivate", "User reactivated.")}
                            disabled={actionLoading === `reactivate-${u.id}`}
                            title="Reactivate"
                            className="rounded-lg p-2 text-[#666] transition-colors hover:bg-green-50 hover:text-green-600 disabled:opacity-60"
                          >
                            {actionLoading === `reactivate-${u.id}` ? (
                              <Loader2 className="size-4 animate-spin" />
                            ) : (
                              <UserCheck className="size-4" />
                            )}
                          </button>
                        )}
                        {!isDeleted && (
                          <button
                            onClick={() => {
                              if (confirm("Delete this user? This is a soft-delete.")) {
                                handleAction(u.id, "delete", "User deleted.");
                              }
                            }}
                            disabled={actionLoading === `delete-${u.id}`}
                            title="Delete"
                            className="rounded-lg p-2 text-[#666] transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-60"
                          >
                            {actionLoading === `delete-${u.id}` ? (
                              <Loader2 className="size-4 animate-spin" />
                            ) : (
                              <Trash2 className="size-4" />
                            )}
                          </button>
                        )}
                        {isDeleted && (
                          <button
                            onClick={() => handleAction(u.id, "restore", "User restored.")}
                            disabled={actionLoading === `restore-${u.id}`}
                            title="Restore"
                            className="rounded-lg p-2 text-[#666] transition-colors hover:bg-green-50 hover:text-green-600 disabled:opacity-60"
                          >
                            {actionLoading === `restore-${u.id}` ? (
                              <Loader2 className="size-4 animate-spin" />
                            ) : (
                              <RotateCcw className="size-4" />
                            )}
                          </button>
                        )}
                        <button
                          onClick={() => {
                            if (confirm("Force password reset for this user?")) {
                              handleAction(u.id, "force-reset", "Password reset forced.");
                            }
                          }}
                          disabled={actionLoading === `force-reset-${u.id}`}
                          title="Force password reset"
                          className="rounded-lg p-2 text-[#666] transition-colors hover:bg-[#f5f5f5] hover:text-[#D24726] disabled:opacity-60"
                        >
                          {actionLoading === `force-reset-${u.id}` ? (
                            <Loader2 className="size-4 animate-spin" />
                          ) : (
                            <Lock className="size-4" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* User detail/activity modal */}
      {selectedUser && (
        <UserDetailModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </div>
  );
}

function UserDetailModal({ user, onClose }) {
  const [activity, setActivity] = useState(null);
  const [activityLoading, setActivityLoading] = useState(false);

  useEffect(() => {
    if (user?.id && !user.loading && !user.error) {
      setActivityLoading(true);
      getUserActivity(user.id)
        .then((data) => {
          setActivity(Array.isArray(data) ? data : data?.results || []);
        })
        .catch(() => setActivity([]))
        .finally(() => setActivityLoading(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  function formatDateTime(dateStr) {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl bg-white p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-[18px] font-bold text-[#1a1a1a]">User Details</h3>
          <button onClick={onClose} className="text-[#888] hover:text-[#1a1a1a]">
            <X className="size-5" />
          </button>
        </div>

        {user.loading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="size-6 animate-spin text-[#D24726]" />
          </div>
        ) : user.error ? (
          <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
            <AlertCircle className="size-4 shrink-0" />
            {user.error}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3 border-b border-[#f0f0f0] pb-4">
              <span className="flex size-12 items-center justify-center rounded-full bg-[#FDF0EC] text-[18px] font-bold text-[#D24726]">
                {(user.first_name?.[0] || user.email?.[0] || "U").toUpperCase()}
              </span>
              <div>
                <p className="text-[16px] font-semibold text-[#1a1a1a]">
                  {user.first_name
                    ? `${user.first_name} ${user.last_name || ""}`.trim()
                    : user.email}
                </p>
                <p className="text-[14px] text-[#888]">{user.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <DetailItem label="Role" value={user.role || user.user_role || "user"} />
              <DetailItem
                label="Status"
                value={user.is_suspended ? "Suspended" : user.is_deleted ? "Deleted" : "Active"}
              />
              <DetailItem label="Staff" value={user.is_staff ? "Yes" : "No"} />
              <DetailItem label="Superuser" value={user.is_superuser ? "Yes" : "No"} />
              <DetailItem
                label="Joined"
                value={formatDateTime(user.date_joined || user.created_date)}
              />
              <DetailItem label="Last Login" value={formatDateTime(user.last_login)} />
            </div>

            {/* Activity log */}
            <div>
              <p className="mb-2 text-[14px] font-semibold text-[#333]">Activity Log</p>
              {activityLoading ? (
                <div className="flex items-center gap-2 py-4">
                  <Loader2 className="size-4 animate-spin text-[#D24726]" />
                  <span className="text-[14px] text-[#888]">Loading activity…</span>
                </div>
              ) : activity && activity.length > 0 ? (
                <div className="max-h-48 space-y-1 overflow-y-auto">
                  {activity.map((a, i) => (
                    <div
                      key={a.id || i}
                      className="rounded-lg border border-[#f0f0f0] bg-[#f8f8f8] px-3 py-2"
                    >
                      <p className="text-[13px] font-medium text-[#1a1a1a]">
                        {a.action || a.activity || a.description || "Activity"}
                      </p>
                      <p className="text-[12px] text-[#888]">
                        {formatDateTime(a.created_at || a.created_date || a.timestamp)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[14px] text-[#888]">No activity recorded.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// ROLES & PERMISSIONS TAB
// ═══════════════════════════════════════════════════════════════════════

function RolesTab() {
  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [rolesData, permsData] = await Promise.allSettled([listRoles(), listPermissions()]);
      if (rolesData.status === "fulfilled") {
        const data = rolesData.value;
        setRoles(Array.isArray(data) ? data : data?.results || []);
      }
      if (permsData.status === "fulfilled") {
        const data = permsData.value;
        setPermissions(Array.isArray(data) ? data : data?.results || []);
      }
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to load roles and permissions");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="size-6 animate-spin text-[#D24726]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
        <AlertCircle className="size-4 shrink-0" />
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Roles */}
      <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
        <h2 className="flex items-center gap-2 text-[18px] font-bold text-[#1a1a1a]">
          <KeyRound className="size-5 text-[#D24726]" />
          Roles
        </h2>
        {roles.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed border-[#e5e5e5] bg-[#f8f8f8] px-6 py-8 text-center">
            <KeyRound className="mx-auto size-8 text-[#ccc]" />
            <p className="mt-2 text-[14px] text-[#888]">No roles defined.</p>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {roles.map((role) => (
              <div key={role.id} className="rounded-lg border border-[#f0f0f0] bg-[#f8f8f8] p-4">
                <p className="text-[15px] font-semibold capitalize text-[#1a1a1a]">
                  {role.name || role.role || "Unnamed"}
                </p>
                {role.description && (
                  <p className="mt-1 text-[13px] text-[#888]">{role.description}</p>
                )}
                {role.permissions && Array.isArray(role.permissions) && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {role.permissions.slice(0, 5).map((p, i) => (
                      <span
                        key={i}
                        className="rounded-full bg-[#FDF0EC] px-2 py-0.5 text-[11px] font-medium text-[#D24726]"
                      >
                        {typeof p === "string" ? p : p.name || p.codename || "perm"}
                      </span>
                    ))}
                    {role.permissions.length > 5 && (
                      <span className="text-[11px] text-[#888]">
                        +{role.permissions.length - 5} more
                      </span>
                    )}
                  </div>
                )}
                {role.user_count != null && (
                  <p className="mt-2 text-[12px] text-[#888]">{role.user_count} user(s)</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Permissions */}
      <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
        <h2 className="flex items-center gap-2 text-[18px] font-bold text-[#1a1a1a]">
          <Shield className="size-5 text-[#D24726]" />
          Permissions
        </h2>
        {permissions.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed border-[#e5e5e5] bg-[#f8f8f8] px-6 py-8 text-center">
            <Shield className="mx-auto size-8 text-[#ccc]" />
            <p className="mt-2 text-[14px] text-[#888]">No permissions defined.</p>
          </div>
        ) : (
          <div className="mt-4 flex flex-wrap gap-2">
            {permissions.map((p, i) => (
              <span
                key={p.id || i}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e5e5e5] bg-[#f8f8f8] px-3 py-1.5 text-[13px] font-medium text-[#666]"
              >
                <Shield className="size-3 text-[#D24726]" />
                {p.name || p.codename || p.label || "permission"}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// AUDIT LOGS TAB
// ═══════════════════════════════════════════════════════════════════════

function AuditTab() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadLogs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listAuditLogs();
      setLogs(Array.isArray(data) ? data : data?.results || []);
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to load audit logs");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLogs();
  }, [loadLogs]);

  function formatDateTime(dateStr) {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="size-6 animate-spin text-[#D24726]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
        <AlertCircle className="size-4 shrink-0" />
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-[14px] text-[#888]">{logs.length} audit log entries</p>
        <button
          onClick={loadLogs}
          className="flex items-center gap-1.5 rounded-full border border-[#e5e5e5] px-3 py-2 text-[13px] font-medium text-[#666] transition-colors hover:border-[#D24726] hover:text-[#D24726]"
        >
          <RefreshCw className="size-3.5" />
          Refresh
        </button>
      </div>

      {logs.length === 0 ? (
        <div className="rounded-xl border border-[#e5e5e5] bg-white p-12 text-center">
          <ScrollText className="mx-auto mb-3 size-12 text-[#ddd]" />
          <p className="text-[16px] font-semibold text-[#333]">No audit logs</p>
          <p className="mt-1 text-[14px] text-[#888]">System audit logs will appear here.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {logs.map((log, i) => (
            <div
              key={log.id || i}
              className="flex items-start gap-3 rounded-xl border border-[#e5e5e5] bg-white p-4"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#FDF0EC]">
                <ScrollText className="size-4 text-[#D24726]" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold text-[#1a1a1a]">
                  {log.action || log.event || log.description || "Audit Event"}
                </p>
                {log.user && (
                  <p className="mt-0.5 text-[13px] text-[#888]">
                    By:{" "}
                    {typeof log.user === "string"
                      ? log.user
                      : log.user.email || log.user.name || "—"}
                  </p>
                )}
                {log.details && (
                  <p className="mt-0.5 text-[13px] text-[#666]">
                    {typeof log.details === "string" ? log.details : JSON.stringify(log.details)}
                  </p>
                )}
                <p className="mt-1 text-[12px] text-[#888]">
                  {formatDateTime(log.created_at || log.created_date || log.timestamp)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────

function DetailItem({ label, value }) {
  return (
    <div className="border-b border-[#f0f0f0] pb-2">
      <p className="text-[12px] text-[#888]">{label}</p>
      <p className="text-[14px] font-semibold text-[#1a1a1a]">{value}</p>
    </div>
  );
}
