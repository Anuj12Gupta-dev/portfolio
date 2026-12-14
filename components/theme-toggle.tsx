"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

type Scheme = "light" | "dark";

const STORAGE_KEY = "color-scheme";

function readRenderedScheme(): Scheme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function applyScheme(scheme: Scheme) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  meta?.setAttribute("content", scheme);
  document.documentElement.setAttribute("data-theme", scheme);
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

export function useColorScheme(): Scheme {
  return useSyncExternalStore(subscribe, readRenderedScheme, () => "dark");
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const rendered = useColorScheme();

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const next: Scheme = e.newValue === "light" ? "light" : "dark";
        applyScheme(next);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const toggle = useCallback(() => {
    const current = readRenderedScheme();
    const next: Scheme = current === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* private mode — session toggle still works */
    }
    applyScheme(next);
  }, []);

  const nextLabel = rendered === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={nextLabel}
      className={`relative flex h-10 w-10 cursor-pointer items-center justify-center text-dim transition-opacity hover:opacity-75 ${className}`}
    >
      <span className="relative block h-5 w-5" aria-hidden="true">
        {/* Sun (shown in light mode) */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute inset-0 h-5 w-5 rotate-0 scale-100 opacity-100 transition-all duration-300 [html[data-theme='dark']_&]:rotate-90 [html[data-theme='dark']_&]:scale-0 [html[data-theme='dark']_&]:opacity-0"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
        {/* Moon (shown in dark mode) */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute inset-0 h-5 w-5 -rotate-90 scale-0 opacity-0 transition-all duration-300 [html[data-theme='dark']_&]:rotate-0 [html[data-theme='dark']_&]:scale-100 [html[data-theme='dark']_&]:opacity-100"
        >
          <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
        </svg>
      </span>
    </button>
  );
}
