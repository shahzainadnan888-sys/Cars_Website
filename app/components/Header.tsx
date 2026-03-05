"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { Tooltip } from "./Tooltip";
import { DelayedLink } from "./DelayedLink";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-[9000] glass transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="container-custom flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0 flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="SSA Motors"
            width={140}
            height={48}
            className="h-10 w-auto object-contain"
            priority
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const linkClass = `
              relative px-3 py-2 text-sm font-medium text-[var(--text)] rounded-lg
              hover:text-[var(--accent)] transition-colors text-left
              ${isActive ? "text-[var(--accent)]" : "text-[var(--text-muted)]"}
            `;
            const content = (
              <>
                {link.label}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-[var(--accent)]"
                    style={{ boxShadow: "0 0 8px var(--accent)" }}
                  />
                )}
                <span className="absolute inset-0 rounded-lg border-b-2 border-transparent hover:border-[var(--accent)]/30 transition-colors pointer-events-none" />
              </>
            );
            return link.href === "/" ? (
              <Link key={link.href} href={link.href} className={linkClass}>
                {content}
              </Link>
            ) : (
              <DelayedLink key={link.href} href={link.href} className={linkClass}>
                {content}
              </DelayedLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Tooltip content={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
            <button
              type="button"
              onClick={toggleTheme}
              className="relative h-9 w-16 rounded-full bg-[var(--card)] border border-[var(--border)] p-1 transition-all duration-300"
              aria-label="Toggle theme"
            >
              <span
                className={`block h-6 w-6 rounded-full bg-[var(--accent)] transition-transform duration-300 ${
                  theme === "dark" ? "translate-x-7" : "translate-x-0"
                }`}
              />
            </button>
          </Tooltip>

          {user ? (
            <div className="relative">
              <Tooltip content="Account">
                <button
                  type="button"
                  onClick={() => setAvatarOpen(!avatarOpen)}
                  className="flex items-center gap-2 rounded-full border-2 border-[var(--border)] p-1 pr-3 hover:border-[var(--accent)]/50 hover:bg-[var(--card)] transition-all"
                >
                  <div
                    className="h-8 w-8 rounded-full flex items-center justify-center text-white font-semibold text-sm overflow-hidden"
                    style={{ backgroundColor: "var(--accent)" }}
                  >
                    {user.avatar ? (
                      <img src={user.avatar} alt="" className="h-full w-full object-cover" />
                    ) : (
                      (user.name || "U").charAt(0).toUpperCase()
                    )}
                  </div>
                  <span className="hidden sm:inline text-sm font-medium text-[var(--text)]">
                    {user.name?.split(" ")[0]}
                  </span>
                </button>
              </Tooltip>
              {avatarOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setAvatarOpen(false)}
                    aria-hidden
                  />
                  <div className="absolute right-0 top-full mt-2 w-48 rounded-xl bg-[var(--card)] border border-[var(--border)] shadow-premium py-1 z-20">
                    <Link
                      href="/profile"
                      className="block px-4 py-2 text-sm text-[var(--text)] hover:bg-[var(--border)]"
                      onClick={() => setAvatarOpen(false)}
                    >
                      Profile
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setAvatarOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-[var(--text)] hover:bg-[var(--border)]"
                    >
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <DelayedLink
                href="/login"
                className="rounded-lg border-2 border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text)] hover:border-[var(--accent)]/50 hover:bg-[var(--card)] transition-colors inline-block"
              >
                Login
              </DelayedLink>
              <DelayedLink
                href="/register"
                className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:opacity-90 btn-glow transition-colors inline-block"
              >
                Register
              </DelayedLink>
            </>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden rounded-lg p-2 text-[var(--text)] hover:bg-[var(--card)]"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--border)] mt-2 pt-2 pb-2">
          <div className="container-custom flex flex-col gap-1">
            {navLinks.map((link) =>
              link.href === "/" ? (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2 rounded-lg text-[var(--text)] block ${
                    pathname === link.href ? "bg-[var(--card)] text-[var(--accent)]" : ""
                  }`}
                >
                  {link.label}
                </Link>
              ) : (
                <DelayedLink
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-[var(--text)] block w-full text-left ${
                    pathname === link.href ? "bg-[var(--card)] text-[var(--accent)]" : ""
                  }`}
                >
                  {link.label}
                </DelayedLink>
              )
            )}
          </div>
        </div>
      )}
    </header>
  );
}
