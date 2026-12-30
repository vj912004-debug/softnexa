"use client";

import { RotateCcw } from "lucide-react";
import { motion, type PanInfo } from "motion/react";
import { useState, type CSSProperties, type ReactNode } from "react";
import { Stamp } from "@/components/ui/stamp";
import { order } from "@/data/sample-order";
import { rupees } from "@/lib/format";
import { spring } from "@/lib/motion";
import { useMedia } from "@/lib/use-media";

type CopyId = "customer" | "stores" | "accounts";

const copies: { id: CopyId; label: string; paper: string; swatch: string; name: string }[] = [
  { id: "customer", label: "Customer", name: "White original", paper: "", swatch: "bg-copy-white" },
  { id: "stores", label: "Stores", name: "Yellow copy", paper: "paper-yellow", swatch: "bg-copy-yellow" },
  { id: "accounts", label: "Accounts", name: "Pink copy", paper: "paper-pink", swatch: "bg-copy-pink" },
];

/** Resting place of each layer, front to back, in px. */
const slots = [
  { x: 0, y: 0 },
  { x: 18, y: 46 },
  { x: 36, y: 92 },
];

const THROW = 90;

export function OrderCopies() {
  const [run, setRun] = useState(0);
  const [stack, setStack] = useState<CopyId[]>(["customer", "stores", "accounts"]);
  const [dragged, setDragged] = useState<CopyId | null>(null);
  /* On touch screens copies move sideways only, so the page still scrolls. */
  const touch = useMedia("(pointer: coarse)");

  const bringToFront = (id: CopyId) =>
    setStack((current) => [id, ...current.filter((other) => other !== id)]);
  const sendToBack = (id: CopyId) =>
    setStack((current) => [...current.filter((other) => other !== id), id]);

  /* Pull the top copy away to see the next one. Pull a lower copy to bring it up. */
  const onDragEnd = (id: CopyId, info: PanInfo) => {
    setDragged(null);
    if (Math.hypot(info.offset.x, info.offset.y) < THROW) return;
    if (stack[0] === id) sendToBack(id);
    else bringToFront(id);
  };

  const replay = () => {
    setStack(["customer", "stores", "accounts"]);
    setRun((n) => n + 1);
  };

  return (
    <div className="mx-auto w-full max-w-[29rem]">
      <div key={run} className="grid pr-9 pb-[92px]">
        {copies.map((copy) => {
          const depth = stack.indexOf(copy.id);
          const slot = slots[depth];
          return (
            <motion.div
              key={copy.id}
              className="[grid-area:1/1]"
              style={{ zIndex: dragged === copy.id ? 4 : 3 - depth }}
              initial={false}
              animate={slot}
              transition={spring.move}
              aria-hidden={depth !== 0}
            >
              <div
                className="separate h-full"
                style={{ "--from-x": `${-slot.x}px`, "--from-y": `${-slot.y}px` } as CSSProperties}
              >
                <motion.div
                  className="h-full cursor-grab active:cursor-grabbing"
                  drag={touch ? "x" : true}
                  dragSnapToOrigin
                  dragElastic={0.6}
                  dragTransition={{ bounceStiffness: 260, bounceDamping: 28 }}
                  onDragStart={() => setDragged(copy.id)}
                  onDragEnd={(_, info) => onDragEnd(copy.id, info)}
                  tabIndex={-1}
                  onTap={() => bringToFront(copy.id)}
                  whileDrag={{ scale: 1.02 }}
                  transition={spring.press}
                >
                  <Sheet copy={copy} />
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-2">
        <div role="group" aria-label="Choose which copy to read" className="flex flex-1 gap-1.5">
          {copies.map((copy) => (
            <button
              key={copy.id}
              type="button"
              aria-pressed={stack[0] === copy.id}
              onClick={() => bringToFront(copy.id)}
              className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-sheet border border-control px-2 text-[0.95rem] font-medium aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-bg"
            >
              <span className={`size-3 border border-[#131a3a] ${copy.swatch}`} aria-hidden="true" />
              {copy.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={replay}
          aria-label="Play the form again"
          title="Play again"
          className="grid size-11 shrink-0 place-items-center rounded-sheet border border-control hover:bg-panel"
        >
          <RotateCcw className="size-5" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-3 text-[0.95rem] text-muted">
        Sample order. Drag a copy away, or pick one to read it.
      </p>
    </div>
  );
}

function Sheet({ copy }: { copy: (typeof copies)[number] }) {
  return (
    <article
      aria-label={`${copy.name}, for ${copy.label.toLowerCase()}`}
      className={`paper ${copy.paper} perforated-top flex h-full flex-col border border-[#131a3a] select-none`}
    >
      <header className="flex items-end justify-between px-4 pt-5 pb-3 sm:px-5">
        <p className="font-display text-2xl leading-none font-extrabold [font-stretch:115%]">Order</p>
        <p className="record text-3xl leading-none text-action">{order.no}</p>
      </header>
      <dl className="flex-1 border-t border-ink">
        <Fields id={copy.id} />
      </dl>
      <footer className="flex h-[46px] items-center justify-between border-t border-dashed border-ink px-4 text-[0.95rem] sm:px-5">
        <span className="font-semibold">{copy.name}</span>
        <span>{copy.label}</span>
      </footer>
    </article>
  );
}

function Fields({ id }: { id: CopyId }) {
  if (id === "customer") {
    return (
      <>
        <Field i={0} label="Customer">{order.customer}</Field>
        <Field i={1} label="Item">{order.item}</Field>
        <div className="grid grid-cols-2">
          <Field i={2} label="Quantity">{order.qty}</Field>
          <Field i={3} label="Rate" className="border-l">{rupees(order.rate)}</Field>
        </div>
        <Field i={4} label={`Total with ${rupees(order.gst)} GST`} last>
          <span className="flex items-center justify-between gap-2">
            <span className="record text-3xl leading-none">{rupees(order.total)}</span>
            <span className="stamp-in inline-block">
              <Stamp status="Approved" className="-rotate-4" />
            </span>
          </span>
        </Field>
      </>
    );
  }
  if (id === "stores") {
    return (
      <>
        <Field label="Pick this item">{order.item}</Field>
        <div className="grid grid-cols-2">
          <Field label="Quantity">{order.qty}</Field>
          <Field label="Rack" className="border-l">{order.rack}</Field>
        </div>
        <Field label="Pack in">{order.boxes} boxes, 20 in each</Field>
        <Field label="Prices" last>Not shown to stores</Field>
      </>
    );
  }
  return (
    <>
      <Field label="Bill to">{order.customer}</Field>
      <div className="grid grid-cols-2">
        <Field label="Amount">{rupees(order.subtotal)}</Field>
        <Field label="GST 18%" className="border-l">{rupees(order.gst)}</Field>
      </div>
      <Field label="To collect">{rupees(order.total)}</Field>
      <Field label="Invoice" last>Ready to create from this order</Field>
    </>
  );
}

function Field({
  label,
  children,
  i,
  last,
  className = "",
}: {
  label: string;
  children: ReactNode;
  i?: number;
  last?: boolean;
  className?: string;
}) {
  return (
    <div className={`px-4 pt-2 pb-2.5 sm:px-5 ${last ? "" : "border-b"} border-rule ${className}`}>
      <dt className="text-[0.9rem] text-muted">{label}</dt>
      <dd
        className={`tnum text-lg leading-snug font-semibold ${i === undefined ? "" : "field-in"}`}
        style={i === undefined ? undefined : ({ "--i": i } as CSSProperties)}
      >
        {children}
      </dd>
    </div>
  );
}
