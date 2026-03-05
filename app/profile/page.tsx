"use client";

import React, { useState, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";
import { useToast } from "../context/ToastContext";
import { ProgressBar } from "../components/ProgressBar";

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const router = useRouter();
  const { addToast } = useToast();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar ?? "");
  const fileInputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (!user) {
      router.replace("/login");
      return;
    }
    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone ?? "");
    setAvatarPreview(user.avatar ?? "");
  }, [user, router]);

  const completion = [
    name.trim().length > 0,
    email.trim().length > 0,
    phone.trim().length > 0,
    avatarPreview.length > 0,
  ].filter(Boolean).length;
  const completionPct = Math.round((completion / 4) * 100);

  const handleAvatarClick = () => fileInputRef.current?.click();
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatarPreview(url);
      updateUser({ avatar: url });
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ name, email, phone });
    addToast("Profile saved successfully!", "success");
  };

  if (!user) return null;

  return (
    <div className="page-enter-active min-h-screen py-12">
      <div className="container-custom max-w-2xl">
        <h1 className="text-3xl font-bold text-[var(--text)] mb-8">Profile</h1>
        <form onSubmit={handleSave} className="space-y-6">
          <div className="flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={handleAvatarClick}
              className="relative rounded-full overflow-hidden w-24 h-24 border-2 border-[var(--border)] hover:border-[var(--accent)] transition-colors"
            >
              {avatarPreview ? (
                <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center text-3xl font-bold text-white"
                  style={{ backgroundColor: "var(--accent)" }}
                >
                  {name.charAt(0).toUpperCase() || "?"}
                </div>
              )}
              <span className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 hover:opacity-100 transition-opacity text-white text-sm">
                Change
              </span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text)] mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-[var(--text)]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text)] mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-[var(--text)]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text)] mb-1">Phone</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-[var(--text)]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text)] mb-2">
              Profile completion
            </label>
            <ProgressBar value={completionPct} showLabel className="mb-2" />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-[var(--accent)] py-3 font-medium text-white btn-glow"
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
}
