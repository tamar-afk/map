import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

type Company = {
  id: string;
  name: string;
  x: number;
  y: number;
  annotation: string;
  emphasis?: "primary" | "default";
};

const COMPANIES: Company[] = [
  {
    id: "monday",
    name: "monday.com",
    x: 0.84,
    y: 0.82,
    annotation:
      "AI embedded in structured workflows where humans and agents act on the same system",
    emphasis: "primary",
  },
  {
    id: "notion",
    name: "Notion",
    x: 0.26,
    y: 0.8,
    annotation:
      "Strong AI for knowledge and content, limited autonomous workflow execution",
  },
  {
    id: "atlassian",
    name: "Atlassian",
    x: 0.32,
    y: 0.68,
    annotation:
      "Robust system of record, emerging AI, limited agent-driven execution",
  },
  {
    id: "salesforce",
    name: "Salesforce",
    x: 0.82,
    y: 0.26,
    annotation:
      "Advanced AI and automation, but fragmented user experience and context",
  },
  {
    id: "servicenow",
    name: "ServiceNow",
    x: 0.76,
    y: 0.2,
    annotation:
      "Deep workflow automation and agents, but complex and siloed systems",
  },
  {
    id: "asana",
    name: "Asana",
    x: 0.2,
    y: 0.28,
    annotation: "Human-centric task management with light AI assistance",
  },
  {
    id: "clickup",
    name: "ClickUp",
    x: 0.28,
    y: 0.16,
    annotation:
      "Flexible task tool with growing AI features, still largely human-driven",
  },
];

function cn(...parts: (string | false | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

type MarkerProps = {
  company: Company;
  isSelected: boolean;
  isHovered: boolean;
  titleId: string;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
};

function MapMarker({
  company,
  isSelected,
  isHovered,
  titleId,
  onSelect,
  onHover,
}: MarkerProps) {
  const isPrimary = company.emphasis === "primary";
  const active = isSelected || isHovered;

  return (
    <div
      className="absolute z-20 flex -translate-x-1/2 flex-col items-center gap-1"
      style={{
        left: `${company.x * 100}%`,
        bottom: `${company.y * 100}%`,
      }}
    >
      <div className="relative flex flex-col items-center">
        {isHovered && !isSelected && (
          <div
            className="animate-tooltip-in pointer-events-none absolute bottom-full left-1/2 z-[60] mb-2 w-[min(260px,calc(100vw-2rem))] max-w-[260px] -translate-x-1/2 rounded-xl border border-neutral-200/90 bg-white px-3 py-2.5 text-left shadow-elevated"
            role="tooltip"
          >
            <p className="text-[11px] font-semibold text-neutral-900">
              {company.name}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-neutral-600">
              {company.annotation}
            </p>
            <p className="mt-2 text-[10px] font-medium text-neutral-400">
              Click for the full note →
            </p>
          </div>
        )}

        <button
          type="button"
          id={`marker-${company.id}`}
          aria-pressed={isSelected}
          aria-describedby={titleId}
          aria-label={`${company.name}. ${company.annotation}`}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(company.id);
          }}
          onMouseEnter={() => onHover(company.id)}
          onMouseLeave={() => onHover(null)}
          onFocus={() => onHover(company.id)}
          onBlur={() => onHover(null)}
          className={cn(
            "relative flex max-w-[min(148px,30vw)] flex-col items-center gap-0.5 rounded-xl border bg-white px-2.5 py-1.5 text-left shadow-sm outline-none transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:ring-neutral-900/20 md:max-w-[168px]",
            isPrimary && "border-monday/40",
            !isPrimary && "border-neutral-200/90",
            isSelected &&
              "z-30 -translate-y-0.5 border-monday shadow-md ring-2 ring-monday/20 ring-offset-2 ring-offset-white",
            !isSelected && isHovered && "z-25 -translate-y-0.5 border-neutral-400 shadow-md",
          )}
        >
          <span
            className={cn(
              "w-full truncate text-center text-[10px] font-semibold leading-tight tracking-tight md:text-[11px]",
              isPrimary ? "text-neutral-900" : "text-neutral-800",
              active && "text-neutral-900",
            )}
          >
            {company.name}
          </span>
          {isPrimary && (
            <span className="text-[8px] font-semibold uppercase tracking-wide text-monday md:text-[9px]">
              Category direction
            </span>
          )}
        </button>
      </div>

      <span
        className={cn(
          "shrink-0 rounded-full transition-all duration-200",
          isPrimary
            ? "h-2.5 w-2.5 bg-monday ring-[3px] ring-monday-muted"
            : "h-2 w-2 bg-neutral-500",
          active && "scale-110",
          isSelected && "ring-2 ring-monday/35 ring-offset-2",
        )}
        aria-hidden
      />
    </div>
  );
}

