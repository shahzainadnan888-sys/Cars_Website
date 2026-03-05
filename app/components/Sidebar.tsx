"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSidebar } from "../context/SidebarContext";

const sidebarLinks = [
  { href: "/sports", label: "Sports" },
  { href: "/suv", label: "SUV" },
  { href: "/truck", label: "Truck" },
  { href: "/best-selling", label: "Best Selling" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { visible, toggle } = useSidebar();

  return (
    <>
      {/* Mobile: open sidebar button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="fixed left-4 top-1/2 -translate-y-1/2 z-[8000] lg:hidden flex flex-col gap-1.5 w-10 h-10 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-lg"
        aria-label="Open catalog"
      >
        <span className={`w-5 h-0.5 bg-white transition-transform ${open ? "rotate-45 translate-y-1.5" : ""}`} />
        <span className={`w-5 h-0.5 bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
        <span className={`w-5 h-0.5 bg-white transition-transform ${open ? "-rotate-45 -translate-y-1.5" : ""}`} />
      </button>
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-[7999] lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden
        />
      )}
      {/* Desktop: show sidebar button when hidden */}
      {!visible && (
        <button
          type="button"
          onClick={toggle}
          className="hidden lg:flex fixed left-0 top-1/2 -translate-y-1/2 z-[8010] w-8 h-14 items-center justify-center rounded-r-lg bg-[var(--accent)] text-white shadow-lg hover:opacity-90 transition-opacity"
          aria-label="Show sidebar"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
          </svg>
        </button>
      )}
      <aside
        className={`
          fixed left-0 top-[4.5rem] bottom-0 z-[8010] w-64 bg-[var(--card)] border-r border-[var(--border)] shadow-xl
          transform transition-transform duration-300 ease-out
          ${visible ? "lg:translate-x-0" : "lg:-translate-x-full"}
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="pt-6 px-4 pb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)] px-2">
              Catalog
            </h2>
            <button
              type="button"
              onClick={toggle}
              className="hidden lg:flex items-center justify-center w-8 h-8 rounded-lg text-[var(--text-muted)] hover:bg-[var(--border)] hover:text-[var(--text)] transition-colors"
              aria-label="Hide sidebar"
              title="Hide sidebar"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>
          <nav className="space-y-1">
            {sidebarLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`
                    block rounded-lg px-4 py-3 text-[var(--text)] font-medium transition-colors
                    ${isActive ? "bg-[var(--accent)]/15 text-[var(--accent)]" : "hover:bg-[var(--border)]"}
                  `}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
