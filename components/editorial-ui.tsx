"use client";

import { useRef, useState, type ReactNode } from "react";
import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

export function SectionHeading({
  id,
  label,
  metaLabel,
  metaHref,
}: {
  id?: string;
  label: string;
  metaLabel?: string;
  metaHref?: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 pt-14 pb-5">
      <h2
        id={id}
        className="m-0 font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-dim"
      >
        {label}
      </h2>
      {metaLabel && metaHref ? (
        <a
          href={metaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] uppercase tracking-widest text-dim transition-colors hover:text-accent"
        >
          {metaLabel}
        </a>
      ) : null}
    </div>
  );
}

export function GridBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 grid grid-cols-6"
    >
      <span className="border-r border-faint" />
      <span className="border-r border-faint" />
      <span className="border-r border-faint" />
      <span className="border-r border-faint" />
      <span className="border-r border-faint" />
      <span />
    </div>
  );
}

type BurstDot = { id: number; x: number; y: number; angle: number };

export function MagneticPill({
  href,
  download,
  target,
  rel,
  children,
  className,
  variant = "accent",
  strength = 0.12,
}: {
  href: string;
  download?: string | boolean;
  target?: string;
  rel?: string;
  children: ReactNode;
  className?: string;
  variant?: "accent" | "subtle";
  strength?: number;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

  const [hovered, setHovered] = useState(false);
  const [origin, setOrigin] = useState<"left" | "right">("left");
  const [bursts, setBursts] = useState<BurstDot[]>([]);

  function getSide(clientX: number): "left" | "right" {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return "left";
    return (clientX - rect.left) / rect.width < 0.5 ? "left" : "right";
  }

  function onMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    if (reduced) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function onMouseEnter(e: React.MouseEvent<HTMLAnchorElement>) {
    setOrigin(getSide(e.clientX));
    setHovered(true);
  }

  function onMouseLeave(e: React.MouseEvent<HTMLAnchorElement>) {
    setOrigin(getSide(e.clientX));
    setHovered(false);
    x.set(0);
    y.set(0);
  }

  function onClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (reduced) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    const now = Date.now();
    const dots: BurstDot[] = Array.from({ length: 6 }, (_, i) => ({
      id: now + i,
      x: cx,
      y: cy,
      angle: i * 60,
    }));
    setBursts((prev) => [...prev, ...dots]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((d) => d.id < now || d.id >= now + 6));
    }, 600);
  }

  const isAccent = variant === "accent";

  return (
    <m.a
      ref={ref}
      href={href}
      download={download}
      target={target}
      rel={rel}
      style={{
        x: reduced ? 0 : springX,
        y: reduced ? 0 : springY,
      }}
      onMouseMove={onMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      className={cn(
        "group relative isolate flex items-center justify-between overflow-visible rounded-full border px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-300 md:py-4 md:text-sm",
        isAccent
          ? "border-accent text-accent hover:text-accent-foreground"
          : "border-line text-foreground hover:border-accent hover:text-accent",
        className,
      )}
    >
      {isAccent ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]"
        >
          <span
            className="block h-full w-full bg-accent transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]"
            style={{
              transformOrigin: origin === "left" ? "0% 50%" : "100% 50%",
              transform: hovered ? "scaleX(1)" : "scaleX(0)",
            }}
          />
        </span>
      ) : null}

      {bursts.map((dot) => (
        <span
          key={dot.id}
          aria-hidden="true"
          className="animate-magnetic-burst pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-accent"
          style={
            {
              left: dot.x,
              top: dot.y,
              "--angle": `${dot.angle}deg`,
            } as React.CSSProperties
          }
        />
      ))}

      {children}
    </m.a>
  );
}
