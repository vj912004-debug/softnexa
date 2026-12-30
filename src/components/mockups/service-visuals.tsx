import { Check, FileText, MousePointer2, Search } from "lucide-react";
import type { ReactNode } from "react";

/* One small drawing per service. They respond when the card is hovered or focused. */

const Move = "transition-transform duration-500 ease-soft";

function Modules() {
  const modules = ["Orders", "Stock", "Purchase", "Jobs", "Accounts", "Reports"];
  return (
    <div className="grid h-full grid-cols-3 content-center gap-2 sm:gap-3">
      {modules.map((name, i) => (
        <div
          key={name}
          className={`${Move} rounded-panel border p-3 text-[0.95rem] sm:p-4 ${
            i === 1
              ? "border-sky bg-blue text-white group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5"
              : "border-line bg-raised text-muted"
          }`}
        >
          {name}
          <span
            className={`mt-3 block h-1 rounded-full ${i === 1 ? "bg-white/70" : "bg-line-strong"}`}
            style={{ width: `${45 + ((i * 23) % 50)}%` }}
          />
        </div>
      ))}
    </div>
  );
}

function Assistant() {
  return (
    <div className="flex h-full flex-col justify-end gap-3 text-[0.95rem] leading-snug">
      <div className="mb-auto hidden pb-6 lg:block">
        <p className="text-muted">Connected to</p>
        <ul className="mt-3 grid gap-2">
          {["Orders", "Stock", "Machine manuals", "Price list"].map((source) => (
            <li
              key={source}
              className="flex items-center justify-between rounded-panel border border-line bg-raised px-4 py-2.5"
            >
              {source}
              <Check className="size-4 text-good" strokeWidth={2.5} />
            </li>
          ))}
        </ul>
      </div>
      <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-raised px-4 py-3">
        Which orders are late this week?
      </p>
      <div
        className={`${Move} max-w-[94%] rounded-2xl rounded-bl-sm border border-line bg-bg px-4 py-3 group-hover:-translate-y-1`}
      >
        <p>Two orders are late: 1042 and 1045. Both are waiting for steel.</p>
        <p className="mt-3 flex items-center gap-2 border-t border-line pt-2.5 text-sm text-muted">
          <FileText className="size-4 text-cyan" /> From: Job board, Stock
        </p>
      </div>
      <p className="mt-1 flex items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-muted">
        <Search className="size-4" /> Ask about your business
      </p>
    </div>
  );
}

function Browser() {
  return (
    <div
      className={`${Move} mt-auto translate-y-6 rounded-t-panel border border-b-0 border-line-strong bg-bg group-hover:translate-y-3 group-focus-visible:translate-y-3`}
    >
      <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
        <span className="h-4 flex-1 rounded-full bg-raised" />
        <span className="h-4 w-8 rounded-full bg-raised" />
      </div>
      <div className="grid grid-cols-[1.3fr_1fr] gap-4 p-4">
        <div>
          <span className="block h-3.5 w-full rounded bg-ink" />
          <span className="mt-1.5 block h-3.5 w-2/3 rounded bg-ink" />
          <span className="mt-3 block h-1.5 w-11/12 rounded bg-line-strong" />
          <span className="mt-1.5 block h-1.5 w-3/4 rounded bg-line-strong" />
          <span className="mt-4 block h-6 w-20 rounded-full bg-blue" />
        </div>
        <div className="rounded-lg bg-[linear-gradient(140deg,#2563ff,#123080_55%,#171a21)]" />
      </div>
    </div>
  );
}

function Phone() {
  return (
    <div
      className={`${Move} mx-auto mt-auto w-44 translate-y-8 rounded-t-[1.75rem] border-[5px] border-b-0 border-[#2b303a] bg-bg p-3 pt-4 group-hover:translate-y-3 group-focus-visible:translate-y-3`}
    >
      {["Site visit", "Repair", "Delivery"].map((task, i) => (
        <div
          key={task}
          className="mb-2 flex items-center justify-between rounded-lg bg-raised px-3 py-2.5 text-sm"
        >
          {task}
          <span
            className={`grid size-5 place-items-center rounded-full ${i < 1 ? "bg-good text-bg" : "border border-control"}`}
          >
            {i < 1 && <Check className="size-3.5" strokeWidth={3} />}
          </span>
        </div>
      ))}
    </div>
  );
}