type MobileTab = "map" | "explore";

export function CompetitiveLandscape() {
  const titleId = useId();
  const rowRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [mobileTab, setMobileTab] = useState<MobileTab>("map");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMPANIES;
    return COMPANIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.annotation.toLowerCase().includes(q),
    );
  }, [query]);

  const selected = COMPANIES.find((c) => c.id === selectedId) ?? null;

  const scrollRowIntoView = useCallback((id: string) => {
    rowRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, []);

  const handleSelect = useCallback(
    (id: string) => {
      setSelectedId(id);
      requestAnimationFrame(() => {
        scrollRowIntoView(id);
        if (typeof window.matchMedia === "function") {
          if (window.matchMedia("(max-width: 1023px)").matches) {
            setMobileTab("explore");
          }
        }
      });
    },
    [scrollRowIntoView],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      className="relative overflow-hidden border-b border-neutral-200/60 bg-gradient-to-b from-white via-[#fafaf8] to-[#f0f0ec]/80"
      aria-labelledby="landscape-heading"
    >
      <p id={titleId} className="sr-only">
        Two-axis map: horizontal axis is how much AI executes work versus only
        assisting; vertical axis is fragmented tools versus one shared system of
        work. Use the map, search, or company list.
      </p>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center lg:mx-auto lg:max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
            Two-axis view
          </p>
          <h2
            id="landscape-heading"
            className="mt-3 text-balance text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl"
          >
            Where each platform sits
          </h2>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-neutral-600 sm:text-base">
            <span className="font-medium text-neutral-800">Horizontal:</span>{" "}
            assistive AI (draft, answer, suggest) versus AI that{" "}
            <span className="font-medium text-neutral-800">executes</span> in
            workflows—triggers, agents, updates to records.{" "}
            <span className="font-medium text-neutral-800">Vertical:</span>{" "}
            work scattered across tools versus one{" "}
            <span className="font-medium text-neutral-800">
              shared system of work
            </span>{" "}
            where humans and AI see the same structure. Hover a dot; click for
            the note.
          </p>
        </div>

        {/* Mobile: Map | Explore */}
        <div
          className="mx-auto mt-10 flex max-w-md justify-center gap-1 rounded-full border border-neutral-200/90 bg-white/90 p-1 shadow-sm lg:hidden"
          role="tablist"
          aria-label="View mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === "map"}
            onClick={() => setMobileTab("map")}
            className={cn(
              "min-h-[44px] flex-1 rounded-full px-4 text-sm font-semibold transition-all duration-200",
              mobileTab === "map"
                ? "bg-neutral-900 text-white shadow-sm"
                : "text-neutral-600 hover:bg-neutral-100",
            )}
          >
            Map
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === "explore"}
            onClick={() => setMobileTab("explore")}
            className={cn(
              "min-h-[44px] flex-1 rounded-full px-4 text-sm font-semibold transition-all duration-200",
              mobileTab === "explore"
                ? "bg-neutral-900 text-white shadow-sm"
                : "text-neutral-600 hover:bg-neutral-100",
            )}
          >
            Explore
          </button>
        </div>

        <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-[1fr_minmax(280px,380px)] lg:items-start lg:gap-10 xl:gap-12">
          {/* Chart card */}
          <div
            className={cn(
              "min-w-0 transition-opacity duration-200",
              mobileTab === "explore" && "hidden lg:block",
            )}
          >
            <div className="overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-elevated ring-1 ring-black/[0.03]">
              <div className="border-b border-neutral-100 bg-neutral-50/70 px-4 py-3 sm:px-5">
                <p className="text-xs font-semibold text-neutral-900">
                  How to read the grid
                </p>
                <ul className="mt-2 list-inside list-disc space-y-2 text-xs leading-snug text-neutral-600 marker:text-neutral-400">
                  <li>
                    <span className="font-medium text-neutral-800">
                      Left → right (assist → execute):
                    </span>{" "}
                    On the left, AI is mainly{" "}
                    <strong className="font-normal text-neutral-700">
                      assistive
                    </strong>
                    —writing, Q&amp;A, suggestions. On the right, the product is
                    built so AI can{" "}
                    <strong className="font-normal text-neutral-700">
                      take actions
                    </strong>{" "}
                    in real workflows (agents, automation, system updates), not
                    only chat beside the work.
                  </li>
                  <li>
                    <span className="font-medium text-neutral-800">
                      Bottom → top (fragmented → unified):
                    </span>{" "}
                    Toward the bottom, work and data sit in{" "}
                    <strong className="font-normal text-neutral-700">
                      separate tools
                    </strong>
                    . Toward the top, humans and AI operate on a{" "}
                    <strong className="font-normal text-neutral-700">
                      shared operational layer
                    </strong>
                    —structured workflows and records everyone sees the same way.
                  </li>
                </ul>
                <p className="mt-2 border-t border-neutral-200/80 pt-2 text-[11px] leading-snug text-neutral-500">
                  Each corner is literally:{" "}
                  <span className="text-neutral-700">
                    how unified the stack is
                  </span>{" "}
                  ×{" "}
                  <span className="text-neutral-700">
                    how much AI executes vs. assists
                  </span>
                  . Dots are judgment calls for discussion, not vendor scores.
                </p>
              </div>

              <div className="relative aspect-[16/9] w-full">
                <div className="absolute inset-0 grid grid-cols-[minmax(2.5rem,2.75rem)_1fr] grid-rows-[1fr_auto] gap-x-0 gap-y-0 px-2 pb-2 pt-2 sm:px-4 sm:pb-3 sm:pt-3 md:grid-cols-[minmax(2.75rem,3rem)_1fr] md:px-5">
                  <div className="flex items-center justify-center border-r border-neutral-200 py-1">
                    <span className="max-h-[min(100%,10rem)] text-center text-[8px] font-semibold leading-snug text-neutral-700 [writing-mode:vertical-rl] sm:text-[9px]">
                      Fragmented tools → shared system of work
                    </span>
                  </div>

                  <div className="relative min-h-0 min-w-0">
                    <div
                      role="presentation"
                      className="absolute inset-0 cursor-default rounded-lg border border-neutral-200 bg-neutral-50/50"
                      onClick={() => setSelectedId(null)}
                    >
                      <div className="absolute inset-1.5 sm:inset-2">
                        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-md border border-neutral-200/80 bg-white">
                          <div className="absolute inset-y-0 left-1/2 z-[1] w-px -translate-x-1/2 bg-neutral-300" />
                          <div className="absolute inset-x-0 top-1/2 z-[1] h-px -translate-y-1/2 bg-neutral-300" />
                        </div>

                        <div className="pointer-events-none absolute left-2 top-2 z-0 max-w-[44%] sm:left-2.5 sm:top-2.5 sm:max-w-[40%]">
                          <p className="text-[9px] font-semibold uppercase tracking-wide text-neutral-500 sm:text-[10px]">
                            Shared · assist
                          </p>
                          <p className="mt-0.5 line-clamp-3 text-[8.5px] leading-snug text-neutral-600 sm:line-clamp-none sm:text-[9.5px]">
                            Same system of record; AI helps more than it runs
                            work end-to-end.
                          </p>
                        </div>
                        <div className="pointer-events-none absolute right-2 top-2 z-0 max-w-[44%] text-right sm:right-2.5 sm:top-2.5 sm:max-w-[40%]">
                          <p className="text-[9px] font-semibold uppercase tracking-wide text-neutral-500 sm:text-[10px]">
                            Shared · execute
                          </p>
                          <p className="mt-0.5 line-clamp-3 text-[8.5px] leading-snug text-neutral-600 sm:line-clamp-none sm:text-[9.5px]">
                            Humans and agents on the same workflows and truth.
                          </p>
                        </div>
                        <div className="pointer-events-none absolute bottom-5 left-2 z-0 max-w-[44%] sm:bottom-6 sm:left-2.5 sm:max-w-[40%]">
                          <p className="text-[9px] font-semibold uppercase tracking-wide text-neutral-500 sm:text-[10px]">
                            Fragmented · assist
                          </p>
                          <p className="mt-0.5 line-clamp-3 text-[8.5px] leading-snug text-neutral-600 sm:line-clamp-none sm:text-[9.5px]">
                            Many tools; people drive; AI stays light.
                          </p>
                        </div>
                        <div className="pointer-events-none absolute bottom-5 right-2 z-0 max-w-[44%] text-right sm:bottom-6 sm:right-2.5 sm:max-w-[40%]">
                          <p className="text-[9px] font-semibold uppercase tracking-wide text-neutral-500 sm:text-[10px]">
                            Fragmented · execute
                          </p>
                          <p className="mt-0.5 line-clamp-3 text-[8.5px] leading-snug text-neutral-600 sm:line-clamp-none sm:text-[9.5px]">
                            Heavy automation; day-to-day context still split.
                          </p>
                        </div>

                        {filtered.map((c) => (
                          <MapMarker
                            key={c.id}
                            company={c}
                            titleId={titleId}
                            isSelected={selectedId === c.id}
                            isHovered={hoveredId === c.id}
                            onSelect={handleSelect}
                            onHover={setHoveredId}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="col-span-2 border-t border-neutral-100 px-1 pt-2 sm:px-0">
                    <div className="flex flex-wrap items-start justify-between gap-x-2 gap-y-1 text-[10px] text-neutral-600 sm:text-xs">
                      <div className="max-w-[48%]">
                        <span className="font-semibold text-neutral-800">
                          Assist
                        </span>
                        <span className="mt-0.5 block text-[9px] leading-snug text-neutral-500 sm:text-[10px]">
                          Drafts, answers, copilots
                        </span>
                      </div>
                      <div className="max-w-[48%] text-right">
                        <span className="font-semibold text-neutral-800">
                          Execute
                        </span>
                        <span className="mt-0.5 block text-[9px] leading-snug text-neutral-500 sm:text-[10px]">
                          Agents, triggers, workflow actions
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p className="px-1 pt-3 text-center text-xs text-neutral-500">
              Tap empty space on the chart to clear.{" "}
              <kbd className="rounded-md border border-neutral-200 bg-neutral-100 px-1.5 py-0.5 font-mono text-[10px]">
                Esc
              </kbd>{" "}
              works too.
            </p>
          </div>

          {/* Explorer panel */}
          <aside
            className={cn(
              "flex min-h-[320px] flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-elevated ring-1 ring-black/[0.03] lg:sticky lg:top-24 xl:top-28",
              mobileTab === "map" && "hidden lg:flex",
            )}
            aria-label="Explore companies"
          >
            <div className="border-b border-neutral-100 bg-gradient-to-b from-neutral-50/80 to-white px-4 py-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-neutral-900">
                    Explore
                  </h3>
                  <p className="mt-0.5 text-xs text-neutral-500">
                    Same list as the dots on the map — search or tap.
                  </p>
                </div>
                {selected && (
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    className="shrink-0 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-medium text-neutral-700 transition hover:bg-neutral-50"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="relative mt-3">
                <svg
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search companies or notes…"
                  className="w-full rounded-xl border border-neutral-200 bg-white py-2.5 pl-10 pr-3 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none ring-0 transition focus:border-neutral-400 focus:ring-2 focus:ring-neutral-900/10"
                  aria-label="Filter companies"
                />
              </div>
              <p className="mt-2 text-[11px] text-neutral-400">
                {filtered.length} of {COMPANIES.length} shown
              </p>
            </div>

            {selected && (
              <div
                className={cn(
                  "border-b px-4 py-4 transition-colors duration-200",
                  selected.emphasis === "primary"
                    ? "border-monday/15 bg-gradient-to-br from-monday-muted/60 to-white"
                    : "border-neutral-100 bg-neutral-50/90",
                )}
              >
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-lg font-semibold text-neutral-900">
                    {selected.name}
                  </span>
                  {selected.emphasis === "primary" && (
                    <span className="rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-monday shadow-sm ring-1 ring-monday/20">
                      Where the category is going
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                  {selected.annotation}
                </p>
              </div>
            )}

            {!selected && (
              <div className="border-b border-neutral-100 bg-neutral-50/40 px-4 py-3 text-xs text-neutral-600">
                Select a company for the full strategic note.
              </div>
            )}

            <ul className="max-h-[min(400px,50vh)] flex-1 list-none space-y-2 overflow-y-auto overscroll-contain px-3 py-3 lg:max-h-[min(480px,calc(100vh-12rem))]">
              {filtered.length === 0 && (
                <li className="rounded-xl border border-dashed border-neutral-200 bg-neutral-50/50 px-4 py-8 text-center text-sm text-neutral-500">
                  No matches. Try a different search.
                </li>
              )}
              {filtered.map((c) => {
                const isSel = selectedId === c.id;
                const isHov = hoveredId === c.id;
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      ref={(el) => {
                        rowRefs.current[c.id] = el;
                      }}
                      onClick={() => handleSelect(c.id)}
                      onMouseEnter={() => setHoveredId(c.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className={cn(
                        "w-full rounded-xl border px-3.5 py-3 text-left transition-all duration-200 ease-out",
                        "focus-visible:ring-2 focus-visible:ring-neutral-900/15 focus-visible:ring-offset-2",
                        c.emphasis === "primary" &&
                          !isSel &&
                          "border-monday/25 bg-monday-muted/25 hover:border-monday/35",
                        c.emphasis !== "primary" &&
                          !isSel &&
                          "border-transparent hover:border-neutral-200 hover:bg-neutral-50",
                        isSel &&
                          "border-monday bg-white shadow-md ring-1 ring-monday/15",
                        !isSel && isHov && "border-neutral-200 bg-neutral-50",
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={cn(
                            "text-sm font-semibold text-neutral-900",
                            isSel && "text-neutral-950",
                          )}
                        >
                          {c.name}
                        </span>
                        {isSel && (
                          <span className="shrink-0 rounded-full bg-monday/10 px-2 py-0.5 text-[10px] font-semibold text-monday">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="mt-1 line-clamp-3 text-left text-xs leading-snug text-neutral-600">
                        {c.annotation}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>

        <blockquote className="mx-auto mt-12 max-w-3xl border-l-2 border-neutral-300 pl-5 text-left text-sm leading-relaxed text-neutral-600 sm:mt-16 sm:pl-6 sm:text-base">
          The shift is not only “more AI,” but AI that can act where teams
          already operate—in a shared system of work, not only in side chats.
        </blockquote>
      </div>
    </section>
  );
}
