"use client";

import React from "react";

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  id?: string;
}

export function Checkbox({ checked, onChange, label, id }: CheckboxProps) {
  const uid = id ?? `cb-${label.replace(/\s/g, "-").toLowerCase()}`;
  return (
    <label
      htmlFor={uid}
      className="flex cursor-pointer items-center gap-3 py-2 group"
    >
      <div
        className={`relative flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-all duration-200 group-hover:border-[var(--accent)]/50 ${
          checked ? "border-[var(--accent)]" : "border-[var(--border)]"
        }`}
        style={checked ? { backgroundColor: "var(--accent)" } : undefined}
      >
        <input
          type="checkbox"
          id={uid}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        {checked && (
          <svg className="w-3.5 h-3.5 animate-[scaleIn_0.2s_ease-out] text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </div>
      <span className="text-sm text-[var(--text)]">{label}</span>
    </label>
  );
}
