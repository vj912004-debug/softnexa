import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { OffscreenPause } from "@/components/animations/offscreen-pause";
import { Reveal } from "@/components/animations/reveal";
import { Spotlight } from "@/components/animations/spotlight";
import { ServiceVisual } from "@/components/mockups/service-visuals";
import { services } from "@/data/services";

/* Each card gets the room its drawing needs. */
const layout: Record<string, string> = {
  "custom-software": "sm:col-span-2 lg:col-span-4",
  "website-development": "lg:col-span-2",
  "mobile-apps": "lg:col-span-2",
  "ai-machine-learning": "sm:col-span-2 lg:col-span-2 lg:row-span-2 lg:col-start-5 lg:row-start-1",
  "business-automation": "sm:col-span-2 lg:col-span-3",
  "ui-ux-design": "sm:col-span-2 lg:col-span-3",
  "cloud-backend": "sm:col-span-2 lg:col-span-2",
  "digital-transformation": "sm:col-span-2 lg:col-span-4",
};

export function Services() {
  return (
    <section
      id="services"
      tabIndex={-1}
      aria-labelledby="services-title"
      className="shell py-20 outline-none sm:py-28"
    >
      <Reveal className="grid items-end gap-6 lg:grid-cols-[1.5fr_1fr]">
        <h2 id="services-title" className="display max-w-[14ch]">
          Everything your software needs, under one roof
        </h2>
        <p className="max-w-[44ch] text-lg text-muted lg:pb-2">
          Start with one service or combine several. The same team stays with you from the first
          sketch to daily support.
        </p>
      </Reveal>
      <OffscreenPause className="mt-12 sm:mt-16">
        <Spotlight className="grid grid-flow-dense grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[repeat(6,minmax(0,1fr))]">
          {services.map(({ slug, title, icon: Icon, summary }) => (
            <Link
              key={slug}
              href={`/services/${slug}`}
              className={`spot group flex min-h-[25rem] flex-col overflow-clip transition-transform duration-300 ease-soft active:scale-[0.99] ${layout[slug]}`}
            >
              <div
                aria-hidden="true"
                className="flex min-h-0 flex-1 flex-col overflow-clip p-5 sm:p-7"
              >
                <ServiceVisual slug={slug} />
              </div>
              <div className="relative border-t border-line bg-surface p-5 sm:px-7 sm:py-6">
                <h3 className="flex items-start gap-3 pr-12 text-xl leading-snug tracking-tight">
                  <Icon className="mt-0.5 size-5.5 shrink-0 text-cyan" aria-hidden="true" />
                  {title}
                </h3>
                <p className="mt-2 max-w-[52ch] text-muted">{summary}</p>
                <span
                  aria-hidden="true"
                  className="absolute top-5 right-5 grid size-9 place-items-center overflow-clip rounded-full border border-line-strong transition-colors duration-300 group-hover:border-blue group-hover:bg-blue sm:top-6 sm:right-6"
                >
                  <ArrowUpRight className="col-start-1 row-start-1 size-4.5 transition-transform duration-300 ease-soft group-hover:translate-x-7 group-hover:-translate-y-7" />
                  <ArrowUpRight className="col-start-1 row-start-1 size-4.5 -translate-x-7 translate-y-7 transition-transform duration-300 ease-soft group-hover:translate-0" />
                </span>
              </div>
            </Link>
          ))}
        </Spotlight>
      </OffscreenPause>
    </section>
  );
}
