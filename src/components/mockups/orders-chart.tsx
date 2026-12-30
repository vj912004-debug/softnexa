"use client";

import { useState } from "react";

const data = [
  { day: "Monday", orders: 14 },
  { day: "Tuesday", orders: 18 },
  { day: "Wednesday", orders: 11 },
  { day: "Thursday", orders: 22 },
  { day: "Friday", orders: 17 },
  { day: "Saturday", orders: 9 },
];
const MAX = 24;

/** Orders per day. Every value is also in the hidden table. */
export function OrdersChart() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <figure>
      <figcaption className="text-[0.95rem] font-medium">Orders this week</figcaption>
      <div aria-hidden="true" className="relative mt-4 h-36 pl-7">
        {[0, 12, 24].map((tick) => (
          <span
            key={tick}
            className="absolute inset-x-0 flex items-center gap-2 text-xs text-muted"
            style={{ bottom: `calc(${(tick / MAX) * 100}% - 0.5rem)` }}
          >
            <span className="tnum w-5 text-right">{tick}</span>
            <span className="h-px flex-1 bg-line" />
          </span>
        ))}
        <div className="relative grid h-full grid-cols-6">
          {data.map(({ day, orders }, i) => (
            <div
              key={day}
              className="relative flex items-end justify-center"
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(null)}
            >
              <span
                className={`w-full max-w-6 rounded-t-sm transition-colors ${active === i ? "bg-[#8fb0ff]" : "bg-[#4a7dff]"}`}
                style={{ height: `${(orders / MAX) * 100}%` }}
              />
              {active === i && (
                <span
                  className="tnum absolute z-10 rounded-lg border border-line-strong bg-raised px-3 py-1.5 text-sm whitespace-nowrap"
                  style={{ bottom: `calc(${(orders / MAX) * 100}% + 0.4rem)` }}
                >
                  <strong className="font-semibold">{orders} orders</strong>{" "}
                  <span className="text-muted">{day}</span>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="mt-2 grid grid-cols-6 pl-7 text-center text-xs text-muted">
        {data.map(({ day }) => (
          <span key={day}>{day.slice(0, 3)}</span>
        ))}
      </div>
      <table className="sr-only">
        <caption>Orders this week, sample data</caption>
        <tbody>
          {data.map(({ day, orders }) => (
            <tr key={day}>
              <th scope="row">{day}</th>
              <td>{orders}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
