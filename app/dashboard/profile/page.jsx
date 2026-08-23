"use client";

import { useEffect, useState } from "react";
import {
  User,
  Loader2,
  AlertCircle,
  Camera,
  Trash2,
  Building2,
  Save,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";
import {
  getExtendedProfile,
  updateProfile,
  updateExtendedProfile,
  uploadAvatar,
  deleteAvatar,
} from "@/lib/auth";

export default function DashboardProfilePage() {
  const { user, refreshUser } = useAuth();
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
  });
  const [extended, setExtended] = useState({
    bio: "",
    company: "",
    job_title: "",
    phone: "",
    website: "",
  });
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingExtended, setSavingExtended] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    setLoading(true);
    try {
      // Load extended profile (profile is already in auth context)
      if (user) {
        setForm({
          first_name: user.first_name || "",
          last_name: user.last_name || "",
        });
        setAvatarUrl(user.avatar || user.avatar_url || null);
      }

      const ext = await getExtendedProfile().catch(() => null);
      if (ext) {
        setExtended({
          bio: ext.bio || "",
          company: ext.company || "",
          job_title: ext.job_title || "",
          phone: ext.phone || "",
          website: ext.website || "",
        });
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveProfile(e) {
    e.preventDefault();
    setSavingProfile(true);
    setError(null);
    setSuccessMsg(null);
    try {
      await updateProfile(form);
      await refreshUser();
      setSuccessMsg("Profile updated successfully");
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to update profile");
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleSaveExtended(e) {
    e.preventDefault();
    setSavingExtended(true);
    setError(null);
    setSuccessMsg(null);
    try {
      await updateExtendedProfile(extended);
      setSuccessMsg("Extended profile saved");
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to save extended profile");
    } finally {
      setSavingExtended(false);
    }
  }

  async function handleAvatarUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    setError(null);
    try {
      await uploadAvatar(file);
      await refreshUser();
      // Update avatar URL from refreshed user
      const refreshed = await refreshUser();
      setAvatarUrl(refreshed?.avatar || refreshed?.avatar_url || null);
      setSuccessMsg("Avatar updated");
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to upload avatar");
    } finally {
      setUploadingAvatar(false);
    }
  }

  async function handleAvatarDelete() {
    setUploadingAvatar(true);
    setError(null);
    try {
      await deleteAvatar();
      await refreshUser();
      setAvatarUrl(null);
      setSuccessMsg("Avatar removed");
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to delete avatar");
    } finally {
      setUploadingAvatar(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="size-6 animate-spin text-[#D24726]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1a1a1a]">Profile</h1>
        <p className="mt-1 text-[15px] text-[#666]">
          Manage your personal information and avatar.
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

      {/* Avatar section */}
      <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
        <h2 className="mb-4 text-[16px] font-bold text-[#1a1a1a]">Avatar</h2>
        <div className="flex items-center gap-5">
          <div className="relative">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt="Avatar"
                className="size-20 rounded-full object-cover border border-[#e5e5e5]"
              />
            ) : (
              <div className="flex size-20 items-center justify-center rounded-full bg-[#FDF0EC] text-[24px] font-bold text-[#D24726]">
                {(form.first_name?.[0] || user?.email?.[0] || "U").toUpperCase()}
              </div>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D24726] px-4 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[#b83d1f]">
              {uploadingAvatar ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Camera className="size-4" />
              )}
              {uploadingAvatar ? "Uploading…" : "Upload new"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarUpload}
                disabled={uploadingAvatar}
              />
            </label>
            {avatarUrl && (
              <button
                onClick={handleAvatarDelete}
                disabled={uploadingAvatar}
                className="inline-flex items-center gap-2 rounded-full border border-[#e5e5e5] px-4 py-2 text-[14px] font-medium text-[#666] transition-colors hover:border-red-300 hover:text-red-600"
              >
                <Trash2 className="size-4" />
                Remove
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Basic profile */}
      <form onSubmit={handleSaveProfile} className="rounded-xl border border-[#e5e5e5] bg-white p-6">
        <h2 className="mb-4 text-[16px] font-bold text-[#1a1a1a]">Basic Information</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">First name</label>
            <input
              type="text"
              value={form.first_name}
              onChange={(e) => setForm((p) => ({ ...p, first_name: e.target.value }))}
              className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">Last name</label>
            <input
              type="text"
              value={form.last_name}
              onChange={(e) => setForm((p) => ({ ...p, last_name: e.target.value }))}
              className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">Email</label>
            <input
              type="email"
              value={user?.email || ""}
              disabled
              className="w-full rounded-lg border border-[#e5e5e5] bg-[#f8f8f8] px-4 py-2.5 text-[15px] text-[#888] outline-none"
            />
            <p className="mt-1 text-[12px] text-[#888]">Email can be changed in Settings</p>
          </div>
        </div>
        <button
          type="submit"
          disabled={savingProfile}
          className="mt-5 flex items-center gap-2 rounded-full bg-[#D24726] px-5 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-[#b83d1f] disabled:opacity-70"
        >
          {savingProfile ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
          {savingProfile ? "Saving…" : "Save Changes"}
        </button>
      </form>

      {/* Extended profile */}
      <form onSubmit={handleSaveExtended} className="rounded-xl border border-[#e5e5e5] bg-white p-6">
        <h2 className="mb-4 flex items-center gap-2 text-[16px] font-bold text-[#1a1a1a]">
          <Building2 className="size-4 text-[#D24726]" />
          Extended Profile
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">Company</label>
            <input
              type="text"
              value={extended.company}
              onChange={(e) => setExtended((p) => ({ ...p, company: e.target.value }))}
              placeholder="Your company name"
              className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">Job title</label>
            <input
              type="text"
              value={extended.job_title}
              onChange={(e) => setExtended((p) => ({ ...p, job_title: e.target.value }))}
              placeholder="Your role"
              className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">Phone</label>
            <input
              type="tel"
              value={extended.phone}
              onChange={(e) => setExtended((p) => ({ ...p, phone: e.target.value }))}
              placeholder="+1 555 000 0000"
              className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">Website</label>
            <input
              type="url"
              value={extended.website}
              onChange={(e) => setExtended((p) => ({ ...p, website: e.target.value }))}
              placeholder="https://example.com"
              className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">Bio</label>
            <textarea
              value={extended.bio}
              onChange={(e) => setExtended((p) => ({ ...p, bio: e.target.value }))}
              rows={3}
              placeholder="Tell us about yourself"
              className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={savingExtended}
          className="mt-5 flex items-center gap-2 rounded-full bg-[#D24726] px-5 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-[#b83d1f] disabled:opacity-70"
        >
          {savingExtended ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
          {savingExtended ? "Saving…" : "Save Extended Profile"}
        </button>
      </form>
    </div>
  );
}
