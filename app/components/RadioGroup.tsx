"use client";

import React from "react";

interface RadioOption {
  value: string;
  label: string;
}

interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
}

export function RadioGroup({ name, options, value, onChange }: RadioGroupProps) {
  return (
    <div className="space-y-2">
      {options.map((opt) => (
        <label
          key={opt.value}
          className="flex cursor-pointer items-center gap-3 py-2 group"
        >
          <div className="relative h-5 w-5 shrink-0 rounded-full border-2 border-[var(--border)] transition-colors group-hover:border-[var(--accent)]/50 flex items-center justify-center">
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              className="sr-only"
            />
            {value === opt.value && (
              <span
                className="h-2.5 w-2.5 rounded-full animate-[scaleIn_0.2s_ease-out]"
                style={{ backgroundColor: "var(--accent)" }}
              />
            )}
          </div>
          <span className="text-sm text-[var(--text)]">{opt.label}</span>
        </label>
      ))}
    </div>
  );
}
