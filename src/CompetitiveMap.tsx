import { AnimatePresence, motion } from "framer-motion";
import type { CSSProperties } from "react";
import { useState } from "react";

const BLUE = "#0073EA";

const POINTS = [
  {
    id: "monday-now",
    label: "monday.com",
    domain: "monday.com",
    tag: "today",
    x: 80,
    y: 38,
    r: 26,
    isMonday: true,
    why: "monday's biggest advantage right now is the work surface. It's the broadest shared canvas in the market, spanning PMO, HR, Marketing, Sales, and Ops. Agents can see and act across all of it alongside humans on the same boards. On raw agent capability, we're being honest: it's real and growing, but Salesforce and ServiceNow have been at it longer. Our bet is that the platform is the harder thing to build. The agents are coming.",
  },
  {
    id: "monday-next",
    label: "2026+",
    domain: "monday.com",
    tag: "where we're headed",
    x: 88,
    y: 82,
    r: 18,
    isMonday: true,
    isFuture: true,
    why: "The roadmap is straightforward. Keep the platform breadth advantage we already have, and close the agent capability gap fast. When that happens, monday becomes the only place where genuinely capable agents operate across every department on a shared work surface. No one else is building toward that combination.",
  },
  {
    id: "salesforce",
    label: "Salesforce",
    domain: "salesforce.com",
    x: 40,
    y: 80,
    r: 20,
    why: "Agentforce is the most mature agent platform in this group. Genuinely autonomous, deeply trained on CRM workflows, and well-trusted in enterprise. The limitation isn't capability, it's context scope. Agents operate inside deals, tickets, and service records. They don't have visibility into your PMO board, hiring pipeline, or marketing calendar. Powerful within CRM, narrow beyond it.",
  },
  {
    id: "servicenow",
    label: "ServiceNow",
    domain: "servicenow.com",
    x: 35,
    y: 70,
    r: 18,
    why: "Serious AI investment with deep automation in IT and HR service delivery. Agents are capable within those verticals. The gap is that ServiceNow is fundamentally a workflow engine for specific enterprise functions. Teams outside IT and HR don't live here day-to-day, so the shared human-agent work surface is narrow by design.",
  },
  {
    id: "atlassian",
    label: "Atlassian",
    domain: "atlassian.com",
    x: 60,
    y: 50,
    r: 18,
    why: "Rovo agents work within Jira and Confluence, spaces where humans already live, so there's a genuine shared surface for engineering and product teams. The ceiling is that the platform doesn't extend naturally to HR, Marketing, or Operations, which limits the cross-functional context agents can work with.",
  },
  {
    id: "clickup",
    label: "ClickUp",
    domain: "clickup.com",
    x: 56,
    y: 35,
    r: 17,
    why: "Broad feature set with growing AI investment. The task and project layer is shared between humans and AI, but the collaboration is more AI-assist than joint work. Agents suggest and summarize rather than act autonomously on live work. Wide ambition, agent depth not yet there.",
  },
  {
    id: "notion",
    label: "Notion",
    domain: "notion.so",
    x: 52,
    y: 25,
    r: 16,
    why: "Strong knowledge and docs surface with AI features focused on writing and summarizing. Agents can't act on structured work like timelines, task ownership, or cross-team dependencies. A great thinking tool, not yet an action-taking platform for organizational work.",
  },
  {
    id: "asana",
    label: "Asana",
    domain: "asana.com",
    x: 46,
    y: 22,
    r: 16,
    why: "Solid work management with AI that surfaces suggestions alongside human tasks. The model is AI observing and recommending rather than agents working alongside humans on live work. The shared surface exists, the agentic depth doesn't yet.",
  },
  {
    id: "airtable",
    label: "Airtable",
    domain: "airtable.com",
    x: 37,
    y: 27,
    r: 15,
    why: "Flexible and powerful for structured data and custom workflows. AI features are growing but the model is more database query than collaborative agent work. Not a work OS, more of a programmable table with workflow capabilities built on top.",
  },
  {
    id: "smartsheet",
    label: "Smartsheet",
    domain: "smartsheet.com",
    x: 28,
    y: 15,
    r: 14,
    why: "Spreadsheet-first with solid project tracking and automation. AI investment is early compared to the rest of the field. Agents aren't a meaningful part of how people work in Smartsheet today, and the shared human-agent surface is minimal.",
  },
];

const OFFSETS: Record<string, { x: number; y: number }> = {
  "monday-now": { x: 0, y: -34 },
  "monday-next": { x: 0, y: -26 },
  salesforce: { x: 0, y: -28 },
  servicenow: { x: 0, y: 26 },
  atlassian: { x: 24, y: -25 },
  clickup: { x: 22, y: -24 },
  notion: { x: 20, y: 24 },
  asana: { x: -20, y: 24 },
  airtable: { x: -20, y: -23 },
  smartsheet: { x: 0, y: -22 },
};