function Flow() {
  const paths = [
    "M62 40C150 40 130 90 220 90",
    "M62 140C150 140 130 90 220 90",
    "M220 90C320 90 300 40 390 40",
    "M220 90C320 90 300 140 390 140",
  ];
  return (
    <svg viewBox="0 0 450 180" className="h-full w-full">
      <g fill="none" strokeWidth="1.5">
        {paths.map((d) => (
          <path key={d} d={d} stroke="var(--line-strong)" />
        ))}
        {paths.map((d, i) => (
          <path
            key={d}
            d={d}
            pathLength="1"
            stroke="var(--cyan)"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="travel"
            style={{
              animationDuration: "3.2s",
              animationDelay: `${i < 2 ? i * 0.4 : 1.4 + i * 0.3}s`,
            }}
          />
        ))}
      </g>
      <g fontSize="15" fill="var(--ink)" textAnchor="middle">
        {[
          [62, 40, "Order"],
          [62, 140, "Email"],
          [220, 90, "Rule"],
          [390, 40, "Invoice"],
          [390, 140, "Alert"],
        ].map(([x, y, label]) => (
          <g key={label}>
            <rect
              x={Number(x) - 46}
              y={Number(y) - 20}
              width="92"
              height="40"
              rx="10"
              fill={label === "Rule" ? "var(--blue)" : "var(--raised)"}
              stroke="var(--line-strong)"
            />
            <text x={x} y={Number(y) + 5}>
              {label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

function Curve() {
  return (
    <div className="relative h-full">
      <svg viewBox="0 0 450 180" className="h-full w-full" fill="none">
        <path d="M40 150C150 150 170 30 410 30" stroke="var(--ink)" strokeWidth="3" />
        <path d="M40 150H150M170 30H410" stroke="var(--sky)" strokeDasharray="3 5" />
        {[
          [40, 150],
          [410, 30],
        ].map(([x, y]) => (
          <rect
            key={x}
            x={x - 6}
            y={y - 6}
            width="12"
            height="12"
            rx="2"
            fill="var(--bg)"
            stroke="var(--ink)"
            strokeWidth="2"
          />
        ))}
        {[
          [150, 150],
          [170, 30],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="6.5" fill="var(--sky)" />
        ))}
      </svg>
      <MousePointer2
        className={`${Move} absolute bottom-[4%] left-[35%] size-6 fill-ink text-bg group-hover:-translate-y-2 group-hover:translate-x-3`}
      />
    </div>
  );
}

function Stack() {
  const layers = ["Interface", "API", "Database"];
  return (
    <div className="grid h-full grid-cols-[1fr_auto] items-center gap-5">
      <div className="relative h-44">
        {layers.map((name, i) => (
          <svg
            key={name}
            viewBox="0 0 240 90"
            className={`${Move} absolute inset-x-0 w-full overflow-visible ${["group-hover:-translate-y-2.5", "", "group-hover:translate-y-2.5"][i]}`}
            style={{ top: `${i * 3.2}rem`, zIndex: 3 - i }}
          >
            <path
              d="M120 78 8 40v8l112 38 112-38v-8z"
              fill={i === 1 ? "#1a44b8" : "#0c0e13"}
              stroke="var(--line-strong)"
            />
            <path
              d="M120 2 232 40 120 78 8 40z"
              fill={i === 1 ? "var(--blue)" : "var(--raised)"}
              stroke="var(--line-strong)"
            />
          </svg>
        ))}
      </div>
      <div className="grid h-44 grid-rows-[repeat(3,3.2rem)] text-[0.95rem] text-muted">
        {layers.map((name, i) => (
          <span key={name} className={`self-center ${i === 1 ? "text-ink" : ""}`}>
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

function Shift() {
  const rows = [
    { name: "Paper forms", x: 14, r: -5 },
    { name: "Spreadsheets", x: 34, r: 4 },
    { name: "Chat messages", x: 4, r: -2 },
  ];
  return (
    <div className="grid h-full grid-cols-[1fr_auto_1fr] items-center gap-4 text-[0.95rem] sm:gap-8">
      <div className="grid gap-2.5">
        {rows.map(({ name, x, r }) => (
          <span
            key={name}
            className="w-fit max-w-full rounded-lg border border-line-strong bg-raised px-3 py-2 text-muted"
            style={{ translate: `${x}px 0`, rotate: `${r}deg` }}
          >
            {name}
          </span>
        ))}
      </div>
      <svg viewBox="0 0 80 24" className="w-10 sm:w-20" fill="none">
        <path d="M2 12h70m-9-9 9 9-9 9" stroke="var(--cyan)" strokeWidth="2.5" />
      </svg>
      <div className="rounded-panel border border-sky/60 bg-bg p-2">
        {["Orders", "Reports", "Team"].map((name) => (
          <span
            key={name}
            className="flex items-center justify-between rounded-md px-3 py-2 odd:bg-raised"
          >
            {name}
            <Check className="size-4 text-good" strokeWidth={2.5} />
          </span>
        ))}
      </div>
    </div>
  );
}

const visuals: Record<string, () => ReactNode> = {
  "custom-software": Modules,
  "website-development": Browser,
  "mobile-apps": Phone,
  "ai-machine-learning": Assistant,
  "business-automation": Flow,
  "ui-ux-design": Curve,
  "cloud-backend": Stack,
  "digital-transformation": Shift,
};

export function ServiceVisual({ slug }: { slug: string }) {
  const Visual = visuals[slug];
  return Visual ? <Visual /> : null;
}
