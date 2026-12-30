"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileText,
  FileCheck2,
  Clock,
  TrendingUp,
  Loader2,
  ArrowRight,
  History,
  Download,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { getDashboardOverview, getConvertedFiles, getDashboardHistory } from "@/lib/dashboard";

export default function DashboardOverview() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [convertedFiles, setConvertedFiles] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([
      getDashboardOverview(),
      getConvertedFiles({ limit: 5 }),
      getDashboardHistory({ limit: 5 }),
    ])
      .then((results) => {
        if (results[0].status === "fulfilled") setStats(results[0].value);
        if (results[1].status === "fulfilled") {
          const data = results[1].value;
          setConvertedFiles(Array.isArray(data) ? data : data?.results || []);
        }
        if (results[2].status === "fulfilled") {
          const data = results[2].value;
          setHistory(Array.isArray(data) ? data : data?.results || []);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const firstName = user?.first_name || user?.email?.split("@")[0] || "there";

  function formatDate(dateStr) {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1a1a1a]">
          Welcome back, {firstName}!
        </h1>
        <p className="mt-1 text-[15px] text-[#666]">
          Here&apos;s a summary of your account activity.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="size-6 animate-spin text-[#D24726]" />
        </div>
      ) : (
        <>
          {/* Stats cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={FileText}
              label="Files Uploaded"
              value={stats?.total_files ?? stats?.files_count ?? "—"}
            />
            <StatCard
              icon={FileCheck2}
              label="Conversions Done"
              value={stats?.total_conversions ?? stats?.conversions_count ?? "—"}
            />
            <StatCard
              icon={Clock}
              label="This Month"
              value={stats?.this_month ?? stats?.monthly_count ?? "—"}
            />
            <StatCard
              icon={TrendingUp}
              label="Plan"
              value={stats?.plan || user?.plan || "Free"}
            />
          </div>

          {/* Quick Actions */}
          <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
            <h2 className="text-[18px] font-bold text-[#1a1a1a]">Quick Actions</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/"
                className="rounded-full bg-[#D24726] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#b83d1f]"
              >
                Convert a File
              </Link>
              <Link
                href="/dashboard/profile"
                className="rounded-full border border-[#e5e5e5] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#333] transition-colors hover:border-[#D24726] hover:text-[#D24726]"
              >
                Edit Profile
              </Link>
              <Link
                href="/dashboard/settings"
                className="rounded-full border border-[#e5e5e5] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#333] transition-colors hover:border-[#D24726] hover:text-[#D24726]"
              >
                Account Settings
              </Link>
            </div>
          </div>

          {/* Converted Files */}
          <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[18px] font-bold text-[#1a1a1a]">Recent Converted Files</h2>
              <Link
                href="/dashboard/files"
                className="flex items-center gap-1 text-[13px] font-medium text-[#D24726] hover:underline"
              >
                View all
                <ArrowRight className="size-3" />
              </Link>
            </div>
            {convertedFiles.length === 0 ? (
              <p className="py-4 text-[14px] text-[#888]">No converted files yet.</p>
            ) : (
              <div className="space-y-2">
                {convertedFiles.map((file) => (
                  <div
                    key={file.id || file.file_id}
                    className="flex items-center justify-between rounded-lg border border-[#f0f0f0] bg-[#f8f8f8] px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex size-8 items-center justify-center rounded-lg bg-[#FDF0EC]">
                        <FileCheck2 className="size-4 text-[#D24726]" />
                      </span>
                      <span className="truncate text-[14px] font-medium text-[#1a1a1a]">
                        {file.output_filename || file.filename || file.name || "Converted file"}
                      </span>
                    </div>
                    <span className="text-[13px] text-[#888]">
                      {formatDate(file.created_at || file.created_date)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent History */}
          <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[18px] font-bold text-[#1a1a1a]">Recent Activity</h2>
              <Link
                href="/dashboard/history"
                className="flex items-center gap-1 text-[13px] font-medium text-[#D24726] hover:underline"
              >
                View all
                <ArrowRight className="size-3" />
              </Link>
            </div>
            {history.length === 0 ? (
              <p className="py-4 text-[14px] text-[#888]">No recent activity.</p>
            ) : (
              <div className="space-y-2">
                {history.map((entry) => (
                  <div
                    key={entry.id || entry.entry_id}
                    className="flex items-center justify-between rounded-lg border border-[#f0f0f0] bg-[#f8f8f8] px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex size-8 items-center justify-center rounded-lg bg-[#FDF0EC]">
                        <History className="size-4 text-[#D24726]" />
                      </span>
                      <span className="text-[14px] font-medium text-[#1a1a1a]">
                        {entry.tool_name || entry.action || entry.description || "Activity"}
                      </span>
                    </div>
                    <span className="text-[13px] text-[#888]">
                      {formatDate(entry.created_at || entry.created_date)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl border border-[#e5e5e5] bg-white p-5">
      <div className="flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-lg bg-[#FDF0EC]">
          <Icon className="size-4 text-[#D24726]" />
        </span>
        <span className="text-[13px] font-medium text-[#888]">{label}</span>
      </div>
      <p className="mt-3 text-2xl font-bold text-[#1a1a1a]">{value}</p>
    </div>
  );
}