const W = 760;
const H = 480;
const PAD = { top: 32, right: 36, bottom: 36, left: 48 };
const CW = W - PAD.left - PAD.right;
const CH = H - PAD.top - PAD.bottom;

function toX(v: number): number {
  return PAD.left + (v / 100) * CW;
}

function toY(v: number): number {
  return PAD.top + CH - (v / 100) * CH;
}

type Point = (typeof POINTS)[number];

/** Vendored SVGs in /public/logos — real marks, instant load, no remote fallbacks. */
const BRAND_LOGO_SRC: Record<string, string> = {
  "monday-now": "/logos/monday.svg",
  "monday-next": "/logos/monday.svg",
  salesforce: "/logos/salesforce.svg",
  servicenow: "/logos/servicenow.svg",
  atlassian: "/logos/atlassian.svg",
  clickup: "/logos/clickup.svg",
  notion: "/logos/notion.svg",
  asana: "/logos/asana.svg",
  airtable: "/logos/airtable.svg",
  smartsheet: "/logos/smartsheet.svg",
};

/** Simple Icons are monochrome (dark); invert on dark bubble backgrounds. */
const INVERT_LOGO_ON_DARK = new Set([
  "salesforce",
  "atlassian",
  "clickup",
  "notion",
  "asana",
  "airtable",
]);

function BrandLogo({
  pointId,
  style,
}: {
  pointId: string;
  style?: CSSProperties;
}) {
  return (
    <img
      src={BRAND_LOGO_SRC[pointId]}
      alt=""
      draggable={false}
      style={style}
    />
  );
}

function GridLines() {
  const ticks = [25, 50, 75];
  return (
    <g>
      {ticks.map((v) => (
        <line
          key={`h-${v}`}
          x1={PAD.left}
          x2={PAD.left + CW}
          y1={toY(v)}
          y2={toY(v)}
          stroke="rgba(255,255,255,0.05)"
          strokeWidth={1}
        />
      ))}
      {ticks.map((v) => (
        <line
          key={`v-${v}`}
          x1={toX(v)}
          x2={toX(v)}
          y1={PAD.top}
          y2={PAD.top + CH}
          stroke="rgba(255,255,255,0.05)"
          strokeWidth={1}
        />
      ))}
    </g>
  );
}

function QuadrantShade() {
  const x = toX(50);
  const y = toY(100);
  const w = toX(100) - toX(50);
  const h = toY(50) - toY(100);
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      fill="rgba(0,115,234,0.07)"
      rx={4}
    />
  );
}

function MondayWinsBadge() {
  const text = "MONDAY WINS HERE";
  const fs = 10;
  const padX = 10;
  const padY = 6;
  const tw = text.length * (fs * 0.58) + padX * 2;
  const th = fs + padY * 2;
  const rx0 = toX(100) - tw - 10;
  const ry0 = toY(100) + 10;
  return (
    <g>
      <rect
        x={rx0}
        y={ry0}
        width={tw}
        height={th}
        rx={10}
        fill="rgba(0,115,234,0.14)"
      />
      <text
        x={rx0 + tw / 2}
        y={ry0 + th / 2 + fs * 0.35}
        textAnchor="middle"
        fill="rgba(0,115,234,0.85)"
        fontSize={fs}
        fontWeight={600}
        letterSpacing="0.05em"
        style={{ fontFamily: "inherit" }}
      >
        {text}
      </text>
    </g>
  );
}

function TrajectoryArrow() {
  const now = POINTS.find((p) => p.id === "monday-now")!;
  const next = POINTS.find((p) => p.id === "monday-next")!;
  const x1 = toX(now.x);
  const y1 = toY(now.y);
  const x2 = toX(next.x);
  const y2 = toY(next.y);
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const sx = x1 + ux * (now.r + 5);
  const sy = y1 + uy * (now.r + 5);
  const ex = x2 - ux * (next.r + 8);
  const ey = y2 - uy * (next.r + 8);
  const d = `M ${sx} ${sy} L ${ex} ${ey}`;

  return (
    <g>
      <defs>
        <marker
          id="traj-arrow-head"
          markerWidth="7"
          markerHeight="7"
          refX="5"
          refY="3.5"
          orient="auto"
        >
          <path d="M0,0 L6,3.5 L0,7 Z" fill="rgba(0,115,234,0.5)" />
        </marker>
      </defs>
      <motion.path
        d={d}
        fill="none"
        stroke="rgba(0,115,234,0.4)"
        strokeWidth={1.5}
        strokeDasharray="5 4"
        markerEnd="url(#traj-arrow-head)"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2, ease: "easeInOut" }}
      />
    </g>
  );
}

