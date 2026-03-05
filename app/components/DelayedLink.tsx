"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const DELAY_MS = 3000;

const routesWithLoader = ["/about", "/services", "/contact", "/login", "/register"];

interface DelayedLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function DelayedLink({ href, children, className }: DelayedLinkProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const useLoader = routesWithLoader.includes(href);

  const handleClick = (e: React.MouseEvent) => {
    if (!useLoader) return;
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      router.push(href);
      setLoading(false);
    }, DELAY_MS);
  };

  if (useLoader) {
    return (
      <>
        <button type="button" onClick={handleClick} className={className}>
          {children}
        </button>
        {loading && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-[var(--background)]/95">
            <div className="flex flex-col items-center gap-4">
              <div
                className="h-12 w-12 animate-spin rounded-full border-4 border-[var(--border)] border-t-[var(--accent)]"
                role="status"
                aria-label="Loading"
              />
              <p className="text-[var(--text-muted)] font-medium">Loading...</p>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
