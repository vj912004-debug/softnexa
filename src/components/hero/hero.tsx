import { ButtonLink } from "@/components/ui/button-link";
import { bookCallHref } from "@/config/site";
import { OrderCopies } from "./order-copies";

/* Each line sits at a different width, so three lines close up into one block. */
const lines = [
  { text: "Run your whole", stretch: "70%" },
  { text: "business", stretch: "117%" },
  { text: "in one system.", stretch: "75%" },
];

export function Hero() {
  return (
    <section className="shell grid grid-cols-[minmax(0,1fr)] items-center gap-x-[clamp(2rem,5vw,6rem)] gap-y-12 pt-8 pb-20 sm:pt-12 lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:py-12">
      <div className="@container">
        <h1 className="text-[min(16cqi,7.25rem)] leading-[0.94] font-extrabold">
          {lines.map((line, i) => (
            <span key={line.text} className="block whitespace-nowrap" style={{ fontStretch: line.stretch }}>
              {line.text}
              {i < lines.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-[34ch] text-xl leading-snug text-muted sm:mt-8 sm:text-2xl sm:leading-snug">
          We build software that connects your orders, stock, dispatch and invoices, so your team
          enters things once.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={bookCallHref}>Book a free call</ButtonLink>
          <ButtonLink href="#order-story" variant="secondary">
            See how it works
          </ButtonLink>
        </div>
      </div>
      <OrderCopies />
    </section>
  );
}
