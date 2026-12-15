import { useState, useRef, useEffect, useCallback } from "react";
import type { MouseEvent, FocusEvent } from "react";
import { createPortal } from "react-dom";
import type {
  ContributionDay,
  ContributionLevel,
  ContributionsResponse,
} from "@/data/contributions";

const LEVEL_COLORS: Record<ContributionLevel, string> = {
  NONE: "#161b22",
  FIRST_QUARTILE: "#0e4429",
  SECOND_QUARTILE: "#006d32",
  THIRD_QUARTILE: "#26a641",
  FOURTH_QUARTILE: "#39d353",
};

function getCellColor(day: ContributionDay): string {
  if (day.level && day.level in LEVEL_COLORS) {
    return LEVEL_COLORS[day.level];
  }
  if (day.count === 0) return LEVEL_COLORS.NONE;
  if (day.count <= 3) return LEVEL_COLORS.FIRST_QUARTILE;
  if (day.count <= 6) return LEVEL_COLORS.SECOND_QUARTILE;
  if (day.count <= 9) return LEVEL_COLORS.THIRD_QUARTILE;
  return LEVEL_COLORS.FOURTH_QUARTILE;
}

const monthNames = [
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
];

function formatDate(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

const SKELETON_WEEKS = Array.from({ length: 53 }, (_, i) => i);
const SKELETON_DAYS = Array.from({ length: 7 }, (_, i) => i);

export function Contributions() {
  const [data, setData] = useState<ContributionsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [hoveredCell, setHoveredCell] = useState<{
    day: ContributionDay;
    rect: DOMRect;
  } | null>(null);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const loadContributions = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/github/contributions", {
        signal: controller.signal,
      });
      if (!res.ok) {
        throw new Error(`Failed to fetch contributions (${res.status})`);
      }
      const json = (await res.json()) as ContributionsResponse;
      if (!Array.isArray(json.weeks)) {
        throw new Error("Unexpected contributions payload");
      }
      setData(json);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setError("Could not load live GitHub contribution history.");
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void loadContributions();
    const handleScroll = () => setHoveredCell(null);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      abortRef.current?.abort();
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [loadContributions]);

  const username = data?.username || "Mani-QA";
  const weeks = data?.weeks ?? [];

  const monthLabels: { label: string; colIndex: number }[] = [];
  let currentMonth = -1;
  weeks.forEach((week, colIndex) => {
    const firstDay = week[0];
    if (!firstDay) return;
    const dateObj = new Date(`${firstDay.date}T00:00:00Z`);
    const month = dateObj.getUTCMonth();
    if (month !== currentMonth) {
      if (colIndex > 0 || currentMonth === -1) {
        monthLabels.push({ label: monthNames[month], colIndex });
      }
      currentMonth = month;
    }
  });

  const showTooltip = (rect: DOMRect, day: ContributionDay) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setHoveredCell({ day, rect });
  };

  const scheduleHideTooltip = () => {
    timeoutRef.current = setTimeout(() => {
      setHoveredCell(null);
    }, 100);
  };

  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>, day: ContributionDay) => {
    showTooltip(e.currentTarget.getBoundingClientRect(), day);
  };

  const handleFocus = (e: FocusEvent<HTMLButtonElement>, day: ContributionDay) => {
    showTooltip(e.currentTarget.getBoundingClientRect(), day);
  };

  const handleCellClick = (day: ContributionDay) => {
    if (day.count === 0) return;
    if (day.repos && day.repos.length > 0) {
      window.open(`https://github.com/${day.repos[0]}`, "_blank", "noopener,noreferrer");
    } else {
      window.open(`https://github.com/${username}`, "_blank", "noopener,noreferrer");
    }
  };

  const gridWidthPx = Math.max(weeks.length * 15, 780);

  return (
    <section
      id="contributions"
      aria-labelledby="contributions-heading"
      className="px-4 py-6 md:py-10"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2
            id="contributions-heading"
            className="font-display text-2xl font-bold tracking-[-0.03em] md:text-[1.875rem]"
          >
            {loading ? (
              <span className="inline-block h-8 w-80 animate-pulse rounded-md bg-secondary/70 align-middle" />
            ) : data ? (
              <a
                href={`https://github.com/${username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-primary"
              >
                {data.totalContributions.toLocaleString()} contributions in the last year
              </a>
            ) : (
              <a
                href={`https://github.com/${username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-primary"
              >
                GitHub contributions
              </a>
            )}
          </h2>
        </div>

        <div className="rounded-xl border border-border bg-[#0d1117] p-5 text-sm sm:p-6">
          {loading ? (
            <div className="overflow-x-auto pb-4" aria-busy="true" aria-label="Loading GitHub contributions">
              <div className="min-w-max">
                <div className="mb-2 ml-8 h-4 w-[795px]" />
                <div className="flex">
                  <div
                    className="mr-2 flex w-6 flex-col justify-between text-xs text-muted-foreground"
                    style={{ height: "102px" }}
                  >
                    <div className="invisible h-[12px]">Sun</div>
                    <div className="h-[12px] leading-[12px]">Mon</div>
                    <div className="invisible h-[12px]">Tue</div>
                    <div className="h-[12px] leading-[12px]">Wed</div>
                    <div className="invisible h-[12px]">Thu</div>
                    <div className="h-[12px] leading-[12px]">Fri</div>
                    <div className="invisible h-[12px]">Sat</div>
                  </div>
                  <div className="flex gap-[3px]">
                    {SKELETON_WEEKS.map((w) => (
                      <div key={w} className="flex flex-col gap-[3px]">
                        {SKELETON_DAYS.map((d) => (
                          <div
                            key={d}
                            className="h-[12px] w-[12px] animate-pulse rounded-[2px] bg-[#161b22]"
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : error || !data ? (
            <div className="flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
              <p className="text-sm text-muted-foreground">
                {error ?? "GitHub contribution history is temporarily unavailable."}
              </p>
              <button
                type="button"
                onClick={() => void loadContributions()}
                className="inline-flex items-center rounded-lg border border-border bg-card px-4 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Retry
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto pb-4">
              <div className="min-w-max">
                {/* Month Labels */}
                <div className="mb-2 ml-8 flex text-xs text-muted-foreground">
                  <div className="relative h-4" style={{ width: `${gridWidthPx}px` }}>
                    {monthLabels.map((m) => (
                      <div
                        key={`${m.label}-${m.colIndex}`}
                        className="absolute left-0 top-0"
                        style={{ transform: `translateX(${m.colIndex * 15}px)` }}
                      >
                        {m.label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Grid */}
                <div className="flex">
                  {/* Day Labels */}
                  <div
                    className="mr-2 flex w-6 flex-col justify-between text-xs text-muted-foreground"
                    style={{ height: "102px" }}
                  >
                    <div className="invisible mb-[3px] h-[12px]">Sun</div>
                    <div className="mb-[3px] h-[12px] leading-[12px]">Mon</div>
                    <div className="invisible mb-[3px] h-[12px]">Tue</div>
                    <div className="mb-[3px] h-[12px] leading-[12px]">Wed</div>
                    <div className="invisible mb-[3px] h-[12px]">Thu</div>
                    <div className="mb-[3px] h-[12px] leading-[12px]">Fri</div>
                    <div className="invisible h-[12px]">Sat</div>
                  </div>

                  <div className="flex gap-[3px]">
                    {weeks.map((week, wIndex) => (
                      <div key={wIndex} className="flex flex-col gap-[3px]">
                        {week.map((day) => (
                          <button
                            key={day.date}
                            type="button"
                            aria-label={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`}
                            onMouseEnter={(e) => handleMouseEnter(e, day)}
                            onMouseLeave={scheduleHideTooltip}
                            onFocus={(e) => handleFocus(e, day)}
                            onBlur={scheduleHideTooltip}
                            onClick={() => handleCellClick(day)}
                            className={`block h-[12px] w-[12px] rounded-[2px] border-0 p-0 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${day.count > 0 ? "cursor-pointer" : "cursor-default"}`}
                            style={{ backgroundColor: getCellColor(day) }}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between text-xs text-muted-foreground">
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary hover:underline"
            >
              Synced directly from GitHub (@{username})
            </a>
            <div className="mt-2 flex items-center gap-2 sm:mt-0">
              <span>Less</span>
              <div className="flex gap-[3px]" aria-hidden="true">
                <div className="h-[12px] w-[12px] rounded-[2px]" style={{ backgroundColor: LEVEL_COLORS.NONE }} />
                <div className="h-[12px] w-[12px] rounded-[2px]" style={{ backgroundColor: LEVEL_COLORS.FIRST_QUARTILE }} />
                <div className="h-[12px] w-[12px] rounded-[2px]" style={{ backgroundColor: LEVEL_COLORS.SECOND_QUARTILE }} />
                <div className="h-[12px] w-[12px] rounded-[2px]" style={{ backgroundColor: LEVEL_COLORS.THIRD_QUARTILE }} />
                <div className="h-[12px] w-[12px] rounded-[2px]" style={{ backgroundColor: LEVEL_COLORS.FOURTH_QUARTILE }} />
              </div>
              <span>More</span>
            </div>
          </div>
        </div>
      </div>

      {hoveredCell &&
        typeof window !== "undefined" &&
        createPortal(
          <div
            onMouseEnter={() => {
              if (timeoutRef.current) clearTimeout(timeoutRef.current);
            }}
            onMouseLeave={scheduleHideTooltip}
            role="tooltip"
            className="pointer-events-auto fixed z-50 max-w-[260px] rounded-md bg-[#24292f] px-3 py-2 text-xs text-white shadow-xl"
            style={{
              top: hoveredCell.rect.top - 8,
              left: hoveredCell.rect.left + hoveredCell.rect.width / 2,
              transform: "translate(-50%, -100%)",
            }}
          >
            <div className="mb-1 text-[#f0f6fc]">
              {hoveredCell.day.count === 0
                ? `No contributions on ${formatDate(hoveredCell.day.date)}`
                : `${hoveredCell.day.count} contribution${hoveredCell.day.count === 1 ? "" : "s"} on ${formatDate(hoveredCell.day.date)}`}
            </div>
            {hoveredCell.day.count > 0 && (
              <div className="flex flex-col gap-1 border-t border-[#30363d] pt-1">
                {hoveredCell.day.repos && hoveredCell.day.repos.length > 0 ? (
                  hoveredCell.day.repos.map((repo) => (
                    <a
                      key={repo}
                      href={`https://github.com/${repo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#58a6ff] hover:underline"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {repo}
                    </a>
                  ))
                ) : (
                  <a
                    href={`https://github.com/${username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#58a6ff] hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    View on GitHub
                  </a>
                )}
              </div>
            )}
            <div className="absolute -bottom-[4px] left-1/2 -translate-x-1/2 border-l-[5px] border-r-[5px] border-t-[5px] border-l-transparent border-r-transparent border-t-[#24292f]" />
          </div>,
          document.body
        )}
    </section>
  );
}
