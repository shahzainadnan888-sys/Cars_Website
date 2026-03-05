"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { Checkbox } from "../components/Checkbox";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const { login } = useAuth();
  const router = useRouter();
  const { addToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      addToast("Please enter email and password.", "error");
      return;
    }
    login({
      name: email.split("@")[0],
      email,
    });
    addToast("Welcome back! You are now logged in.", "success");
    router.push("/");
  };

  return (
    <div className="page-enter-active min-h-screen flex items-center justify-center py-12 px-4 bg-[var(--background)]">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border-2 border-[var(--border)] bg-[var(--card)] shadow-premium overflow-hidden">
          <div className="p-8 md:p-10">
            <div className="text-center mb-8">
              <Link href="/" className="inline-block mb-6">
                <Image src="/logo.png" alt="SSA Motors" width={140} height={48} className="h-12 w-auto mx-auto object-contain" />
              </Link>
              <h1 className="text-2xl font-bold text-[var(--text)]">Welcome back</h1>
              <p className="text-[var(--text-muted)] mt-1">Sign in to your account</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-[var(--text)] mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border-2 border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20 transition-all"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[var(--text)] mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border-2 border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20 transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
              <Checkbox label="Remember Me" checked={remember} onChange={setRemember} id="remember" />
              <button
                type="submit"
                className="w-full rounded-xl bg-[var(--accent)] py-4 font-semibold text-white btn-glow hover:opacity-95 transition-all"
              >
                Sign in
              </button>
            </form>
            <p className="mt-6 text-center text-sm text-[var(--text-muted)]">
              Don&apos;t have an account?{" "}
              <Link href="/register" className="font-semibold text-[var(--accent)] hover:underline">
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
