"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/* ────────────────────────────────────────────────── */
/*  Types                                             */
/* ────────────────────────────────────────────────── */

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

/* ────────────────────────────────────────────────── */
/*  Data                                              */
/* ────────────────────────────────────────────────── */

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Dental Implants", href: "/services/dental-implants" },
      { label: "Cosmetic Dentistry", href: "/services/cosmetic-dentistry" },
      { label: "Invisalign", href: "/services/invisalign" },
    ],
  },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" },
];

/* ────────────────────────────────────────────────── */
/*  Icons (inline SVG to avoid dependency)            */
/* ────────────────────────────────────────────────── */

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className={cn("size-6", className)}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
      />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className={cn("size-6", className)}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 18 18 6M6 6l12 12"
      />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className={cn("size-4", className)}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m19.5 8.25-7.5 7.5-7.5-7.5"
      />
    </svg>
  );
}

/* ────────────────────────────────────────────────── */
/*  Component                                         */
/* ────────────────────────────────────────────────── */

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ── Scroll detection ── */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ── Lock body scroll when mobile menu open ── */
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* ── Close dropdown on outside click ── */
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }, []);

  const handleDropdownEnter = useCallback(() => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setDropdownOpen(true);
  }, []);

  const handleDropdownLeave = useCallback(() => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 150);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-transparent"
      )}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8"
        aria-label="Main navigation"
      >
        {/* ── Logo ── */}
        <Link
          href="/"
          className="flex items-center gap-2 -m-1.5 p-1.5"
          onClick={closeMobile}
        >
          <span className="font-heading text-xl tracking-tight text-foreground sm:text-2xl">
            Sherman Oaks Dental
          </span>
        </Link>

        {/* ── Desktop Nav ── */}
        <div className="hidden lg:flex lg:items-center lg:gap-x-8">
          {NAV_ITEMS.map((item) =>
            item.children ? (
              <div
                key={item.label}
                ref={dropdownRef}
                className="relative"
                onMouseEnter={handleDropdownEnter}
                onMouseLeave={handleDropdownLeave}
              >
                <button
                  type="button"
                  className={cn(
                    "flex items-center gap-1 text-sm font-medium transition-colors",
                    scrolled
                      ? "text-foreground hover:text-accent"
                      : "text-foreground/80 hover:text-foreground"
                  )}
                  aria-expanded={dropdownOpen}
                  onClick={() => setDropdownOpen((prev) => !prev)}
                >
                  {item.label}
                  <ChevronDownIcon
                    className={cn(
                      "transition-transform duration-200",
                      dropdownOpen && "rotate-180"
                    )}
                  />
                </button>

                {/* Dropdown panel */}
                <div
                  className={cn(
                    "absolute left-1/2 top-full z-10 mt-3 w-56 -translate-x-1/2 overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-border transition-all duration-200 origin-top",
                    dropdownOpen
                      ? "scale-100 opacity-100"
                      : "pointer-events-none scale-95 opacity-0"
                  )}
                >
                  <div className="py-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-background-warm hover:text-accent"
                        onClick={() => setDropdownOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  scrolled
                    ? "text-foreground hover:text-accent"
                    : "text-foreground/80 hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            )
          )}

          {/* CTA Button */}
          <Link
            href="/contact#book"
            className="ml-2 inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-hover hover:shadow-md active:scale-[0.98]"
          >
            Book Appointment
          </Link>
        </div>

        {/* ── Mobile menu button ── */}
        <button
          type="button"
          className="lg:hidden -m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-foreground"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {/* ── Mobile Menu ── */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 top-0 z-40 transition-all duration-300",
          mobileOpen
            ? "visible opacity-100"
            : "invisible opacity-0 pointer-events-none"
        )}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
          onClick={closeMobile}
          aria-hidden="true"
        />

        {/* Panel */}
        <div
          className={cn(
            "absolute inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl transition-transform duration-300",
            mobileOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          {/* Mobile header */}
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <Link
              href="/"
              className="font-heading text-xl tracking-tight text-foreground"
              onClick={closeMobile}
            >
              Sherman Oaks Dental
            </Link>
            <button
              type="button"
              className="-m-2.5 rounded-md p-2.5 text-foreground"
              onClick={closeMobile}
              aria-label="Close menu"
            >
              <CloseIcon />
            </button>
          </div>

          {/* Mobile links */}
          <div className="overflow-y-auto px-6 py-6">
            <div className="space-y-1">
              {NAV_ITEMS.map((item) =>
                item.children ? (
                  <div key={item.label}>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-background-warm"
                      onClick={() =>
                        setMobileServicesOpen((prev) => !prev)
                      }
                      aria-expanded={mobileServicesOpen}
                    >
                      {item.label}
                      <ChevronDownIcon
                        className={cn(
                          "transition-transform duration-200",
                          mobileServicesOpen && "rotate-180"
                        )}
                      />
                    </button>
                    <div
                      className={cn(
                        "overflow-hidden transition-all duration-200",
                        mobileServicesOpen
                          ? "max-h-60 opacity-100"
                          : "max-h-0 opacity-0"
                      )}
                    >
                      <div className="ml-4 space-y-1 border-l-2 border-border pl-4 pt-1 pb-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:text-accent"
                            onClick={closeMobile}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-background-warm"
                    onClick={closeMobile}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>

            {/* Mobile CTA */}
            <div className="mt-8 border-t border-border pt-6">
              <Link
                href="/contact#book"
                className="flex w-full items-center justify-center rounded-full bg-accent px-5 py-3 text-base font-semibold text-white shadow-sm transition-all hover:bg-accent-hover active:scale-[0.98]"
                onClick={closeMobile}
              >
                Book Appointment
              </Link>
              <p className="mt-4 text-center text-sm text-muted">
                Or call{" "}
                <a
                  href="tel:+18187813411"
                  className="font-medium text-accent hover:text-accent-hover"
                >
                  (818) 781-3411
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
