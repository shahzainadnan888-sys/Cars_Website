"use client";

import React, { useState } from "react";
import { Section } from "../components/Section";
import { useToast } from "../context/ToastContext";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { addToast } = useToast();

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Name is required.";
    if (!email.trim()) e.email = "Email is required.";
    else if (!emailRegex.test(email)) e.email = "Please enter a valid email.";
    if (!message.trim()) e.message = "Message is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      addToast("Please fix the errors below.", "error");
      return;
    }
    addToast("Message sent successfully! We'll get back to you soon.", "success");
    setName("");
    setEmail("");
    setMessage("");
    setErrors({});
  };

  return (
    <div className="page-enter-active min-h-screen">
      <Section title="Contact Us" subtitle="Get in touch with SSA Motors">
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div>
            <h3 className="font-semibold text-[var(--text)] mb-2">Shahzain Adnan</h3>
            <p className="text-[var(--text-muted)]">
              <strong className="text-[var(--text)]">Email:</strong>{" "}
              <a href="mailto:ShahzainAdnan555@gmail.com" className="hover:text-[var(--accent)]">
                ShahzainAdnan555@gmail.com
              </a>
              <br />
              <strong className="text-[var(--text)]">Phone:</strong>{" "}
              <a href="tel:03348957141" className="hover:text-[var(--accent)]">
                03348957141
              </a>
              <br />
              <strong className="text-[var(--text)]">Location:</strong> Rawalpindi, Pakistan
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[var(--text)] mb-1">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full rounded-lg border px-4 py-2.5 bg-[var(--background)] text-[var(--text)] focus:outline-none focus:ring-2 ${
                    errors.name ? "border-red-500" : "border-[var(--border)] focus:border-[var(--accent)] focus:ring-[var(--accent)]/30"
                  }`}
                  placeholder="Your name"
                />
                {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text)] mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full rounded-lg border px-4 py-2.5 bg-[var(--background)] text-[var(--text)] focus:outline-none focus:ring-2 ${
                    errors.email ? "border-red-500" : "border-[var(--border)] focus:border-[var(--accent)] focus:ring-[var(--accent)]/30"
                  }`}
                  placeholder="your@email.com"
                />
                {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text)] mb-1">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className={`w-full rounded-lg border px-4 py-2.5 bg-[var(--background)] text-[var(--text)] focus:outline-none focus:ring-2 ${
                    errors.message ? "border-red-500" : "border-[var(--border)] focus:border-[var(--accent)] focus:ring-[var(--accent)]/30"
                  }`}
                  placeholder="Your message"
                />
                {errors.message && <p className="text-sm text-red-500 mt-1">{errors.message}</p>}
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[var(--accent)] py-3 font-medium text-white btn-glow"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </Section>
    </div>
  );
}
