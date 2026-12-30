import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceVisual } from "@/components/mockups/service-visuals";
import { ButtonLink } from "@/components/ui/button";
import { site, siteUrl } from "@/config/site";
import { getService, services } from "@/data/services";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: service.title, description: service.summary },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const next = services[(services.indexOf(service) + 1) % services.length];
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: `${siteUrl}/services/${service.slug}`,
    provider: { "@type": "Organization", name: site.legalName, url: siteUrl },
  };

  return (
    <article className="shell pt-[calc(var(--header-h)+2rem)] pb-24 sm:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Link
        href="/#services"
        className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4.5" aria-hidden="true" /> All services
      </Link>
      <div className="mt-8 grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h1 className="text-[clamp(2.5rem,6vw,5.25rem)] leading-none tracking-[-0.045em]">
            {service.title}
          </h1>
          <p className="mt-7 max-w-[52ch] text-lg text-muted sm:text-xl">{service.intro}</p>
          <ButtonLink href="/#contact" className="mt-9">
            Talk about your project
            <ArrowRight
              className="size-5 transition-transform group-hover/button:translate-x-1"
              aria-hidden="true"
            />
          </ButtonLink>
        </div>
        <div
          aria-hidden="true"
          className="group window flex h-[21rem] flex-col overflow-clip p-6 sm:p-9"
        >
          <ServiceVisual slug={service.slug} />
        </div>
      </div>
      <section
        aria-labelledby="fit"
        className="mt-24 grid gap-x-16 gap-y-8 border-t border-line-strong pt-10 lg:grid-cols-[1fr_2fr]"
      >
        <h2 id="fit" className="text-3xl sm:text-4xl">
          A good fit when
        </h2>
        <ul className="grid gap-5 text-xl tracking-tight sm:text-2xl">
          {service.goodFor.map((sign) => (
            <li key={sign} className="flex gap-4">
              <Check className="mt-1 size-6 shrink-0 text-cyan" aria-hidden="true" />
              {sign}
            </li>
          ))}
        </ul>
      </section>
      <section
        aria-labelledby="receive"
        className="mt-20 grid gap-x-16 gap-y-8 border-t border-line-strong pt-10 lg:grid-cols-[1fr_2fr]"
      >
        <h2 id="receive" className="text-3xl sm:text-4xl">
          What you receive
        </h2>
        <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
          {service.deliverables.map(({ title, text }) => (
            <div key={title}>
              <dt className="text-lg font-medium">{title}</dt>
              <dd className="mt-1.5 text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Link
        href={`/services/${next.slug}`}
        className="group mt-24 flex items-center justify-between gap-6 rounded-card border border-line-strong bg-surface p-6 transition-colors hover:border-ink sm:p-10"
      >
        <span>
          <span className="text-muted">Next service</span>
          <span className="mt-1 block text-2xl font-medium tracking-tight sm:text-4xl">
            {next.title}
          </span>
        </span>
        <ArrowRight
          className="size-7 shrink-0 transition-transform group-hover:translate-x-2"
          aria-hidden="true"
        />
      </Link>
    </article>
  );
}
