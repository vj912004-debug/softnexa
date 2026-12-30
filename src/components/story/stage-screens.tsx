import { Check, Mail, MessageSquareText, Phone, Truck } from "lucide-react";
import type { ReactNode } from "react";
import { order, stages, type StageId } from "@/data/sample-order";
import { rupees } from "@/lib/format";
import type { StoryKit } from "./kit";

type ScreenProps = { kit: StoryKit };

const quiet = "border border-rule bg-bg text-muted";

function Pair({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <dt className="text-[0.86em] text-muted">{label}</dt>
      <dd className="tnum font-semibold">{children}</dd>
    </div>
  );
}

function OrderNo({ kit, className = "" }: ScreenProps & { className?: string }) {
  return (
    <kit.Value id="no" className={`record leading-none ${className}`}>
      {order.no}
    </kit.Value>
  );
}

function Enquiry({ kit }: ScreenProps) {
  const others = [
    { Icon: Phone, from: "Phone call", text: "Asked for a price list" },
    { Icon: Mail, from: "Email", text: "Repeat order question" },
  ];
  return (
    <div className="grid gap-4 @2xl:grid-cols-[1fr_1.35fr] @2xl:items-center @2xl:gap-8">
      <kit.Record className="p-[1.2em] @2xl:order-2">
        <div className="flex items-start justify-between gap-3">
          <OrderNo kit={kit} className="text-[1.8em]" />
          <kit.Stamped status="New" />
        </div>
        <kit.Value id="customer" className="mt-4 font-semibold">
          {order.customer}
        </kit.Value>
        <p className="mt-1 text-[1.08em] leading-snug">
          “We need {order.qty} steel brackets, 40 mm. What is your rate, and when can you deliver?”
        </p>
        <dl className="mt-4 grid grid-cols-[1fr_auto] gap-4 border-t border-rule pt-3">
          <Pair label="Item">
            <kit.Value id="item">{order.item}</kit.Value>
          </Pair>
          <Pair label="Quantity">{order.qty}</Pair>
        </dl>
      </kit.Record>
      <ul className="grid gap-2" aria-label="Other enquiries">
        <li className="flex items-center gap-3 border-2 border-copy-yellow bg-surface p-3">
          <MessageSquareText className="size-5 shrink-0" aria-hidden="true" />
          <span className="font-semibold">WhatsApp message</span>
        </li>
        {others.map(({ Icon, from, text }) => (
          <li key={from} className={`flex items-center gap-3 p-3 ${quiet}`}>
            <Icon className="size-5 shrink-0" aria-hidden="true" />
            <span>
              <span className="block font-semibold">{from}</span>
              {text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Quotation({ kit }: ScreenProps) {
  return (
    <kit.Record className="mx-auto w-full max-w-[38em]">
      <div className="flex items-start justify-between gap-3 p-5">
        <div>
          <OrderNo kit={kit} className="text-[2.1em]" />
          <div>
            <kit.Value id="customer" className="mt-2 font-semibold">
              {order.customer}
            </kit.Value>
          </div>
        </div>
        <kit.Stamped status="Sent" />
      </div>
      <table className="tnum w-full border-y border-ink text-left">
        <thead className="text-[0.86em] text-muted">
          <tr className="border-b border-rule">
            <th scope="col" className="py-2 pr-2 pl-5 font-normal">
              Item
            </th>
            <th scope="col" className="border-l border-rule px-2.5 text-right font-normal">
              Qty
            </th>
            <th scope="col" className="border-l border-rule px-2.5 text-right font-normal">
              Rate
            </th>
            <th
              scope="col"
              className="hidden border-l border-rule pr-5 pl-2.5 text-right font-normal @md:table-cell"
            >
              Amount
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="font-semibold">
            <td className="py-4 pr-2 pl-5">
              <kit.Value id="item">{order.item}</kit.Value>
            </td>
            <td className="border-l border-rule px-2.5 text-right">{order.qty}</td>
            <td className="border-l border-rule px-2.5 text-right">{rupees(order.rate)}</td>
            <td className="hidden border-l border-rule pr-5 pl-2.5 text-right @md:table-cell">
              {rupees(order.subtotal)}
            </td>
          </tr>
        </tbody>
      </table>
      <kit.New className="p-5">
        <dl className="ml-auto grid max-w-[18em] gap-1.5">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd className="tnum">{rupees(order.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>GST 18%</dt>
            <dd className="tnum">{rupees(order.gst)}</dd>
          </div>
          <div className="flex items-end justify-between border-t border-ink pt-2.5">
            <dt className="font-semibold">Total</dt>
            <dd>
              <kit.Value id="amount" className="record text-[2.1em] leading-none">
                {rupees(order.total)}
              </kit.Value>
            </dd>
          </div>
        </dl>
      </kit.New>
    </kit.Record>
  );
}

function Job({ kit }: ScreenProps) {
  return (
    <div className="grid gap-4 @2xl:grid-cols-[1fr_1.4fr_1fr] @2xl:gap-0">
      <div className="@2xl:pr-4">
        <p className="mb-3 font-semibold">Planned</p>
        <div className="grid grid-cols-2 gap-2 @2xl:grid-cols-1">
          <p className={`p-3 ${quiet}`}>
            <span className="record text-[1.08em]">1049</span>
            <br />
            Wall plates
          </p>
          <p className={`p-3 ${quiet}`}>
            <span className="record text-[1.08em]">1050</span>
            <br />
            Pipe clamps
          </p>
        </div>
      </div>
      <div className="@2xl:border-x @2xl:border-rule @2xl:px-4">
        <p className="mb-3 font-semibold">In progress</p>
        <kit.Record className="p-[1.1em]">
          <div className="flex items-start justify-between gap-2">
            <OrderNo kit={kit} className="text-[1.8em]" />
            <kit.Stamped status="In progress" />
          </div>
          <kit.Value id="item" className="mt-4 text-[1.08em] leading-snug font-semibold">
            {order.item}
          </kit.Value>
          <div>
            <kit.Value id="customer">{order.customer}</kit.Value>
          </div>
          <kit.New className="mt-4">
            <dl className="grid grid-cols-2 gap-3 border-t border-rule pt-3">
              <Pair label="Team">Line 2</Pair>
              <Pair label="Due">Friday</Pair>
            </dl>
            <p className="tnum mt-4 flex justify-between text-[0.9em]">
              <span>Made so far</span>
              <span className="font-semibold">90 of {order.qty}</span>
            </p>
            <div className="mt-1.5 h-2.5 border border-ink">
              <kit.Bar value={0.75} className="bg-copy-yellow" />
            </div>
          </kit.New>
        </kit.Record>
      </div>
      <div className="@2xl:pl-4">
        <p className="mb-3 font-semibold">Done</p>
        <p className={`p-3 ${quiet}`}>
          <span className="record text-[1.08em]">1046</span>
          <br />
          Shelf supports
        </p>
      </div>
    </div>
  );
}

function Stock({ kit }: ScreenProps) {
  const { before, inStock, left } = order.stock;
  const cols = "@2xl:grid-cols-[1.7fr_1fr_1fr_1fr]";
  return (
    <div>
      <div className={`hidden px-4 pb-2 text-[0.9em] text-muted @2xl:grid ${cols}`}>
        <span>Item</span>
        <span className="text-right">In stock</span>
        <span className="text-right">Reserved</span>
        <span className="text-right">Left to sell</span>
      </div>
      <OtherItem cols={cols} name="Wall plates" values={[64, 0, 64]} />
      <kit.Record className="my-2">
        <div className={`grid grid-cols-3 items-center gap-y-4 p-4 ${cols}`}>
          <div className="col-span-3 flex items-start justify-between gap-3 @2xl:col-span-1 @2xl:block">
            <div>
              <OrderNo kit={kit} className="text-[1.45em]" />
              <div>
                <kit.Value id="item" className="mt-1 leading-snug font-semibold">
                  {order.item}
                </kit.Value>
              </div>
            </div>
            <span className="@2xl:mt-3 @2xl:inline-block">
              <kit.Stamped status="Reserved" />
            </span>
          </div>
          <Count label="In stock" value={inStock} />
          <Count label="Reserved" value={order.qty} mark />
          <Count label="Left to sell" value={left} />
        </div>
        <kit.New className="border-t border-rule p-4">
          <div className="flex h-7 border border-ink bg-white">
            <div className="h-full w-[60%] border-r border-ink">
              <kit.Bar value={1} className="bg-copy-pink" />
            </div>
          </div>
          <p className="tnum mt-2 flex justify-between text-[0.9em]">
            <span>{order.qty} held for this order</span>
            <span>{left} free</span>
          </p>
          <p className="tnum mt-1 text-[0.9em] text-muted">
            {before} on the shelf + {order.qty} just made = {inStock}
          </p>
        </kit.New>
      </kit.Record>
      <div className="short:@2xl:hidden">
        <OtherItem cols={cols} name="Pipe clamps" values={[310, 40, 270]} />
      </div>
    </div>
  );
}

function OtherItem({ cols, name, values }: { cols: string; name: string; values: number[] }) {
  return (
    <p className={`tnum grid grid-cols-[1fr_auto] p-4 ${cols} ${quiet}`}>
      <span>{name}</span>
      {values.map((value, i) => (
        <span key={i} className={`text-right ${i === 2 ? "" : "hidden @2xl:block"}`}>
          {value}
          {i === 2 && <span className="@2xl:hidden"> left</span>}
        </span>
      ))}
    </p>
  );
}

function Count({ label, value, mark }: { label: string; value: number; mark?: boolean }) {
  return (
    <p className="@2xl:text-right">
      <span className="block text-[0.86em] text-muted @2xl:sr-only">{label}</span>
      <span className={`record text-[1.8em] leading-tight ${mark ? "bg-copy-pink px-1.5" : ""}`}>
        {value}
      </span>
    </p>
  );
}

function Dispatch({ kit }: ScreenProps) {
  const steps = ["Packed", "Loaded", "On the way", "Delivered"];
  return (
    <div className="grid gap-6 @2xl:grid-cols-[1.5fr_1fr] @2xl:items-center @2xl:gap-10">
      <kit.Record>
        <div className="flex items-center justify-between gap-3 border-b-2 border-ink p-4">
          <OrderNo kit={kit} className="text-[2.8em]" />
          <kit.Stamped status="Dispatched" />
        </div>
        <div className="p-[1.1em]">
          <p className="text-[0.86em] text-muted">Deliver to</p>
          <kit.Value
            id="customer"
            className="font-display text-[1.45em] leading-tight font-extrabold [font-stretch:90%]"
          >
            {order.customer}
          </kit.Value>
          <div>
            <kit.Value id="item" className="mt-1">
              {order.item}
            </kit.Value>
          </div>
        </div>
        <kit.New>
          <dl className="grid grid-cols-3 border-t border-ink [&>div]:p-4 [&>div+div]:border-l [&>div+div]:border-rule">
            <Pair label="Quantity">{order.qty}</Pair>
            <Pair label="Boxes">{order.boxes}</Pair>
            <Pair label="Vehicle">{order.vehicle}</Pair>
          </dl>
        </kit.New>
      </kit.Record>
      <ol aria-label="Delivery progress">
        {steps.map((step, i) => (
          <li key={step} className="flex gap-3">
            <span className="flex flex-col items-center">
              <span
                className={`grid size-8 place-items-center border-2 ${
                  i < 2
                    ? "border-ink bg-ink text-bg"
                    : i === 2
                      ? "border-[#0b1f1c] bg-copy-yellow text-[#0b1f1c]"
                      : "border-control"
                }`}
              >
                {i < 2 && <Check className="size-4" strokeWidth={3} aria-hidden="true" />}
                {i === 2 && <Truck className="size-4" aria-hidden="true" />}
              </span>
              {i < steps.length - 1 && (
                <span className={`h-6 w-0.5 ${i < 2 ? "bg-ink" : "bg-control"}`} />
              )}
            </span>
            <span className={`pt-0.5 ${i === 3 ? "text-muted" : "font-semibold"}`}>
              {step}
              {i === 2 && <span className="sr-only"> (now)</span>}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Invoice({ kit }: ScreenProps) {
  return (
    <div className="grid gap-6 @2xl:grid-cols-[1.3fr_1fr] @2xl:items-center @2xl:gap-10">
      <kit.Record torn>
        <div className="flex items-start justify-between gap-3 px-5 pt-6 pb-4">
          <div>
            <p className="font-display text-[1.2em] leading-none font-extrabold [font-stretch:110%]">
              Tax invoice
            </p>
            <p className="record mt-2">{order.invoiceNo}</p>
          </div>
          <kit.Stamped status="Pending" />
        </div>
        <dl className="border-t border-ink [&>div]:px-5 [&>div]:py-2.5">
          <div className="flex items-center justify-between border-b border-rule">
            <dt className="text-muted">From order</dt>
            <dd>
              <OrderNo kit={kit} className="text-[1.2em]" />
            </dd>
          </div>
          <div className="flex justify-between gap-3 border-b border-rule">
            <dt className="text-muted">Bill to</dt>
            <dd>
              <kit.Value id="customer" className="font-semibold">
                {order.customer}
              </kit.Value>
            </dd>
          </div>
          <div className="flex justify-between gap-3 border-b border-rule">
            <dt>
              <kit.Value id="item">{order.item}</kit.Value>
            </dt>
            <dd className="tnum whitespace-nowrap">
              {order.qty} × {rupees(order.rate)}
            </dd>
          </div>
          <div className="flex justify-between border-b border-rule">
            <dt className="text-muted">GST 18%</dt>
            <dd className="tnum">{rupees(order.gst)}</dd>
          </div>
          <div className="flex items-end justify-between !py-4">
            <dt className="font-semibold">To pay</dt>
            <dd>
              <kit.Value id="amount" className="record text-[2.1em] leading-none">
                {rupees(order.total)}
              </kit.Value>
            </dd>
          </div>
        </dl>
      </kit.Record>
      <kit.New>
        <p className="font-semibold">Filled in from the order</p>
        <ul className="mt-3 grid gap-2">
          {["Customer", "Item and quantity", "Rate and GST", "Delivery details"].map((line) => (
            <li key={line} className="flex items-center gap-2.5">
              <Check className="size-5 shrink-0 text-link" strokeWidth={2.5} aria-hidden="true" />
              {line}
            </li>
          ))}
        </ul>
        <p className="mt-4 border-t border-control pt-3 text-muted">
          Typed again by hand: nothing.
        </p>
      </kit.New>
    </div>
  );
}

function Paid({ kit }: ScreenProps) {
  return (
    <div className="grid gap-6 @2xl:grid-cols-[1fr_1.2fr] @2xl:items-center @2xl:gap-10">
      <kit.Record className="p-[1.3em] pt-[1.8em]" torn>
        <div className="flex items-start justify-between gap-3">
          <OrderNo kit={kit} className="text-[1.8em]" />
          <kit.Stamped status="Paid" />
        </div>
        <p className="mt-8 text-[0.9em] text-muted">Received</p>
        <kit.Value id="amount" className="record text-[2.8em] leading-none">
          {rupees(order.total)}
        </kit.Value>
        <div>
          <kit.Value id="customer" className="mt-3 font-semibold">
            {order.customer}
          </kit.Value>
        </div>
        <div>
          <kit.Value id="item">{order.item}</kit.Value>
        </div>
        <p className="tnum mt-6 flex justify-between border-t border-dashed border-ink pt-3 font-semibold">
          <span>Balance</span>
          <span>{rupees(0)}</span>
        </p>
      </kit.Record>
      <kit.New>
        <p className="font-semibold">Everything that happened to order {order.no}</p>
        <ol className="mt-3">
          {stages.map((stage) => (
            <li
              key={stage.id}
              className="flex items-center justify-between gap-3 border-t border-rule py-2"
            >
              <span>{stage.name}</span>
              <Check className="size-5 text-link" strokeWidth={2.5} aria-label="Done" />
            </li>
          ))}
        </ol>
      </kit.New>
    </div>
  );
}

const screens: Record<StageId, (props: ScreenProps) => ReactNode> = {
  enquiry: Enquiry,
  quotation: Quotation,
  job: Job,
  stock: Stock,
  dispatch: Dispatch,
  invoice: Invoice,
  paid: Paid,
};

export function StageScreen({ id, kit }: { id: StageId; kit: StoryKit }) {
  const Screen = screens[id];
  return <Screen kit={kit} />;
}

export function ScreenFrame({
  title,
  fill,
  footer,
  children,
}: {
  title: string;
  fill?: boolean;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      className={`@container cast-far relative border border-control bg-panel ${fill ? "flex h-full flex-col" : ""}`}
    >
      <p className="flex items-center justify-between gap-3 border-b border-rule bg-surface px-4 py-2.5">
        <span className="font-semibold">{title}</span>
        <span className="text-[0.95rem] text-muted">Sample data</span>
      </p>
      <div
        className={`lit p-3 @md:p-5 @2xl:p-8 ${fill ? "flex min-h-0 flex-1 flex-col justify-center @2xl:short:p-5 @2xl:text-[clamp(0.9rem,2.35vh,1.35rem)]" : ""}`}
      >
        {children}
      </div>
      {footer}
    </div>
  );
}
