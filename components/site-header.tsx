"use client";

import { useEffect, useState } from "react";
import { navItems, profile } from "@/lib/content";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

function formatLocalTime(): { hours: string; minutes: string } {
  const now = new Date();
  const formatted = now.toLocaleTimeString("en-GB", {
    timeZone: profile.timezone,
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
  });
  const [hours = "00", minutes = "00"] = formatted.split(":");
  return { hours, minutes };
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [clock, setClock] = useState<{ hours: string; minutes: string } | null>(null);

  useEffect(() => {
    const updateClock = () => setClock(formatLocalTime());
    updateClock();
    const timer = window.setInterval(updateClock, 1000 * 15);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => Boolean(el));
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-line bg-background/95 px-5.5 py-4 backdrop-blur-sm transition-colors md:px-16 md:py-5",
        scrolled ? "border-line" : "border-line",
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <a
          href="#top"
          aria-label={`${profile.name} — Back to top`}
          className="group flex items-center gap-2.5 transition-opacity hover:opacity-80"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full border border-line bg-panel font-mono text-[11px] font-semibold tracking-tight text-foreground transition-colors group-hover:border-accent group-hover:text-accent">
            AG
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-dim sm:inline">
            {profile.name}
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-5 font-mono text-[11px] font-medium uppercase tracking-widest lg:flex"
        >
          <span className="text-dim tabular-nums" aria-label="Local time in Kanpur, India">
            {profile.timezoneCode}{" "}
            {clock ? (
              <>
                {clock.hours}
                <span className="animate-blink">:</span>
                {clock.minutes}
              </>
            ) : (
              "--:--"
            )}
          </span>
          <span aria-hidden="true" className="h-3.5 w-px bg-line" />
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "true" : undefined}
              className={cn(
                "transition-colors hover:text-foreground",
                active === item.href ? "text-foreground" : "text-dim",
              )}
            >
              {item.label}
            </a>
          ))}
          <span aria-hidden="true" className="h-3.5 w-px bg-line" />
          <a
            href={profile.resume}
            download={profile.resumeDownloadName}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-[10.5px] text-foreground transition-colors hover:border-accent hover:bg-accent/5 hover:text-accent"
          >
            Resume
            <span aria-hidden="true">↓</span>
          </a>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={profile.resume}
            download={profile.resumeDownloadName}
            className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Resume <span aria-hidden="true">↓</span>
          </a>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line text-dim transition-colors hover:border-foreground hover:text-foreground"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              {open ? (
                <>
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </>
              ) : (
                <>
                  <path d="M4 6h16" />
                  <path d="M4 12h16" />
                  <path d="M4 18h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="mt-4 border-t border-line pt-3 lg:hidden"
      >
        <nav aria-label="Mobile" className="grid gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-sm px-2 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-foreground transition-colors hover:bg-panel hover:text-accent"
            >
              {item.label}
              <span aria-hidden="true" className="text-dim">
                →
              </span>
            </a>
          ))}
          <a
            href={profile.resume}
            download={profile.resumeDownloadName}
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-between rounded-full border border-accent px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-accent"
          >
            Download Resume (PDF)
            <span aria-hidden="true">↓</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
