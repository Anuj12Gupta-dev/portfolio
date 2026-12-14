"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type PeriodTotals = {
  totalUsers: number;
  sessions: number;
  screenPageViews: number;
  averageSessionDuration: number;
};

type DayStat = {
  date: string;
  totalUsers: number;
  screenPageViews: number;
};

type VisitorsPayload =
  | { status: "ready"; current: PeriodTotals; previous: PeriodTotals; days: DayStat[] }
  | { status: "unconfigured" }
  | { status: "unavailable" };

const SAMPLE_PREVIEW: Extract<VisitorsPayload, { status: "ready" }> = {
  status: "ready",
  current: {
    totalUsers: 284,
    sessions: 342,
    screenPageViews: 590,
    averageSessionDuration: 168,
  },
  previous: {
    totalUsers: 196,
    sessions: 248,
    screenPageViews: 440,
    averageSessionDuration: 142,
  },
  days: [
    { date: "2026-12-07", totalUsers: 28, screenPageViews: 54 },
    { date: "2026-12-08", totalUsers: 34, screenPageViews: 71 },
    { date: "2026-12-09", totalUsers: 41, screenPageViews: 88 },
    { date: "2026-12-10", totalUsers: 36, screenPageViews: 76 },
    { date: "2026-12-11", totalUsers: 58, screenPageViews: 121 },
    { date: "2026-12-12", totalUsers: 42, screenPageViews: 86 },
    { date: "2026-12-13", totalUsers: 45, screenPageViews: 94 },
  ],
};

const METRIC_FIELDS: readonly {
  key: keyof PeriodTotals;
  label: string;
  isTime?: boolean;
}[] = [
  { key: "totalUsers", label: "Visitors" },
  { key: "sessions", label: "Sessions" },
  { key: "screenPageViews", label: "Views" },
  { key: "averageSessionDuration", label: "Avg. session", isTime: true },
];

const intFmt = new Intl.NumberFormat("en-US");
const pctFmt = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 1,
  signDisplay: "exceptZero",
});
const dayFmt = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

function formatDuration(seconds: number): string {
  const rounded = Math.max(0, Math.round(seconds));
  if (rounded >= 60) {
    return `${Math.floor(rounded / 60)}m ${rounded % 60}s`;
  }
  return `${rounded}s`;
}

function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return "";
  return points
    .map((pt, i) => {
      if (i === 0) return `M${pt.x},${pt.y}`;
      const prev = points[i - 1];
      const cx = (prev.x + pt.x) / 2;
      return `C${cx},${prev.y} ${cx},${pt.y} ${pt.x},${pt.y}`;
    })
    .join(" ");
}

