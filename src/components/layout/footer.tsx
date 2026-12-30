import { cacheLife } from "next/cache";
import Link from "next/link";
import { BrandIcon, LinkedInIcon } from "@/components/brand/brand-icon";
import { SoftNxaMark, SoftNxaWordmark } from "@/components/brand/logo";
import { site } from "@/config/site";
import { sectionHref, sections } from "@/data/navigation";
import { services } from "@/data/services";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkClass = "inline-flex min-h-9 items-center text-muted transition-colors hover:text-ink";

export function Footer() {
  const contact = [
    { label: "Email", value: site.email, href: site.email && `mailto:${site.email}` },
    { label: "Phone", value: site.phone, href: site.phone && `tel:${site.phone}` },
    { label: "Address", value: site.address, href: null },
  ];
  const social = [
    { name: "LinkedIn", href: site.social.linkedin, icon: <LinkedInIcon className="size-5" /> },
    {
      name: "Instagram",
      href: site.social.instagram,
      icon: <BrandIcon name="Instagram" className="size-5" />,
    },
    {
      name: "WhatsApp",
      href: site.whatsapp && `https://wa.me/${site.whatsapp}`,
      icon: <BrandIcon name="WhatsApp" className="size-5" />,
    },
  ];

  return (
    <footer className="relative overflow-clip border-t border-line bg-surface">
      <div className="shell grid gap-x-10 gap-y-12 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-[1.7fr_0.8fr_1.4fr_1.2fr]">
        <div>
          <p className="flex items-center gap-3">
            <SoftNxaMark className="size-9" />
            <SoftNxaWordmark className="h-8 w-auto" />
            <span className="sr-only">{site.legalName}</span>
          </p>
          <p className="mt-6 max-w-[30ch] text-2xl leading-snug font-medium tracking-tight">
            {site.tagline}
          </p>
          <p className="mt-4 max-w-[38ch] text-muted">{site.description}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 text-base tracking-normal">Company</h2>
          <ul>
            {sections.map(({ id, label }) => (
              <li key={id}>
                <Link href={sectionHref(id)} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Services">
          <h2 className="mb-3 text-base tracking-normal">Services</h2>
          <ul>
            {services.map(({ slug, title }) => (
              <li key={slug}>
                <Link href={`/services/${slug}`} className={linkClass}>
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-base tracking-normal">Contact</h2>
          <dl className="grid gap-3">
            {contact.map(({ label, value, href }) => (
              <div key={label}>
                <dt className="text-sm text-muted">{label}</dt>
                <dd>
                  {value ? (
                    href ? (
                      <a href={href} className="hover:underline">
                        {value}
                      </a>
                    ) : (
                      value
                    )
                  ) : (
                    <span className="text-muted">To be added</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <ul className="mt-5 flex gap-2">
            {social.map(({ name, href, icon }) =>
              href ? (
                <li key={name}>
                  <a
                    href={href}
                    aria-label={name}
                    className="grid size-11 place-items-center rounded-full border border-line-strong hover:border-ink"
                  >
                    {icon}
                  </a>
                </li>
              ) : (
                <li
                  key={name}
                  title={`${name} link to be added`}
                  className="grid size-11 place-items-center rounded-full border border-dashed border-control text-muted"
                >
                  {icon}
                  <span className="sr-only">{name} link to be added</span>
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
      <div className="shell">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line py-6 text-[0.95rem] text-muted">
          <p className="mr-auto">
            © <CurrentYear /> {site.legalName}
          </p>
          <Link href="/privacy" className={linkClass}>
            Privacy Policy
          </Link>
          <Link href="/terms" className={linkClass}>
            Terms &amp; Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
