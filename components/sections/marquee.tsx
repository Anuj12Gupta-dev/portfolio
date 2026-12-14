import { Fragment } from "react";
import { marqueeItems } from "@/lib/content";

function MarqueeTrack({
  items,
  className,
}: {
  items: readonly string[];
  className: string;
}) {
  const repeated = [...items, ...items];
  return (
    <div
      className={`animate-marquee w-max items-center whitespace-nowrap font-mono uppercase text-dim hover:[animation-play-state:paused] ${className}`}
    >
      {repeated.map((item, idx) => (
        <Fragment key={`${item}-${idx}`}>
          <span>{item}</span>
          <span aria-hidden="true" className="text-accent">
            ◆
          </span>
        </Fragment>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div
      aria-label="Core engineering technologies"
      className="snap-start overflow-hidden border-b border-line bg-panel"
    >
      <MarqueeTrack
        items={marqueeItems.mobile}
        className="flex gap-7 py-3 text-[11px] tracking-[0.14em] md:hidden"
      />
      <MarqueeTrack
        items={marqueeItems.desktop}
        className="hidden gap-10 py-3.5 text-xs tracking-[0.16em] md:flex"
      />
    </div>
  );
}