function Bubble({
  point,
  index,
  selected,
  onToggle,
}: {
  point: Point;
  index: number;
  selected: boolean;
  onToggle: () => void;
}) {
  const cx = toX(point.x);
  const cy = toY(point.y);
  const off = OFFSETS[point.id] ?? { x: 0, y: 0 };
  const lx = cx + off.x;
  const ly = cy + off.y;
  const isMonday = !!point.isMonday;
  const isFuture = !!("isFuture" in point && point.isFuture);
  const imgSize = (point.r - 3) * 2;

  const circleFill = isFuture
    ? "rgba(0,115,234,0.08)"
    : isMonday
      ? "#fff"
      : "rgba(24,23,21,0.96)";
  const circleStroke = isMonday ? BLUE : "rgba(255,255,255,0.14)";
  const sw = isMonday ? (isFuture ? 2 : 2.5) : 1;

  const pillW = point.label.length * 6 + 16;

  return (
    <motion.g
      onClick={onToggle}
      initial={{ scale: 0.3, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 22,
        delay: index * 0.08,
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.94 }}
      style={{
        cursor: "pointer",
        transformOrigin: `${cx}px ${cy}px`,
      }}
    >
      <circle
        cx={cx}
        cy={cy}
        r={point.r}
        fill={circleFill}
        stroke={circleStroke}
        strokeWidth={sw}
        strokeDasharray={isFuture ? "5 3" : undefined}
      />

      <foreignObject
        x={cx - imgSize / 2}
        y={cy - imgSize / 2}
        width={imgSize}
        height={imgSize}
        style={{ pointerEvents: "none" }}
      >
        <div
          xmlns="http://www.w3.org/1999/xhtml"
          style={{
            margin: 0,
            padding: 0,
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            overflow: "hidden",
          }}
        >
          <BrandLogo
            pointId={point.id}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              padding: isMonday ? "10%" : "12%",
              boxSizing: "border-box",
              opacity: isFuture ? 0.4 : 1,
              display: "block",
              filter:
                !isMonday && INVERT_LOGO_ON_DARK.has(point.id)
                  ? "brightness(0) invert(1)"
                  : undefined,
            }}
          />
        </div>
      </foreignObject>

      {selected && (
        <circle
          cx={cx}
          cy={cy}
          r={point.r + 6}
          fill="none"
          stroke={BLUE}
          strokeWidth={1.5}
          strokeOpacity={0.4}
        />
      )}

      {isMonday ? (
        <text
          x={lx}
          y={ly}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={BLUE}
          fontSize={11}
          fontWeight={500}
          style={{ pointerEvents: "none" }}
        >
          {point.label}
        </text>
      ) : (
        <g style={{ pointerEvents: "none" }}>
          <rect
            x={lx - pillW / 2}
            y={ly - 11}
            width={pillW}
            height={22}
            rx={3}
            fill="rgba(8,8,8,0.88)"
          />
          <text
            x={lx}
            y={ly + 4}
            textAnchor="middle"
            fill="rgba(255,255,255,0.72)"
            fontSize={11}
          >
            {point.label}
          </text>
        </g>
      )}
    </motion.g>
  );
}

function YAxisRail() {
  const endLabel: CSSProperties = {
    fontSize: 12,
    fontWeight: 500,
    color: "#c4c4c8",
    textAlign: "center",
    lineHeight: 1.35,
    maxWidth: 88,
  };
  const centerLabel: CSSProperties = {
    fontSize: 12,
    fontWeight: 600,
    color: "#e8e8ea",
    textAlign: "center",
    lineHeight: 1.3,
    maxWidth: 88,
  };
  const fadeLine: CSSProperties = {
    width: 1,
    flex: 1,
    minHeight: 10,
    background:
      "linear-gradient(to bottom, rgba(255,255,255,0.2), rgba(255,255,255,0))",
  };
  const fadeLineUp: CSSProperties = {
    width: 1,
    flex: 1,
    minHeight: 10,
    background:
      "linear-gradient(to top, rgba(255,255,255,0.2), rgba(255,255,255,0))",
  };

  return (
    <div
      style={{
        width: 92,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0,
        padding: "4px 6px",
        alignSelf: "stretch",
        boxSizing: "border-box",
      }}
    >
      <div style={endLabel}>
        autonomous
        <br />
        agents
      </div>
      <div style={fadeLine} />
      <span style={{ fontSize: 12, color: "#8b8b90", lineHeight: 1 }} aria-hidden>
        ↑
      </span>
      <div style={centerLabel}>
        Agent
        <br />
        capability
      </div>
      <span style={{ fontSize: 12, color: "#8b8b90", lineHeight: 1 }} aria-hidden>
        ↓
      </span>
      <div style={fadeLineUp} />
      <div style={endLabel}>
        AI assist
        <br />
        only
      </div>
    </div>
  );
}