function DailyTrafficChart({ days }: { days: DayStat[] }) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [focusIdx, setFocusIdx] = useState<number | null>(null);

  const activeIdx = hoverIdx ?? focusIdx ?? Math.max(0, days.length - 1);
  const activeDay = days[activeIdx];

  const maxVal = useMemo(() => {
    const rawMax = Math.max(
      1,
      ...days.flatMap((d) => [d.totalUsers, d.screenPageViews]),
    );
    return rawMax;
  }, [days]);

  const width = 700;
  const height = 158;
  const xFor = (i: number) => ((i + 0.5) * width) / Math.max(days.length, 1);
  const yFor = (val: number) => 146 - (val / maxVal) * 130;

  const visitorPoints = days.map((d, i) => ({ x: xFor(i), y: yFor(d.totalUsers) }));
  const viewPoints = days.map((d, i) => ({ x: xFor(i), y: yFor(d.screenPageViews) }));

  if (!activeDay) return null;

  return (
    <figure aria-label="Daily visitors and views" className="pt-5 pb-3">
      <div className="mb-4 px-4 sm:px-6">
        <table className="w-full table-fixed font-mono text-xs">
          <caption className="sr-only">Selected day visitor and page view counts</caption>
          <thead>
            <tr className="text-[10.5px] uppercase tracking-[0.12em] text-dim">
              <th scope="col" className="text-left font-normal">
                Day
              </th>
              <th scope="col" className="text-right font-normal">
                <span
                  aria-hidden="true"
                  className="mr-1.5 inline-block h-0.5 w-3 align-middle bg-accent"
                />
                Visitors
              </th>
              <th scope="col" className="text-right font-normal">
                <span
                  aria-hidden="true"
                  className="mr-1.5 inline-block h-0.5 w-3 align-middle bg-foreground"
                />
                Views
              </th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            <tr>
              <td className="pt-1.5 align-baseline font-sans text-base font-medium text-foreground sm:text-lg">
                <time dateTime={activeDay.date}>
                  {dayFmt.format(new Date(`${activeDay.date}T00:00:00Z`))}
                </time>
              </td>
              <td className="pt-1.5 text-right align-baseline font-sans text-xl font-semibold tracking-tight text-accent sm:text-2xl">
                {intFmt.format(activeDay.totalUsers)}
              </td>
              <td className="pt-1.5 text-right align-baseline font-sans text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {intFmt.format(activeDay.screenPageViews)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div
        className="relative h-40 w-full px-4 sm:px-6"
        onPointerLeave={() => setHoverIdx(null)}
      >
        <div className="relative h-full w-full">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            {/* Horizontal hairline */}
            <line
              x1={0}
              x2={width}
              y1={146}
              y2={146}
              className="stroke-line"
              vectorEffect="non-scaling-stroke"
            />
            {/* Active crosshair */}
            <line
              x1={xFor(activeIdx)}
              x2={xFor(activeIdx)}
              y1={0}
              y2={146}
              className="stroke-dim"
              strokeDasharray="3 4"
              vectorEffect="non-scaling-stroke"
            />
            {/* Views curve */}
            <path
              d={buildSmoothPath(viewPoints)}
              fill="none"
              className="stroke-foreground/80"
              strokeWidth={2}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            {/* Visitors curve */}
            <path
              d={buildSmoothPath(visitorPoints)}
              fill="none"
              className="stroke-accent"
              strokeWidth={2.2}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Active point dots (kept circular outside preserveAspectRatio=none SVG) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground ring-2 ring-background"
            style={{
              left: `${(xFor(activeIdx) / width) * 100}%`,
              top: `${(yFor(activeDay.screenPageViews) / height) * 100}%`,
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-2 ring-background"
            style={{
              left: `${(xFor(activeIdx) / width) * 100}%`,
              top: `${(yFor(activeDay.totalUsers) / height) * 100}%`,
            }}
          />

          {/* Interactive day columns */}
          <div className="absolute inset-0 grid grid-cols-7">
            {days.map((day, idx) => (
              <button
                key={day.date}
                type="button"
                aria-label={`${dayFmt.format(new Date(`${day.date}T00:00:00Z`))}: ${intFmt.format(day.totalUsers)} visitors, ${intFmt.format(day.screenPageViews)} views`}
                className="cursor-crosshair border-0 bg-transparent focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
                onPointerEnter={() => setHoverIdx(idx)}
                onFocus={() => setFocusIdx(idx)}
                onBlur={() => setFocusIdx(null)}
                onClick={() => setFocusIdx(idx)}
              />
            ))}
          </div>
        </div>
      </div>

      <figcaption
        aria-hidden="true"
        className="mt-2 grid grid-cols-7 px-4 text-center font-mono text-[10px] text-dim sm:px-6"
      >
        {days.map((day, idx) => (
          <span
            key={day.date}
            className={idx === activeIdx ? "text-foreground" : undefined}
          >
            {dayFmt.format(new Date(`${day.date}T00:00:00Z`))}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

export function VisitorsInsights() {
  const sectionRef = useRef<HTMLElement>(null);
  const [payload, setPayload] = useState<VisitorsPayload | null>(null);
  const [previewSample, setPreviewSample] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const controller = new AbortController();
    let fetched = false;

    async function load() {
      if (fetched) return;
      fetched = true;
      try {
        const res = await fetch("/api/visitors", { signal: controller.signal });
        const json = res.ok ? ((await res.json()) as VisitorsPayload) : null;
        if (!controller.signal.aborted) {
          setPayload(json ?? { status: "unavailable" });
        }
      } catch {
        if (!controller.signal.aborted) {
          setPayload({ status: "unavailable" });
        }
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          observer.disconnect();
          void load();
        }
      },
      { rootMargin: "400px 0px" },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);

  const activeData =
    payload?.status === "ready"
      ? payload
      : previewSample
        ? SAMPLE_PREVIEW
        : null;
  const isLoading = payload === null;

  return (
    <section
      ref={sectionRef}
      id="visitors"
      aria-labelledby="visitors-heading"
      className="snap-start mx-5.5 mt-10 scroll-mt-24 rounded-sm border border-line bg-panel md:mx-16 md:mt-12"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5.5 py-4 md:px-10 md:py-5">
        <div className="flex items-center gap-3">
          <h2
            id="visitors-heading"
            className="m-0 font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-dim"
          >
            07 - Insights
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-dim">
            · Last 7 complete days
          </span>
        </div>

        <div className="flex items-center gap-2">
          {payload?.status === "ready" ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-dim">
              <span
                aria-hidden="true"
                className="animate-blip h-1.5 w-1.5 rounded-full bg-accent"
              />
              GA4 Live
            </span>
          ) : payload?.status === "unconfigured" ? (
            <button
              type="button"
              onClick={() => setPreviewSample((v) => !v)}
              aria-pressed={previewSample}
              className="cursor-pointer rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-dim transition-colors hover:border-accent hover:text-accent"
            >
              {previewSample ? "Hide sample" : "Preview sample chart"}
            </button>
          ) : null}
        </div>
      </header>

      <div aria-busy={isLoading}>
        {/* 4 KPI cards */}
        <dl className="grid grid-cols-2 border-b border-line sm:grid-cols-4">
          {METRIC_FIELDS.map(({ key, label, isTime }) => {
            const currentVal = activeData ? activeData.current[key] : null;
            const prevVal = activeData ? activeData.previous[key] : null;
            const delta =
              currentVal !== null && prevVal !== null && prevVal > 0
                ? (currentVal - prevVal) / prevVal
                : null;

            return (
              <div
                key={key}
                className="min-w-0 border-r border-b border-line px-4 py-4 last:border-r-0 max-sm:[&:nth-child(even)]:border-r-0 sm:border-b-0 sm:px-6 sm:py-5"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-dim">
                  {label}
                </dt>
                <dd className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1 tabular-nums">
                  {isLoading ? (
                    <span
                      aria-hidden="true"
                      className="inline-block h-6 w-16 rounded-sm bg-line/60"
                    />
                  ) : (
                    <span className="text-2xl font-medium tracking-tight text-foreground sm:text-[28px]">
                      {currentVal === null
                        ? "—"
                        : isTime
                          ? formatDuration(currentVal)
                          : intFmt.format(currentVal)}
                    </span>
                  )}

                  {delta !== null ? (
                    <span
                      className={`font-mono text-[11px] ${
                        delta > 0
                          ? "text-emerald-700 [html[data-theme='dark']_&]:text-emerald-400"
                          : delta < 0
                            ? "text-accent"
                            : "text-dim"
                      }`}
                    >
                      {pctFmt.format(delta)}
                      <span className="sr-only"> vs. the previous seven days</span>
                    </span>
                  ) : null}
                </dd>
              </div>
            );
          })}
        </dl>

        {/* Daily chart or status */}
        {isLoading ? (
          <div className="grid min-h-52 place-items-center px-6 py-10 font-mono text-xs text-dim">
            Loading visitor insights…
          </div>
        ) : activeData ? (
          <div className="px-1.5 py-2 md:px-4">
            <DailyTrafficChart days={activeData.days} />
            {previewSample && payload?.status === "unconfigured" ? (
              <p className="px-4 pb-3 font-mono text-[10.5px] text-dim sm:px-6">
                Sample preview shown locally. Add GA4 credentials in{" "}
                <code className="text-foreground">.env.local</code> (see{" "}
                <code className="text-foreground">.env.example</code>) for live site metrics.
              </p>
            ) : null}
          </div>
        ) : payload?.status === "unconfigured" ? (
          <div className="flex flex-col items-start justify-between gap-4 px-5.5 py-8 md:flex-row md:items-center md:px-10">
            <div className="space-y-1.5">
              <p className="font-mono text-xs text-foreground">
                GA4 Data API ready — waiting for environment credentials
              </p>
              <p className="max-w-[65ch] font-mono text-[11px] leading-relaxed text-dim">
                Set <code className="text-foreground">NEXT_PUBLIC_GA_MEASUREMENT_ID</code>,{" "}
                <code className="text-foreground">GA_PROPERTY_ID</code>,{" "}
                <code className="text-foreground">GA_CLIENT_EMAIL</code>, and{" "}
                <code className="text-foreground">GA_PRIVATE_KEY</code> in{" "}
                <code className="text-foreground">.env.local</code> (and your deployment host) to
                display live 7-day visitors, sessions, and views here.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPreviewSample(true)}
              className="shrink-0 cursor-pointer rounded-full border border-accent px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Preview sample chart
            </button>
          </div>
        ) : (
          <p
            role="status"
            className="grid min-h-44 place-items-center px-6 py-8 text-center font-mono text-xs text-dim"
          >
            Visitor stats are currently unavailable.
          </p>
        )}
      </div>
    </section>
  );
}
