"use client";

import { useEffect, useMemo, useState } from "react";
import { profile } from "@/lib/content";
import {
  FALLBACK_CONTRIBUTIONS,
  type ContributionDay,
  type ContributionsResponse,
} from "@/lib/github-fallback";
import { useColorScheme } from "@/components/theme-toggle";

const THEME_COLORS = {
  light: ["#e0f0fa", "#a8d4ef", "#5ab1e3", "#1a8fce", "#0970a4"],
  dark: ["#150a0a", "#371012", "#6b0f13", "#b80a11", "#ff000b"],
} as const;

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const YEARS = ["last", "2026", "2025", "2024"] as const;
type YearOption = (typeof YEARS)[number];

function groupIntoWeeks(days: ContributionDay[]): (ContributionDay | null)[][] {
  if (days.length === 0) return [];
  const weeks: (ContributionDay | null)[][] = [];
  const firstDay = new Date(`${days[0].date}T00:00:00`);
  const leadingEmpty = firstDay.getDay(); // 0 = Sun
  let currentWeek: (ContributionDay | null)[] = Array(leadingEmpty).fill(null);

  for (const day of days) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push(currentWeek);
  }
  return weeks;
}

function getMonthLabels(weeks: (ContributionDay | null)[][]) {
  const labels: { weekIndex: number; label: string }[] = [];
  let lastMonth = -1;
  weeks.forEach((week, idx) => {
    const firstValid = week.find((d) => d !== null);
    if (!firstValid) return;
    const month = new Date(`${firstValid.date}T00:00:00`).getMonth();
    if (month !== lastMonth) {
      // Avoid overlapping labels on the very first partial week
      if (labels.length === 0 || idx - labels[labels.length - 1].weekIndex >= 2) {
        labels.push({ weekIndex: idx, label: MONTHS[month] });
      }
      lastMonth = month;
    }
  });
  return labels;
}

function formatReadableDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function GitHubContributions() {
  const scheme = useColorScheme();
  const palette = THEME_COLORS[scheme];

  const [selectedYear, setSelectedYear] = useState<YearOption>("last");
  const [data, setData] = useState<ContributionsResponse>(FALLBACK_CONTRIBUTIONS);
  const [loading, setLoading] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(
      `https://github-contributions-api.jogruber.de/v4/${profile.githubHandle}?y=${selectedYear}`,
      { signal: controller.signal },
    )
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch contributions");
        return res.json() as Promise<ContributionsResponse>;
      })
      .then((json) => {
        if (json?.contributions?.length) {
          setData(json);
        }
      })
      .catch(() => {
        if (selectedYear === "last") {
          setData(FALLBACK_CONTRIBUTIONS);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [selectedYear]);

  function handleSelectYear(year: YearOption) {
    if (year === selectedYear) return;
    setLoading(true);
    setHoveredDay(null);
    setSelectedYear(year);
  }

  const weeks = useMemo(() => groupIntoWeeks(data.contributions), [data.contributions]);
  const monthLabels = useMemo(() => getMonthLabels(weeks), [weeks]);

  const totalCount =
    selectedYear === "last"
      ? data.total.lastYear ??
        data.contributions.reduce((acc, day) => acc + day.count, 0)
      : data.total[selectedYear] ??
        data.contributions.reduce((acc, day) => acc + day.count, 0);

  const cellSize = 13;
  const cellGap = 5;
  const step = cellSize + cellGap;
  const topOffset = 22;
  const svgWidth = Math.max(weeks.length * step - cellGap, 300);
  const svgHeight = topOffset + 7 * step - cellGap;

  return (
    <section
      id="contributions"
      aria-labelledby="contributions-heading"
      className="snap-start mx-5.5 mt-14 scroll-mt-24 rounded-sm border border-line bg-panel p-5.5 md:mx-16 md:mt-16 md:p-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h2
            id="contributions-heading"
            className="m-0 font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-dim"
          >
            06 - GitHub contributions
          </h2>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] text-dim transition-colors hover:text-accent"
          >
            @{profile.githubHandle} ↗
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Contribution timeframe">
          {YEARS.map((year) => {
            const active = selectedYear === year;
            return (
              <button
                key={year}
                type="button"
                onClick={() => handleSelectYear(year)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors ${
                  active
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-line text-dim hover:border-accent hover:text-accent"
                }`}
              >
                {year === "last" ? "Last year" : year}
              </button>
            );
          })}
        </div>
      </div>

      {/* Contribution heatmap */}
      <div className="mt-6 flex flex-col items-center text-dim font-mono">
        <div
          className="w-full overflow-x-auto pb-2"
          tabIndex={0}
          aria-label={`GitHub contribution calendar for ${profile.githubHandle}`}
        >
          <svg
            width={svgWidth}
            height={svgHeight}
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="mx-auto block overflow-visible"
            role="img"
            aria-label={`${totalCount} GitHub contributions in ${
              selectedYear === "last" ? "the last year" : selectedYear
            }`}
          >
            <g className="text-[11px]" fill="currentColor">
              {monthLabels.map((m) => (
                <text
                  key={`${m.label}-${m.weekIndex}`}
                  x={m.weekIndex * step}
                  y={0}
                  dominantBaseline="hanging"
                >
                  {m.label}
                </text>
              ))}
            </g>

            {weeks.map((week, wIdx) => (
              <g key={wIdx} transform={`translate(${wIdx * step}, ${topOffset})`}>
                {week.map((day, dIdx) => {
                  if (!day) return null;
                  const fill = palette[day.level];
                  const isHovered = hoveredDay?.date === day.date;
                  return (
                    <rect
                      key={day.date}
                      x={0}
                      y={dIdx * step}
                      width={cellSize}
                      height={cellSize}
                      rx={2}
                      ry={2}
                      fill={fill}
                      stroke={
                        isHovered
                          ? "var(--foreground)"
                          : scheme === "dark"
                            ? "rgba(255,255,255,0.06)"
                            : "rgba(0,0,0,0.08)"
                      }
                      strokeWidth={isHovered ? 1.5 : 1}
                      className="cursor-pointer transition-opacity duration-150"
                      onMouseEnter={() => setHoveredDay(day)}
                      onMouseLeave={() => setHoveredDay(null)}
                      onFocus={() => setHoveredDay(day)}
                      onBlur={() => setHoveredDay(null)}
                    >
                      <title>
                        {`${day.count} ${day.count === 1 ? "contribution" : "contributions"} on ${formatReadableDate(day.date)}`}
                      </title>
                    </rect>
                  );
                })}
              </g>
            ))}
          </svg>
        </div>

        {/* Footer: total count, active hover detail, and legend */}
        <div className="mt-3 flex w-full flex-wrap items-center justify-between gap-3 text-[12px]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-foreground">
              {loading
                ? "Refreshing contributions…"
                : `${totalCount.toLocaleString()} contributions in ${
                    selectedYear === "last" ? "the last year" : selectedYear
                  }`}
            </span>
            {hoveredDay ? (
              <span className="text-accent">
                · {hoveredDay.count}{" "}
                {hoveredDay.count === 1 ? "contribution" : "contributions"} on{" "}
                {formatReadableDate(hoveredDay.date)}
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-1.5 text-[11px]" aria-hidden="true">
            <span className="mr-1">Less</span>
            {palette.map((color) => (
              <span
                key={color}
                className="inline-block h-3 w-3 rounded-[2px] border border-line/40"
                style={{ backgroundColor: color }}
              />
            ))}
            <span className="ml-1">More</span>
          </div>
        </div>
      </div>
    </section>
  );
}
