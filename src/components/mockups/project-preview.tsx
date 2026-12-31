import { Camera, FileText, MapPin, Search } from "lucide-react";
import type { ProjectPreview as Kind } from "@/data/projects";

function Rental() {
  const rows: [string, [number, number, "booked" | "service"][]][] = [
    [
      "Excavator",
      [
        [1, 3, "booked"],
        [5, 2, "service"],
      ],
    ],
    ["Generator", [[2, 4, "booked"]]],
    [
      "Crane",
      [
        [1, 2, "service"],
        [4, 4, "booked"],
      ],
    ],
    [
      "Forklift",
      [
        [3, 3, "booked"],
        [7, 1, "service"],
      ],
    ],
  ];
  return (
    <div className="window w-full max-w-2xl p-4 text-sm sm:p-6 sm:text-[0.95rem]">
      <div className="grid grid-cols-[5.5rem_repeat(7,1fr)] gap-y-2.5 sm:grid-cols-[7rem_repeat(7,1fr)] sm:gap-y-3.5">
        <span />
        {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
          <span key={i} className="text-center text-muted">
            {day}
          </span>
        ))}
        {rows.map(([name, bars]) => (
          <div
            key={name}
            className="col-span-full grid grid-cols-subgrid items-center border-t border-line pt-2.5 sm:pt-3.5"
          >
            <span>{name}</span>
            {bars.map(([from, span, kind]) => (
              <span
                key={from}
                className={`mx-0.5 overflow-clip rounded-md px-1.5 py-2 text-xs whitespace-nowrap sm:px-3 sm:text-[0.95rem] ${kind === "booked" ? "bg-blue text-white" : "border border-dashed border-control text-muted"}`}
                style={{ gridColumn: `${from + 1} / span ${span}`, gridRow: 1 }}
              >
                <span className={kind === "service" ? "max-sm:invisible" : ""}>
                  {span > 1 ? (kind === "booked" ? "Booked" : "Service") : "\u00a0"}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Route() {
  return (
    <div className="relative w-full max-w-2xl">
      <div className="window overflow-clip">
        <svg viewBox="0 0 640 380" className="w-full" fill="none">
          <g stroke="var(--line)" strokeWidth="10">
            <path d="M-10 90H650M-10 210H650M-10 320H650M110-10V390M270-10V390M430-10V390M560-10V390" />
            <path d="M-10 380 300-10" />
          </g>
          <path
            d="M110 320V210H270V90H430V210H560"
            stroke="var(--blue)"
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <path
            d="M110 320V210H270V90H350"
            stroke="var(--cyan)"
            strokeWidth="7"
            strokeLinejoin="round"
          />
          {[
            [110, 320],
            [270, 210],
            [270, 90],
            [430, 210],
            [560, 210],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="10"
              fill={i < 3 ? "var(--cyan)" : "var(--bg)"}
              stroke={i < 3 ? "var(--bg)" : "var(--blue)"}
              strokeWidth="5"
            />
          ))}
          <g transform="translate(350 90)">
            <circle r="20" fill="var(--ink)" />
            <path d="m-7-6 15 6-15 6 3.5-6z" fill="var(--bg)" />
          </g>
        </svg>
      </div>
      <div className="window mt-3 p-4 text-[0.95rem] sm:absolute sm:-right-6 sm:-bottom-8 sm:mt-0 sm:w-52">
        <p className="flex items-center gap-2 font-medium">
          <MapPin className="size-4 text-cyan" /> Stop 4 of 5
        </p>
        <p className="mt-1 text-muted">Six boxes to unload</p>
        <p className="mt-3 flex items-center justify-center gap-2 rounded-full bg-blue py-2 text-white">
          <Camera className="size-4" /> Take photo
        </p>
      </div>
    </div>
  );
}

function Service() {
  return (
    <div className="w-72 rounded-[2.25rem] border-[7px] border-[#2b303a] bg-bg p-4 pt-7 text-[0.95rem] shadow-[0_50px_90px_-30px_#000] sm:w-80">
      <p className="text-lg font-medium tracking-tight">Pump 7: no pressure</p>
      <div className="mt-4 grid gap-3 leading-snug">
        <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-blue px-3.5 py-2.5 text-white">
          What do I check first?
        </p>
        <div className="rounded-2xl rounded-bl-sm bg-raised px-3.5 py-3">
          <ol className="grid list-decimal gap-1.5 pl-4">
            <li>Close the inlet valve.</li>
            <li>Clean the inlet filter.</li>
            <li>Restart and read the gauge.</li>
          </ol>
          <p className="mt-3 flex items-center gap-2 border-t border-line pt-2.5 text-sm text-muted">
            <FileText className="size-4 text-cyan" /> Pump manual, page 18
          </p>
        </div>
        <p className="mt-10 flex items-center gap-2 rounded-full border border-line-strong px-3.5 py-2.5 text-muted">
          <Search className="size-4" /> Ask about this job
        </p>
      </div>
    </div>
  );
}

const previews = { rental: Rental, route: Route, service: Service } satisfies Record<Kind, unknown>;
const stages: Record<Kind, string> = {
  rental: "bg-[linear-gradient(150deg,#16306f,#0d1530_60%)]",
  route: "bg-[linear-gradient(150deg,#0f3b4b,#0a1a24_60%)]",
  service: "bg-[linear-gradient(150deg,#2b2566,#12122a_60%)]",
};

/** Illustrative screen for a project, drawn in code. */
export function ProjectPreview({ kind, className = "" }: { kind: Kind; className?: string }) {
  const Preview = previews[kind];
  return (
    <div
      aria-hidden="true"
      className={`sn-preview sn-preview-${kind} grid place-items-center overflow-clip p-5 sm:p-12 ${stages[kind]} ${className}`}
    >
      <Preview />
    </div>
  );
}
