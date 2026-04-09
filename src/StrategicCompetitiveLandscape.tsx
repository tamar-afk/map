import {
  Bot,
  CheckCircle2,
  Circle,
  Sparkles,
  XCircle,
} from "lucide-react";

function cn(...parts: (string | false | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

type LegendKind = "native" | "partial" | "gap";

type PlotPoint = {
  id: string;
  label: string;
  /** 0 = fragmented (left), 1 = seamless (right) */
  x: number;
  /** 0 = narrow (bottom), 1 = unified & deep (top) */
  y: number;
  legend: LegendKind;
  emphasis?: "leader";
};

const POINTS: PlotPoint[] = [
  {
    id: "monday",
    label: "monday.com",
    x: 0.93,
    y: 0.94,
    legend: "native",
    emphasis: "leader",
  },
  { id: "salesforce", label: "Salesforce", x: 0.18, y: 0.8, legend: "gap" },
  { id: "servicenow", label: "ServiceNow", x: 0.26, y: 0.74, legend: "gap" },
  { id: "atlassian", label: "Atlassian", x: 0.71, y: 0.52, legend: "partial" },
  { id: "notion", label: "Notion", x: 0.78, y: 0.46, legend: "partial" },
  { id: "airtable", label: "Airtable", x: 0.72, y: 0.36, legend: "partial" },
  { id: "asana", label: "Asana", x: 0.16, y: 0.2, legend: "gap" },
  { id: "clickup", label: "ClickUp", x: 0.24, y: 0.14, legend: "gap" },
  { id: "smartsheet", label: "Smartsheet", x: 0.21, y: 0.1, legend: "gap" },
];

function LegendIcon({ kind }: { kind: LegendKind }) {
  if (kind === "native") {
    return <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" strokeWidth={2} />;
  }
  if (kind === "partial") {
    return (
      <Circle className="h-4 w-4 shrink-0 text-amber-400" strokeWidth={2} />
    );
  }
  return <XCircle className="h-4 w-4 shrink-0 text-red-400" strokeWidth={2} />;
}

function CompetitorChip({
  point,
}: {
  point: PlotPoint;
}) {
  const isLeader = point.emphasis === "leader";

  if (isLeader) {
    return (
      <div className="relative flex items-start gap-2">
        <div className="relative animate-leader-pulse rounded-2xl bg-gradient-to-br from-cyan-400/40 via-violet-500/50 to-cyan-500/30 p-[2px] shadow-[0_0_28px_rgba(56,189,248,0.45)]">
          <div className="relative flex items-center gap-2 rounded-[14px] bg-[#0F1117] px-3 py-2.5 pr-2">
            <CheckCircle2
              className="absolute -right-1 -top-1 h-4 w-4 text-sky-400 drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]"
              aria-hidden
            />
            <div className="flex flex-col gap-1">
              <span className="bg-gradient-to-r from-cyan-200 via-white to-violet-200 bg-clip-text text-base font-bold tracking-tight text-transparent sm:text-lg">
                monday.com
              </span>
              <span className="inline-flex w-fit items-center gap-1 rounded-full bg-violet-500/25 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-violet-100 ring-1 ring-violet-400/50">
                <Sparkles className="h-3 w-3 text-amber-200" />
                Definitive Leader
              </span>
            </div>
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/35 to-violet-600/45 ring-1 ring-cyan-400/60"
              aria-hidden
            >
              <Bot
                className="h-7 w-7 text-cyan-100 animate-agent-float"
                strokeWidth={1.5}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-0.5">
      <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 opacity-[0.72] grayscale backdrop-blur-sm transition hover:opacity-90">
        <LegendIcon kind={point.legend} />
        <span className="max-w-[7rem] truncate text-[10px] font-medium text-white/85 sm:text-[11px]">
          {point.label}
        </span>
      </div>
    </div>
  );
}

export function StrategicCompetitiveLandscape() {
  return (
    <div className="w-full text-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
        <header className="text-center">
          <h1 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
            Where we stand. Where we lead.
          </h1>
          <p className="mt-3 text-sm font-medium uppercase tracking-[0.25em] text-white/45">
            Competitive Intelligence: Snapshot
          </p>
        </header>

        <div className="mt-10 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0F1117] shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_24px_80px_-12px_rgba(0,0,0,0.65)]">
          <div className="border-b border-white/[0.06] bg-gradient-to-b from-white/[0.04] to-transparent px-4 py-4 sm:px-6">
            <p className="text-center text-xs text-white/50">
              Strategic landscape — information depth vs. collaboration integration
            </p>
          </div>

          <div className="relative px-3 pb-4 pt-2 sm:px-6 sm:pb-6">
            {/* Y-axis label */}
            <div className="pointer-events-none absolute left-1 top-1/2 z-10 hidden -translate-y-1/2 sm:left-2 sm:block">
              <span className="block max-w-[2.5rem] text-center text-[9px] font-semibold uppercase leading-snug tracking-wider text-white/40 [writing-mode:vertical-rl] sm:max-w-none sm:text-[10px]">
                Information Depth &amp; Shared Context
              </span>
            </div>

            <div className="relative mx-auto max-w-[min(100%,520px)] sm:ml-8 sm:mr-2 sm:max-w-[560px]">
              {/* Y scale ticks */}
              <div className="pointer-events-none absolute -left-1 bottom-0 top-8 flex flex-col justify-between text-[9px] font-medium text-white/35 sm:left-0">
                <span>Unified &amp; Deep</span>
                <span className="opacity-0 select-none" aria-hidden>
                  ·
                </span>
                <span>Narrow</span>
              </div>

              <div className="relative ml-6 mt-8 aspect-square sm:ml-8 sm:mt-10">
                {/* Plot frame */}
                <div className="absolute inset-0 rounded-xl border border-white/[0.1] bg-gradient-to-br from-[#151922] to-[#0c0e14]">
                  {/* Quadrant tint */}
                  <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 rounded-xl">
                    <div className="rounded-tl-xl bg-violet-500/[0.04]" />
                    <div className="rounded-tr-xl bg-cyan-500/[0.06]" />
                    <div className="rounded-bl-xl bg-slate-500/[0.05]" />
                    <div className="rounded-br-xl bg-indigo-500/[0.04]" />
                  </div>
                  {/* Crosshair */}
                  <div className="pointer-events-none absolute inset-0">
                    <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/15 to-transparent" />
                    <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                  </div>

                  {/* Quadrant titles */}
                  <p className="pointer-events-none absolute left-2 top-2 max-w-[42%] text-[9px] font-semibold leading-tight text-white/35 sm:left-3 sm:top-3 sm:max-w-[38%] sm:text-[10px]">
                    Siloed Specialists
                  </p>
                  <p className="pointer-events-none absolute right-2 top-2 max-w-[42%] text-right text-[9px] font-semibold leading-tight text-cyan-300/50 sm:right-3 sm:top-3 sm:max-w-[40%] sm:text-[10px]">
                    <span className="text-cyan-200/90">Unified Robust Platform</span>
                    <span className="mt-0.5 block text-[8px] font-normal text-white/35">
                      Leadership Zone
                    </span>
                  </p>
                  <p className="pointer-events-none absolute bottom-10 left-2 max-w-[42%] text-[9px] font-semibold leading-tight text-white/35 sm:bottom-12 sm:left-3 sm:max-w-[38%] sm:text-[10px]">
                    Task-Focused Tools
                  </p>
                  <p className="pointer-events-none absolute bottom-10 right-2 max-w-[42%] text-right text-[9px] font-semibold leading-tight text-white/35 sm:bottom-12 sm:right-3 sm:max-w-[38%] sm:text-[10px]">
                    Contextual Players
                  </p>
                </div>

                {/* Points layer */}
                <div className="absolute inset-[3%] sm:inset-[4%]">
                  {POINTS.map((p) => (
                    <div
                      key={p.id}
                      className={cn(
                        "absolute z-10 -translate-x-1/2 -translate-y-1/2",
                        p.emphasis === "leader" && "z-20",
                      )}
                      style={{
                        left: `${p.x * 100}%`,
                        top: `${(1 - p.y) * 100}%`,
                      }}
                    >
                      <CompetitorChip point={p} />
                    </div>
                  ))}
                </div>
              </div>

              {/* X-axis label */}
              <div className="mt-2 text-center sm:mt-3">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-white/40">
                  People &amp; Agent Collaboration
                </p>
                <div className="mt-1 flex justify-between px-1 text-[9px] font-medium text-white/35 sm:text-[10px]">
                  <span>Fragmented</span>
                  <span>Seamless &amp; Integrated</span>
                </div>
              </div>
            </div>

            {/* Mobile Y label */}
            <p className="mt-4 text-center text-[10px] font-semibold uppercase tracking-widest text-white/40 sm:hidden">
              Information Depth &amp; Shared Context
            </p>
          </div>

          {/* Legend */}
          <div className="border-t border-white/[0.06] bg-black/20 px-4 py-4 sm:px-6">
            <p className="mb-3 text-center text-[10px] font-semibold uppercase tracking-widest text-white/35">
              Legend
            </p>
            <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-8">
              <div className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                <span className="text-xs text-white/75">
                  Native &amp; Integrated Flow
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2">
                <Circle className="h-4 w-4 shrink-0 text-amber-400" />
                <span className="text-xs text-white/75">
                  Connected but Partial
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2">
                <XCircle className="h-4 w-4 shrink-0 text-red-400" />
                <span className="text-xs text-white/75">
                  Capability Gap / Fragmented
                </span>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="border-t border-white/[0.06] bg-gradient-to-br from-cyan-950/20 via-[#0F1117] to-violet-950/25 px-4 py-5 sm:px-8 sm:py-6">
            <div className="mx-auto max-w-3xl rounded-xl border border-cyan-500/20 bg-white/[0.03] px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:px-6 sm:py-5">
              <p className="text-sm leading-relaxed text-white/85 sm:text-base">
                monday.com is the only platform that offers a unified architecture
                where agents and humans work together with full shared context.
                While others operate in silos, monday provides the widest coverage
                with the lowest barrier to adoption.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-[11px] text-white/35">
          Illustrative strategic view for internal discussion.
        </p>
      </div>
    </div>
  );
}
