"use client";

import { RotateCcw } from "lucide-react";
import { motion, useMotionValue, useSpring, type PanInfo } from "motion/react";
import { useEffect, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { Stamp } from "@/components/ui/stamp";
import { order } from "@/data/sample-order";
import { rupees } from "@/lib/format";
import { spring } from "@/lib/motion";
import { useMedia } from "@/lib/use-media";

type CopyId = "customer" | "stores" | "accounts";

/* `barY` is where each copy sits while it is still a bar of the symbol. */
const copies = [
  {
    id: "customer",
    label: "Customer",
    name: "White original",
    paper: "",
    swatch: "bg-copy-white",
    barY: -60,
  },
  {
    id: "stores",
    label: "Stores",
    name: "Yellow copy",
    paper: "paper-yellow",
    swatch: "bg-copy-yellow",
    barY: 0,
  },
  {
    id: "accounts",
    label: "Accounts",
    name: "Pink copy",
    paper: "paper-pink",
    swatch: "bg-copy-pink",
    barY: 60,
  },
] as const satisfies readonly { id: CopyId; [key: string]: string | number }[];

/** Resting place of each layer, front to back, in px. */
const slots = [
  { x: 0, y: 0, z: 70 },
  { x: 24, y: 47, z: 0 },
  { x: 48, y: 94, z: -70 },
];

/** How far a copy must be pulled before it changes place, in px. */
const THROW = 90;
/** Pointer tilt, in degrees either way. */
const TILT = 5;

export function OrderCopies() {
  const [run, setRun] = useState(0);
  const [stack, setStack] = useState<CopyId[]>(["customer", "stores", "accounts"]);
  const [dragged, setDragged] = useState<CopyId | null>(null);
  /* On touch screens copies move sideways only, so the page still scrolls. */
  const touch = useMedia("(pointer: coarse)");
  const still = useMedia("(prefers-reduced-motion: reduce)");

  /* The intro belongs to the first visit: coming back to this page must not replay it. */
  useEffect(() => () => void delete document.documentElement.dataset.intro, []);

  const tiltX = useSpring(useMotionValue(0), spring.settle);
  const tiltY = useSpring(useMotionValue(0), spring.settle);

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (still || event.pointerType !== "mouse" || dragged) return;
    const box = event.currentTarget.getBoundingClientRect();
    tiltY.set(((event.clientX - box.left) / box.width - 0.5) * 2 * TILT);
    tiltX.set(((event.clientY - box.top) / box.height - 0.5) * -2 * TILT);
  };
  const level = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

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
    delete document.documentElement.dataset.intro;
    setStack(["customer", "stores", "accounts"]);
    setRun((n) => n + 1);
  };

  return (
    <div
      className="mx-auto w-full max-w-[31rem]"
      onPointerMove={onPointerMove}
      onPointerLeave={level}
    >
      <div className="hero-perspective">
        <motion.div className="transform-3d" style={{ rotateX: tiltX, rotateY: tiltY }}>
          <div key={run} className="hero-pose relative grid pr-12 pb-[94px]">
            <div
              aria-hidden="true"
              className="hero-table pointer-events-none absolute -inset-[55%]"
            />
            {copies.map((copy) => {
              const depth = stack.indexOf(copy.id);
              const slot = slots[depth];
              return (
                <motion.div
                  key={copy.id}
                  className="transform-3d [grid-area:1/1]"
                  style={{ zIndex: dragged === copy.id ? 4 : 3 - depth }}
                  initial={false}
                  animate={dragged === copy.id ? { ...slot, z: 110 } : slot}
                  transition={spring.move}
                  aria-hidden={depth !== 0}
                >
                  <div
                    className="separate h-full"
                    style={
                      {
                        "--slot-x": `${slot.x}px`,
                        "--slot-y": `${slot.y}px`,
                        "--slot-z": `${slot.z}px`,
                        "--bar-y": `${copy.barY}px`,
                      } as CSSProperties
                    }
                  >
                    <motion.div
                      className="relative h-full cursor-grab active:cursor-grabbing"
                      drag={touch ? "x" : true}
                      dragSnapToOrigin
                      dragElastic={0.6}
                      dragTransition={{ bounceStiffness: 260, bounceDamping: 28 }}
                      onDragStart={() => {
                        level();
                        setDragged(copy.id);
                      }}
                      onDragEnd={(_, info) => onDragEnd(copy.id, info)}
                      tabIndex={-1}
                      onTap={() => bringToFront(copy.id)}
                    >
                      <div
                        aria-hidden="true"
                        className={`absolute inset-x-1 top-4 bottom-0 ${depth === 2 ? "cast-far" : "cast-near"}`}
                      />
                      <Sheet copy={copy} />
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
            <IntroStamp />
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 mt-8 lg:mt-10">
        <div role="group" aria-label="Choose which copy to read" className="flex flex-wrap gap-1.5">
          {copies.map((copy) => (
            <button
              key={copy.id}
              type="button"
              aria-pressed={stack[0] === copy.id}
              onClick={() => bringToFront(copy.id)}
              className="flex min-h-11 flex-auto items-center justify-center gap-2 rounded-sheet border border-control bg-bg px-1.5 text-[0.95rem] font-medium aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-bg"
            >
              <span
                className={`size-3 border border-[#0b1f1c] ${copy.swatch}`}
                aria-hidden="true"
              />
              {copy.label}
            </button>
          ))}
        </div>
      </div>
      <div className="relative z-10 mt-2 flex items-center justify-between gap-4">
        <p className="text-[0.95rem] text-muted">
          Sample order. Drag a copy away, or pick one to read it.
        </p>
        <button
          type="button"
          onClick={replay}
          aria-label="Play the form again"
          title="Play again"
          className="grid size-11 shrink-0 place-items-center rounded-sheet border border-control bg-bg hover:bg-surface"
        >
          <RotateCcw className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/** Only shown while the intro plays: the stamp, and the joints of the "S" it leaves. */
function IntroStamp() {
  const joint = "intro-only intro-joint absolute h-[21px] w-10";
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-10 grid place-items-center transform-3d [grid-area:1/1]"
    >
      <span
        className={`${joint} bg-copy-white`}
        style={{ translate: "-60px calc(-30px + var(--lift)) 1px" }}
      />
      <span
        className={`${joint} bg-copy-pink`}
        style={{ translate: "60px calc(30px + var(--lift)) 1px" }}
      />
      <span className="absolute" style={{ translate: "0 0 120px" }}>
        <span className="intro-only intro-die size-52 rounded-[4px] border-[10px] border-action bg-[#1b463e] p-8 shadow-[8px_11px_0_#b53c19,34px_48px_56px_rgb(var(--shadow)/0.6)]">
          <span className="block size-full rounded-full bg-action shadow-[inset_-5px_-7px_0_#e2552f,3px_4px_0_#b53c19,6px_8px_0_#b53c19,9px_12px_0_#b53c19,24px_30px_18px_rgb(var(--shadow)/0.55)]" />
        </span>
      </span>
    </div>
  );
}

function Sheet({ copy }: { copy: (typeof copies)[number] }) {
  return (
    <article
      aria-label={`${copy.name}, for ${copy.label.toLowerCase()}`}
      className={`paper ${copy.paper} perforated-top relative h-full border border-[#0b1f1c] select-none`}
    >
      <div className="sheet-content flex h-full flex-col">
        <header className="flex items-end justify-between px-4 pt-5 pb-3 sm:px-5">
          <p className="font-display text-2xl leading-none font-extrabold [font-stretch:115%]">
            Order
          </p>
          <p className="record text-4xl leading-none">{order.no}</p>
        </header>
        <dl className="grid flex-1 grid-cols-2 border-t border-ink">
          <Fields id={copy.id} />
        </dl>
        <footer className="flex h-[47px] items-center justify-between border-t border-dashed border-ink px-4 text-[0.95rem] sm:px-5">
          <span className="font-semibold">{copy.name}</span>
          <span>{copy.label}</span>
        </footer>
      </div>
    </article>
  );
}

function Fields({ id }: { id: CopyId }) {
  if (id === "customer") {
    return (
      <>
        <Field i={0} label="Customer">
          {order.customer}
        </Field>
        <Field i={1} label="Item">
          {order.item}
        </Field>
        <Field i={2} label="Quantity" half>
          {order.qty}
        </Field>
        <Field i={3} label="Rate" half className="border-l">
          {rupees(order.rate)}
        </Field>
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
        <Field label="Quantity" half>
          {order.qty}
        </Field>
        <Field label="Rack" half className="border-l">
          {order.rack}
        </Field>
        <Field label="Pack in">{order.boxes} boxes, 20 in each</Field>
        <Field label="Prices" last>
          Not shown to stores
        </Field>
      </>
    );
  }
  return (
    <>
      <Field label="Bill to">{order.customer}</Field>
      <Field label="Amount" half>
        {rupees(order.subtotal)}
      </Field>
      <Field label="GST 18%" half className="border-l">
        {rupees(order.gst)}
      </Field>
      <Field label="To collect">{rupees(order.total)}</Field>
      <Field label="Invoice" last>
        Ready to create from this order
      </Field>
    </>
  );
}

function Field({
  label,
  children,
  i,
  last,
  half,
  className = "",
}: {
  label: string;
  children: ReactNode;
  i?: number;
  last?: boolean;
  half?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`px-4 pt-2 pb-2.5 sm:px-5 ${last ? "" : "border-b"} ${half ? "" : "col-span-2"} border-rule ${className}`}
    >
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
