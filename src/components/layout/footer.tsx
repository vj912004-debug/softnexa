import Link from "next/link";
import { SoftNxaMark, SoftNxaWordmark } from "@/components/brand/logo";
import { site } from "@/config/site";
import { sectionHref, sections } from "@/data/navigation";

const featured = [
  ["ERP & CRM software", "/services/custom-software"],
  ["Website development", "/services/website-development"],
  ["Mobile apps", "/services/mobile-apps"],
  ["AI solutions", "/services/ai-machine-learning"],
  ["Business automation", "/services/business-automation"],
];

export function Footer() {
  const social = [
    { title: "LinkedIn", href: site.social.linkedin },
    { title: "Instagram", href: site.social.instagram },
    { title: "WhatsApp", href: site.whatsapp && `https://wa.me/${site.whatsapp}` },
  ];
  return (
    <footer className="sn-footer">
      <div className="shell">
        <div className="sn-footer-grid">
          <div>
            <Link href="/" className="sn-brand" aria-label={site.legalName}>
              <SoftNxaMark className="size-8" /><SoftNxaWordmark className="h-7 w-auto" />
            </Link>
            <p className="sn-footer-description">Custom software, digital experiences and intelligent automation for ambitious businesses.</p>
            {social.some(({href}) => href) && <div className="sn-social">{social.map(({title, href}) => href && <a key={title} href={href}>{title}</a>)}</div>}
          </div>
          <nav aria-label="Company"><h2>Company</h2>{sections.filter(({id}) => id !== "home").map(({id,label}) => <Link href={sectionHref(id)} key={id}>{label}</Link>)}</nav>
          <nav aria-label="Services"><h2>What we do</h2>{featured.map(([label,href]) => <Link href={href} key={href}>{label}</Link>)}<Link href="/services">All services</Link></nav>
          <div><h2>Get in touch</h2><p>Tell us what you&apos;re building.</p><Link href="/plan" className="sn-footer-cta">Start a project</Link><Link href="/demo">Interactive demo</Link><Link href="/faq">Frequently asked questions</Link>
            {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}{site.phone && <a href={`tel:${site.phone}`}>{site.phone}</a>}{site.address && <p>{site.address}</p>}
          </div>
        </div>
        <div className="sn-footer-bottom"><p>© SoftNxa Technology. All rights reserved.</p><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div>
      </div>
    </footer>
  );
}
