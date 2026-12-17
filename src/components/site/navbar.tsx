"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, FileCheck2, Menu, Phone, ShieldCheck, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

type NavLink = { href: string; label: string; children?: { href: string; label: string }[] };

const links: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/tour-packages", label: "Tour Packages" },
  { href: "/destinations", label: "Destinations" },
  {
    href: "/services",
    label: "Services",
    children: [
      { href: "/visas", label: "Visas" },
      { href: "/insurance", label: "Insurance" },
    ],
  },
  { href: "/about-us", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/hajj-registration-2027", label: "Hajj 2027" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // every page opens with a dark hero, so the bar is light-on-dark until the user scrolls
  const onDark = !scrolled;

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "flex w-full max-w-6xl items-center justify-between rounded-full border px-3 py-2 pl-5 backdrop-blur-xl transition-all duration-500",
          scrolled
            ? "border-line bg-white/95 shadow-[0_10px_40px_-15px_rgba(70,13,19,0.35)]"
            : onDark
              ? "border-gold/30 bg-brand-deep/40"
              : "border-line bg-white/60",
        )}
      >
        <Link href="/" aria-label="Travelution home" className="block w-36 sm:w-44">
          <Logo variant={onDark ? "light" : "color"} priority className="w-full" />
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => {
            const hrefs = [l.href, ...(l.children?.map((c) => c.href) ?? [])];
            const active = l.href === "/" ? path === "/" : hrefs.some((h) => path === h || path.startsWith(`${h}/`));
            return (
              <li key={l.href} className="group/nav relative">
                <Link
                  href={l.href}
                  className={cn(
                    "relative z-10 flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-medium transition-colors",
                    onDark ? "text-white/85 hover:text-white" : "text-foreground/70 hover:text-brand",
                    active && (onDark ? "text-white" : "text-brand"),
                  )}
                >
                  {l.label}
                  {l.children && <ChevronDown className="size-3.5 transition-transform group-hover/nav:rotate-180 group-focus-within/nav:rotate-180" />}
                </Link>
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className={cn("absolute inset-0 rounded-full", onDark ? "bg-white/15" : "bg-brand/8")}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {l.children && (
                  <div className="invisible absolute left-1/2 top-full z-20 w-48 -translate-x-1/2 pt-3 opacity-0 transition duration-200 group-hover/nav:visible group-hover/nav:opacity-100 group-focus-within/nav:visible group-focus-within/nav:opacity-100">
                    <ul className="overflow-hidden rounded-2xl border border-line bg-white p-1.5 shadow-[0_20px_50px_-20px_rgba(70,13,19,0.45)]">
                      {l.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className={cn(
                              "block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors hover:bg-brand hover:text-white",
                              path === c.href || path.startsWith(`${c.href}/`) ? "bg-brand/8 text-brand" : "text-foreground/80",
                            )}
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/contact?topic=quote"
            className="hidden items-center gap-2 rounded-full bg-gold-grad animate-gradient px-5 py-2.5 text-sm font-semibold text-brand-deep transition hover:scale-105 xl:inline-flex"
          >
            <Phone className="size-4" /> Request a quote
          </Link>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={cn("grid size-10 place-items-center rounded-full lg:hidden", onDark ? "text-white" : "text-brand")}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            className="absolute inset-x-4 top-20 rounded-3xl border border-line bg-white/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            {links.map((l) => (
              <div key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-lg font-medium text-brand hover:bg-brand/5">
                  {l.label}
                </Link>
                {l.children && (
                  <div className="mx-2 mb-2 mt-1 grid grid-cols-2 gap-2">
                    {l.children.map((c) => {
                      const on = path === c.href || path.startsWith(`${c.href}/`);
                      const Icon = c.href === "/visas" ? FileCheck2 : ShieldCheck;
                      return (
                        <Link
                          key={c.href}
                          href={c.href}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "flex items-center gap-2.5 rounded-2xl border px-3 py-3 text-sm font-semibold transition",
                            on ? "border-brand bg-brand text-white" : "border-line bg-brand/[0.04] text-brand hover:border-brand/40",
                          )}
                        >
                          <span className={cn("grid size-8 shrink-0 place-items-center rounded-xl", on ? "bg-white/15 text-gold" : "bg-brand text-gold")}>
                            <Icon className="size-4" />
                          </span>
                          {c.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
            <Link href="/contact?topic=quote" onClick={() => setOpen(false)} className="mt-2 block rounded-2xl bg-brand px-4 py-3 text-center font-semibold text-white">
              Request a quote
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
