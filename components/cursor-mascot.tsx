"use client";

import { useEffect, useRef, useState } from "react";

type MascotPersona = {
  id: "terminal" | "ledger" | "voice";
  label: string;
  badge: string;
};

const PERSONAS: readonly MascotPersona[] = [
  { id: "terminal", label: "Terminal Bot", badge: ">_" },
  { id: "ledger", label: "Ledger Bot", badge: "₹" },
  { id: "voice", label: "Voice AI Bot", badge: "~" },
];

export function CursorMascot({ className = "" }: { className?: string }) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [personaIdx, setPersonaIdx] = useState(0);
  const [ducking, setDucking] = useState(false);

  useEffect(() => {
    const el = buttonRef.current;
    const container = el?.closest("section") ?? el?.parentElement;
    if (!el || !container) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    let rafId = 0;
    let listening = false;
    let pointer = { x: 0, y: 0 };

    const clamp = (v: number) => Math.max(-1, Math.min(1, v)).toFixed(3);

    const updateLook = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const dx = (pointer.x - (rect.left + rect.width / 2)) / 240;
      const dy = (pointer.y - (rect.top + rect.height / 2)) / 180;
      el.style.setProperty("--look-x", clamp(dx));
      el.style.setProperty("--look-y", clamp(dy));
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateLook);
      }
    };

    const startListening = () => {
      if (listening) return;
      listening = true;
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    };

    const stopListening = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) startListening();
        else stopListening();
      },
      { rootMargin: "120px 0px" },
    );

    io.observe(container);
    return () => {
      io.disconnect();
      stopListening();
    };
  }, []);

  function handleSwap() {
    if (ducking) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPersonaIdx((i) => (i + 1) % PERSONAS.length);
      return;
    }
    setDucking(true);
    window.setTimeout(() => {
      setPersonaIdx((i) => (i + 1) % PERSONAS.length);
      setDucking(false);
    }, 180);
  }

  const current = PERSONAS[personaIdx];
  const next = PERSONAS[(personaIdx + 1) % PERSONAS.length];

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleSwap}
      data-ducking={ducking || undefined}
      aria-label={`${current.label} — click to swap to ${next.label}`}
      title={`${current.label} (click to switch)`}
      className={`portfolio-mascot group cursor-pointer select-none ${className}`}
    >
      <svg
        viewBox="0 0 72 60"
        aria-hidden="true"
        focusable="false"
        className="portfolio-mascot-svg"
      >
        <defs>
          <clipPath id="mascot-ledge-clip">
            <rect x="-8" y="-12" width="88" height="72" />
          </clipPath>
        </defs>

        <g clipPath="url(#mascot-ledge-clip)">
          <g className="portfolio-mascot-body">
            {/* Antenna / topper depending on persona */}
            {current.id === "terminal" ? (
              <g>
                <line
                  x1="36"
                  y1="14"
                  x2="36"
                  y2="7"
                  stroke="var(--line)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="36" cy="5.5" r="2.8" fill="var(--accent)" />
              </g>
            ) : current.id === "ledger" ? (
              <path
                d="M27 14C27 9.5 31 7 36 7C41 7 45 9.5 45 14"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            ) : (
              <g stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" fill="none">
                <path d="M12 29C9.5 31 9.5 37 12 39" />
                <path d="M60 29C62.5 31 62.5 37 60 39" />
              </g>
            )}

            {/* Silhouette shadow */}
            <rect
              x="16.5"
              y="15.5"
              width="42"
              height="45"
              rx={current.id === "ledger" ? 18 : 11}
              fill="var(--line)"
              opacity="0.4"
            />

            {/* Main body resting on ledge */}
            <rect
              x="14"
              y="14"
              width="44"
              height="46"
              rx={current.id === "ledger" ? 18 : 11}
              fill="var(--background)"
              stroke="var(--foreground)"
              strokeWidth="2.2"
            />

            {/* Top accent hairline */}
            <path
              d={
                current.id === "ledger"
                  ? "M24 18.5H48"
                  : "M20 18.5H52"
              }
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.85"
            />

            {/* Cursor-tracking face */}
            <g className="portfolio-mascot-face">
              {/* Hover blush cheeks */}
              <ellipse
                cx="23.5"
                cy="39.5"
                rx="3.2"
                ry="1.8"
                fill="var(--accent)"
                className="portfolio-mascot-cheek"
              />
              <ellipse
                cx="48.5"
                cy="39.5"
                rx="3.2"
                ry="1.8"
                fill="var(--accent)"
                className="portfolio-mascot-cheek"
              />

              {/* Blinking eyes */}
              <g className="portfolio-mascot-blink">
                <rect
                  x="25"
                  y="29"
                  width="5"
                  height="7.5"
                  rx="2.5"
                  fill="var(--foreground)"
                />
                <rect
                  x="42"
                  y="29"
                  width="5"
                  height="7.5"
                  rx="2.5"
                  fill="var(--foreground)"
                />
                {/* Eye glints */}
                <circle cx="26.8" cy="31.2" r="1" fill="var(--background)" />
                <circle cx="43.8" cy="31.2" r="1" fill="var(--background)" />
              </g>

              {/* Mouth / persona prompt */}
              {current.id === "terminal" ? (
                <path
                  d="M31.5 42.5L34 44.5L31.5 46.5M36.5 46.5H41"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : current.id === "ledger" ? (
                <path
                  d="M31 43.5Q36 47.5 41 43.5"
                  fill="none"
                  stroke="var(--foreground)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M29 45H31.5L33.5 42L36 47.5L38.5 43L40.5 45H43"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </g>

            {/* Little hands gripping the section border ledge */}
            <g className="portfolio-mascot-hands">
              <rect
                x="11"
                y="52"
                width="9"
                height="6.5"
                rx="3.25"
                fill="var(--background)"
                stroke="var(--foreground)"
                strokeWidth="2"
              />
              <rect
                x="52"
                y="52"
                width="9"
                height="6.5"
                rx="3.25"
                fill="var(--background)"
                stroke="var(--foreground)"
                strokeWidth="2"
              />
            </g>
          </g>
        </g>
      </svg>
    </button>
  );
}