function XAxisRow() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "space-between",
        marginTop: 16,
        paddingLeft: 92,
        gap: 16,
      }}
    >
      <div
        style={{
          fontSize: 12,
          fontWeight: 500,
          color: "#c4c4c8",
          maxWidth: 104,
          lineHeight: 1.45,
        }}
      >
        single-function tool
      </div>
      <div style={{ flex: 1, textAlign: "center", minWidth: 0 }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 500,
            color: "#8b8b90",
            letterSpacing: "0.08em",
            marginBottom: 6,
          }}
        >
          ← ——————————— →
        </div>
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: "#e8e8ea",
            lineHeight: 1.4,
            maxWidth: 400,
            margin: "0 auto 6px",
          }}
        >
          AI work platform breadth
        </div>
        <div
          style={{
            fontSize: 12,
            fontWeight: 400,
            color: "#a1a1a6",
            lineHeight: 1.5,
            maxWidth: 400,
            margin: "0 auto",
          }}
        >
          Shared surface where agents and humans work together
        </div>
      </div>
      <div
        style={{
          fontSize: 12,
          fontWeight: 500,
          color: "#c4c4c8",
          textAlign: "right",
          maxWidth: 120,
          lineHeight: 1.45,
        }}
      >
        full work OS, every dept
      </div>
    </div>
  );
}

export default function CompetitiveMap() {
  const [selected, setSelected] = useState<Point | null>(null);

  return (
    <div
      style={{
        width: "100%",
        background: "#0a0a0a",
        borderRadius: 16,
        padding: "28px 28px 24px",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <h2
        style={{
          fontSize: 22,
          fontWeight: 600,
          color: "#fff",
          marginBottom: 6,
          lineHeight: 1.2,
          margin: "0 0 6px 0",
        }}
      >
        Built for how agents and humans work together
      </h2>
      <p
        style={{
          fontSize: 13,
          color: "rgba(255,255,255,0.42)",
          maxWidth: 540,
          lineHeight: 1.6,
          marginBottom: 24,
          margin: "0 0 24px 0",
        }}
      >
        monday.com has the broadest shared surface where agents and humans work
        side by side, across every department. Agent capability is growing fast to
        match.
      </p>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "stretch",
          gap: 0,
        }}
      >
        <YAxisRail />
        <div style={{ flex: 1, minWidth: 0 }}>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            width="100%"
            height="auto"
            style={{ display: "block", verticalAlign: "top" }}
          >
            <GridLines />
            <QuadrantShade />
            <MondayWinsBadge />
            <TrajectoryArrow />
            {POINTS.map((p, i) => (
              <Bubble
                key={p.id}
                point={p}
                index={i}
                selected={selected?.id === p.id}
                onToggle={() =>
                  setSelected((prev) => (prev?.id === p.id ? null : p))
                }
              />
            ))}
          </svg>
        </div>
      </div>

      <XAxisRow />

      <AnimatePresence mode="wait">
        {selected && (
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            style={{
              marginTop: 16,
              padding: "16px 18px",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.09)",
              background: "rgba(255,255,255,0.04)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <BrandLogo
                  pointId={selected.id}
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 4,
                    objectFit: "contain",
                    background: "rgba(255,255,255,0.06)",
                    filter:
                      !selected.isMonday &&
                      INVERT_LOGO_ON_DARK.has(selected.id)
                        ? "brightness(0) invert(1)"
                        : undefined,
                  }}
                />
                <span style={{ fontSize: 14, fontWeight: 500, color: "#fff" }}>
                  {"isFuture" in selected && selected.isFuture
                    ? "monday.com — where we're headed"
                    : selected.label}
                </span>
                {selected.tag && (
                  <span
                    style={{
                      fontSize: 10,
                      padding: "2px 8px",
                      borderRadius: 20,
                      background: "rgba(0,115,234,0.15)",
                      color: BLUE,
                    }}
                  >
                    {selected.tag}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                style={{
                  background: "none",
                  border: "none",
                  color: "rgba(255,255,255,0.28)",
                  fontSize: 22,
                  cursor: "pointer",
                  lineHeight: 1,
                  padding: 0,
                }}
              >
                ×
              </button>
            </div>
            <p
              style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.72,
                margin: 0,
              }}
            >
              {selected.why}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
