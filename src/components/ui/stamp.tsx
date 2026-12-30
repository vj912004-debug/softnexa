import { Check, CheckCheck, CircleDashed } from "lucide-react";

/** What a status means. Each kind also has its own icon, never colour alone. */
const kinds = {
  /** Someone still has to act: yellow */
  waiting: { Icon: CircleDashed, mark: "bg-copy-yellow" },
  /** Agreed or done for now: pink */
  confirmed: { Icon: Check, mark: "bg-copy-pink" },
  /** Closed */
  finished: { Icon: CheckCheck, mark: "bg-ink" },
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

/** Background colour that marks a status next to its name. */
export const statusMark = (status: StampStatus) => kinds[statuses[status]].mark;

/** The stamp itself is always vermilion with dark ink. */
export function Stamp({ status, className = "" }: { status: StampStatus; className?: string }) {
  const { Icon } = kinds[statuses[status]];
  return (
    <span
      className={`record inline-flex items-center gap-1.5 rounded-sheet border-2 border-[#0b1f1c] bg-action px-2 py-1 text-[1rem] leading-none whitespace-nowrap text-[#0b1f1c] ${className}`}
    >
      <Icon className="size-4 shrink-0" strokeWidth={2.75} aria-hidden="true" />
      {status}
    </span>
  );
}
