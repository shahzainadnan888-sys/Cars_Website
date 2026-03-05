"use client";

import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "muted";
  className?: string;
}

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  const variants = {
    default: "bg-[var(--card)] text-[var(--text)] border-[var(--border)]",
    accent: "bg-[var(--accent)] text-white border-transparent",
    muted: "bg-[var(--border)] text-[var(--text-muted)] border-transparent",
  };
  return (
    <span
      className={`
        inline-flex items-center rounded-full px-3 py-1 text-xs font-medium border
        ${variants[variant]} ${className}
      `}
    >
      {children}
    </span>
  );
}
