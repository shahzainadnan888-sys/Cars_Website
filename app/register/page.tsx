"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useToast } from "../context/ToastContext";
import { Checkbox } from "../components/Checkbox";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const router = useRouter();
  const { addToast } = useToast();

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Name is required.";
    if (!email.trim()) e.email = "Email is required.";
    else if (!emailRegex.test(email)) e.email = "Invalid email format.";
    if (!phone.trim()) e.phone = "Phone is required.";
    if (!password) e.password = "Password is required.";
    if (password !== confirmPassword) e.confirmPassword = "Passwords do not match.";
    if (!terms) e.terms = "You must agree to the terms.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      addToast("Please fix the errors below.", "error");
      return;
    }
    addToast("Account created! Please log in.", "success");
    router.push("/login");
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
              <h1 className="text-2xl font-bold text-[var(--text)]">Create account</h1>
              <p className="text-[var(--text-muted)] mt-1">Join SSA Motors</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[var(--text)] mb-1">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full rounded-xl border-2 px-4 py-2.5 bg-[var(--background)] text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20 transition-all ${
                    errors.name ? "border-red-500" : "border-[var(--border)] focus:border-[var(--accent)]"
                  }`}
                  placeholder="Full name"
                />
                {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-[var(--text)] mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full rounded-xl border-2 px-4 py-2.5 bg-[var(--background)] text-[var(--text)] focus:outline-none focus:ring-2 ${
                    errors.email ? "border-red-500" : "border-[var(--border)] focus:border-[var(--accent)] focus:ring-[var(--accent)]/20"
                  }`}
                  placeholder="your@email.com"
                />
                {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-[var(--text)] mb-1">Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full rounded-xl border-2 px-4 py-2.5 bg-[var(--background)] text-[var(--text)] focus:outline-none focus:ring-2 ${
                    errors.phone ? "border-red-500" : "border-[var(--border)] focus:border-[var(--accent)] focus:ring-[var(--accent)]/20"
                  }`}
                  placeholder="Phone number"
                />
                {errors.phone && <p className="text-sm text-red-500 mt-1">{errors.phone}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-[var(--text)] mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full rounded-xl border-2 px-4 py-2.5 bg-[var(--background)] text-[var(--text)] focus:outline-none focus:ring-2 ${
                    errors.password ? "border-red-500" : "border-[var(--border)] focus:border-[var(--accent)] focus:ring-[var(--accent)]/20"
                  }`}
                  placeholder="••••••••"
                />
                {errors.password && <p className="text-sm text-red-500 mt-1">{errors.password}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-[var(--text)] mb-1">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`w-full rounded-xl border-2 px-4 py-2.5 bg-[var(--background)] text-[var(--text)] focus:outline-none focus:ring-2 ${
                    errors.confirmPassword ? "border-red-500" : "border-[var(--border)] focus:border-[var(--accent)] focus:ring-[var(--accent)]/20"
                  }`}
                  placeholder="••••••••"
                />
                {errors.confirmPassword && <p className="text-sm text-red-500 mt-1">{errors.confirmPassword}</p>}
              </div>
              <div>
                <Checkbox label="I agree to the Terms and Conditions" checked={terms} onChange={setTerms} id="terms" />
                {errors.terms && <p className="text-sm text-red-500 mt-1">{errors.terms}</p>}
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[var(--accent)] py-4 font-semibold text-white btn-glow hover:opacity-95 transition-all"
              >
                Create account
              </button>
            </form>
            <p className="mt-6 text-center text-sm text-[var(--text-muted)]">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-[var(--accent)] hover:underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
