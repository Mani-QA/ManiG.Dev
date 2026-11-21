import { useState, useRef } from "react";
import type { MouseEvent } from "react";
import { createPortal } from "react-dom";
import { contributionWeeks, totalContributions, contributionsUsername } from "@/data/contributions";
import type { ContributionDay } from "@/data/contributions";

const getCountColor = (count: number) => {
  if (count === 0) return "#161b22";
  if (count >= 1 && count <= 3) return "#0e4429";
  if (count >= 4 && count <= 6) return "#006d32";
  if (count >= 7 && count <= 9) return "#26a641";
  return "#39d353";
};

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function Contributions() {
  const [hoveredCell, setHoveredCell] = useState<{
    date: string;
    count: number;
    repos: string[];
    rect: DOMRect;
  } | null>(null);
  
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Calculate month labels
  const monthLabels: { label: string; colIndex: number }[] = [];
  let currentMonth = -1;
  contributionWeeks.forEach((week, colIndex) => {
    const firstDay = week[0];
    if (!firstDay) return;
    const dateObj = new Date(firstDay.date);
    const month = dateObj.getUTCMonth();
    if (month !== currentMonth) {
      if (colIndex > 0 || currentMonth === -1) {
        monthLabels.push({ label: monthNames[month], colIndex });
      }
      currentMonth = month;
    }
  });

  const handleMouseEnter = (e: MouseEvent<HTMLDivElement>, day: ContributionDay) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    const rect = e.currentTarget.getBoundingClientRect();
    setHoveredCell({ ...day, rect });
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setHoveredCell(null);
    }, 100);
  };

  const handleClick = (day: ContributionDay) => {
    if (day.count === 0) return;
    if (day.repos && day.repos.length > 0) {
      window.open(`https://github.com/${day.repos[0]}`, "_blank");
    } else {
      window.open(`https://github.com/${contributionsUsername}`, "_blank");
    }
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC"
    }).format(d);
  };

  return (
    <section id="contributions" className="px-4 py-16 md:py-32">
      <div className="mx-auto max-w-[1100px]">
        <span className="mb-4 block font-mono text-xs uppercase tracking-[0.05em] text-muted-foreground">
          02 · Contributions
        </span>
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] md:text-[2rem]">
            <a
              href={`https://github.com/${contributionsUsername}`}
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              {totalContributions} contributions in the last year
            </a>
          </h2>
        </div>

        <div className="rounded-xl border border-border bg-[#0d1117] p-6 text-sm">
          <div className="overflow-x-auto pb-4">
            <div className="min-w-max">
              {/* Month Labels */}
              <div className="mb-2 flex text-xs text-muted-foreground ml-8">
                {/* 53 weeks = 53 columns. each column is ~15px wide (12px + 3px gap) */}
                <div className="relative w-[795px] h-4">
                  {monthLabels.map((m, i) => (
                    <div
                      key={i}
                      className="absolute top-0 left-0"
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
                <div className="mr-2 flex flex-col justify-between text-xs text-muted-foreground w-6" style={{ height: "102px" }}>
                  <div className="invisible" style={{ height: "12px", marginBottom: "3px" }}>Sun</div>
                  <div style={{ height: "12px", marginBottom: "3px", lineHeight: "12px" }}>Mon</div>
                  <div className="invisible" style={{ height: "12px", marginBottom: "3px" }}>Tue</div>
                  <div style={{ height: "12px", marginBottom: "3px", lineHeight: "12px" }}>Wed</div>
                  <div className="invisible" style={{ height: "12px", marginBottom: "3px" }}>Thu</div>
                  <div style={{ height: "12px", marginBottom: "3px", lineHeight: "12px" }}>Fri</div>
                  <div className="invisible" style={{ height: "12px" }}>Sat</div>
                </div>

                <div className="flex gap-[3px]">
                  {contributionWeeks.map((week, wIndex) => (
                    <div key={wIndex} className="flex flex-col gap-[3px]">
                      {week.map((day, dIndex) => (
                        <div
                          key={dIndex}
                          tabIndex={0}
                          aria-label={`${day.count} contributions on ${day.date}`}
                          onMouseEnter={(e) => handleMouseEnter(e, day)}
                          onMouseLeave={handleMouseLeave}
                          onClick={() => handleClick(day)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handleClick(day);
                            }
                          }}
                          className={`h-[12px] w-[12px] rounded-[2px] transition-opacity hover:opacity-80 focus:ring-2 focus:ring-primary focus:outline-none ${day.count > 0 ? "cursor-pointer" : ""}`}
                          style={{ backgroundColor: getCountColor(day.count) }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between text-xs text-muted-foreground">
            <a
              href={`https://github.com/${contributionsUsername}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary hover:underline"
            >
              Learn how we count contributions
            </a>
            <div className="flex items-center gap-2 mt-2 sm:mt-0">
              <span>Less</span>
              <div className="flex gap-[3px]">
                <div className="h-[12px] w-[12px] rounded-[2px]" style={{ backgroundColor: "#161b22" }} />
                <div className="h-[12px] w-[12px] rounded-[2px]" style={{ backgroundColor: "#0e4429" }} />
                <div className="h-[12px] w-[12px] rounded-[2px]" style={{ backgroundColor: "#006d32" }} />
                <div className="h-[12px] w-[12px] rounded-[2px]" style={{ backgroundColor: "#26a641" }} />
                <div className="h-[12px] w-[12px] rounded-[2px]" style={{ backgroundColor: "#39d353" }} />
              </div>
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
      {hoveredCell && typeof window !== 'undefined' && createPortal(
        <div
          onMouseEnter={() => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
          }}
          onMouseLeave={handleMouseLeave}
          className="pointer-events-auto fixed z-50 rounded-md bg-[#24292f] px-3 py-2 text-xs text-white shadow-xl max-w-[250px]"
          style={{
            top: hoveredCell.rect.top - 8,
            left: hoveredCell.rect.left + hoveredCell.rect.width / 2,
            transform: "translate(-50%, -100%)",
          }}
        >
          <div className="mb-1 text-[#f0f6fc]">
            {hoveredCell.count === 0
              ? `No contributions on ${formatDate(hoveredCell.date)}`
              : `${hoveredCell.count} contribution${hoveredCell.count === 1 ? "" : "s"} on ${formatDate(hoveredCell.date)}`}
          </div>
          {hoveredCell.count > 0 && (
            <div className="flex flex-col gap-1 border-t border-[#30363d] pt-1">
              {hoveredCell.repos && hoveredCell.repos.length > 0 ? (
                hoveredCell.repos.map((repo) => (
                  <a
                    key={repo}
                    href={`https://github.com/${repo}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#58a6ff] hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {repo}
                  </a>
                ))
              ) : (
                <a
                  href={`https://github.com/${contributionsUsername}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#58a6ff] hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  View on GitHub
                </a>
              )}
            </div>
          )}
          {/* Tooltip arrow */}
          <div className="absolute -bottom-[4px] left-1/2 -translate-x-1/2 border-l-[5px] border-r-[5px] border-t-[5px] border-l-transparent border-r-transparent border-t-[#24292f]" />
        </div>,
        document.body
      )}
    </section>
  );
}
