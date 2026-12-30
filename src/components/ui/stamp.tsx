import { Check, CheckCheck, CircleDashed } from "lucide-react";

/**
 * Yellow = waiting for someone. Pink = confirmed. Blue = finished.
 * Each kind also has its own icon, so colour is never the only signal.
 */
const kinds = {
  waiting: { box: "bg-copy-yellow border-[#131a3a] text-[#131a3a]", Icon: CircleDashed },
  confirmed: { box: "bg-copy-pink border-[#131a3a] text-[#131a3a]", Icon: Check },
  finished: { box: "bg-[#2a35c9] border-[#2a35c9] text-white", Icon: CheckCheck },
} as const;

const statuses = {
  New: "waiting",
  Sent: "waiting",
  "In progress": "waiting",
  Pending: "waiting",
  Approved: "confirmed",
  Reserved: "confirmed",
  Dispatched: "confirmed",
  Paid: "finished",
} as const satisfies Record<string, keyof typeof kinds>;

export type StampStatus = keyof typeof statuses;

export function Stamp({ status, className = "" }: { status: StampStatus; className?: string }) {
  const { box, Icon } = kinds[statuses[status]];
  return (
    <span
      className={`record inline-flex items-center gap-1.5 rounded-sheet border-2 px-2 py-1 text-[0.95rem] leading-none whitespace-nowrap ${box} ${className}`}
    >
      <Icon className="size-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      {status}
    </span>
  );
}
