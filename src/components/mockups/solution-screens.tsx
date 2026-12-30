import {
  AlertTriangle,
  Check,
  Clock,
  Download,
  FileText,
  LayoutGrid,
  Package,
  Search,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";

import { OrdersChart } from "./orders-chart";

const status = {
  done: { Icon: Check, color: "text-good" },
  waiting: { Icon: Clock, color: "text-warn" },
  late: { Icon: AlertTriangle, color: "text-bad" },
};

function Status({ kind, children }: { kind: keyof typeof status; children: string }) {
  const { Icon, color } = status[kind];
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <Icon className={`size-4 ${color}`} aria-hidden="true" />
      {children}
    </span>
  );
}

export function OperationsScreen() {
  const nav = [
    { Icon: LayoutGrid, label: "Today" },
    { Icon: Package, label: "Orders" },
    { Icon: Truck, label: "Dispatch" },
    { Icon: Users, label: "Customers" },
    { Icon: FileText, label: "Invoices" },
  ];
  const orders: [string, string, keyof typeof status, string][] = [
    ["1048", "Steel brackets", "done", "Dispatched"],
    ["1047", "Pipe clamps", "waiting", "In production"],
    ["1045", "Wall plates", "late", "Waiting for steel"],
  ];
  return (
    <div className="grid h-full md:grid-cols-[10.5rem_1fr]">
      <ul className="hidden gap-1 self-start p-3 text-[0.95rem] md:grid">
        {nav.map(({ Icon, label }, i) => (
          <li
            key={label}
            className={`flex items-center gap-2.5 rounded-lg px-3 py-2 ${i === 0 ? "bg-raised" : "text-muted"}`}
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
      <div className="grid content-start gap-4 border-line p-4 sm:p-6 md:border-l">
        <dl className="grid grid-cols-3 gap-2 sm:gap-4">
          {[
            ["Open orders", "24"],
            ["Ready to ship", "7"],
            ["Need attention", "2"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-panel border border-line bg-bg p-3 sm:p-4">
              <dt className="text-sm leading-tight text-muted">{label}</dt>
              <dd className="mt-1 text-3xl font-medium tracking-tight">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-4 xl:grid-cols-2">
          <div className="rounded-panel border border-line bg-bg p-4">
            <OrdersChart />
          </div>
          <div className="rounded-panel border border-line bg-bg p-4 text-[0.95rem]">
            <p className="font-medium">Latest orders</p>
            <ul className="mt-2">
              {orders.map(([no, item, kind, label]) => (
                <li
                  key={no}
                  className="flex flex-wrap justify-between gap-x-3 border-t border-line py-2.5 first:border-0"
                >
                  <span>
                    <span className="tnum text-muted">{no}</span> {item}
                  </span>
                  <Status kind={kind}>{label}</Status>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PortalScreen() {
  const steps = [
    ["Order confirmed", "Mon"],
    ["Made and checked", "Wed"],
    ["Out for delivery", "Today"],
    ["Delivered", ""],
  ];
  return (
    <div className="grid h-full content-start gap-5 p-5 sm:p-8 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <p className="text-muted">Order 1048</p>
        <p className="mt-1 text-3xl font-medium tracking-tight">Arriving today</p>
        <ol className="mt-7">
          {steps.map(([label, when], i) => (
            <li key={label} className="flex gap-4">
              <span className="flex flex-col items-center">
                <span
                  className={`grid size-7 place-items-center rounded-full ${i < 2 ? "bg-good text-bg" : i === 2 ? "bg-blue text-white" : "border border-control"}`}
                >
                  {i < 2 && <Check className="size-4" strokeWidth={3} aria-hidden="true" />}
                  {i === 2 && <Truck className="size-4" aria-hidden="true" />}
                </span>
                {i < 3 && <span className={`h-8 w-px ${i < 2 ? "bg-good" : "bg-control"}`} />}
              </span>
              <span className={`flex flex-1 justify-between ${i === 3 ? "text-muted" : ""}`}>
                {label} <span className="text-muted">{when}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <div className="grid content-start gap-3">
        {["Invoice", "Delivery note", "Warranty card"].map((name) => (
          <p
            key={name}
            className="flex items-center gap-3 rounded-panel border border-line bg-bg p-4"
          >
            <FileText className="size-5 text-sky" aria-hidden="true" />
            <span className="flex-1">{name}</span>
            <Download className="size-4.5 text-muted" aria-hidden="true" />
          </p>
        ))}
        <p className="rounded-panel bg-raised p-4 text-[0.95rem]">
          <span className="block font-medium">Order the same again?</span>
          <span className="text-muted">120 pieces, same rate and address.</span>
        </p>
      </div>
    </div>
  );
}

export function AssistantScreen() {
  return (
    <div className="grid h-full lg:grid-cols-[1.15fr_1fr]">
      <div className="hidden border-r border-line p-8 lg:block">
        <p className="flex items-center gap-2.5 text-muted">
          <FileText className="size-4.5" aria-hidden="true" /> Machine manual, page 42
        </p>
        <p className="mt-6 text-xl font-medium tracking-tight">Changing the drive belt</p>
        <div className="mt-4 grid gap-3 text-[0.95rem] text-muted">
          <p>Switch off the machine and lock the main power before opening the cover.</p>
          <p className="rounded-md bg-blue/25 p-2 text-ink">
            Change the drive belt after every 500 hours of use, or sooner if you see cracks.
          </p>
          <p>Check the tension after ten minutes of running and adjust it if needed.</p>
        </div>
      </div>
      <div className="flex flex-col justify-end gap-3 p-5 text-[0.98rem] sm:p-8">
        <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-blue px-4 py-3 text-white">
          When should we change the belt on machine 3?
        </p>
        <div className="max-w-[92%] rounded-2xl rounded-bl-sm bg-raised px-4 py-3">
          <p>Every 500 hours. Machine 3 is at 480 hours, so plan it for this week.</p>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted">
            <Sparkles className="size-4 text-cyan" aria-hidden="true" /> Manual page 42, machine log
          </p>
        </div>
        <p className="mt-2 flex items-center gap-2.5 rounded-full border border-line-strong px-4 py-3 text-muted">
          <Search className="size-4" aria-hidden="true" /> Ask a question
        </p>
      </div>
    </div>
  );
}
