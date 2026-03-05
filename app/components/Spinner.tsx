"use client";

import React from "react";

export function Spinner({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-block h-8 w-8 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--accent)] ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}
