import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Boxes, Fingerprint, Layers3, Workflow, ArrowUpRight } from "lucide-react";
import { PageCTA, SectionHeading, ServiceCards, ProjectCards } from "@/components/marketing/shared";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { site, siteUrl } from "@/config/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };
const organization = {
  "@context": "https://schema.org", "@type": "Organization",
  name: site.legalName, url: siteUrl, description: site.description,
  logo: `${siteUrl}/icon.svg`,
  ...(site.email && { email: site.email }), ...(site.phone && { telephone: site.phone }),
  ...(site.address && { address: site.address }),
};
const featured = ["custom-software", "website-development", "ai-machine-learning", "business-automation"].map(slug => services.find(s => s.slug === slug)).filter((s): s is NonNullable<typeof s> => Boolean(s));

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      <section className="sn-hero" id="home">
        <div className="shell sn-hero-grid">
          <div className="sn-hero-copy">
            <p className="sn-kicker">Your technology partner</p>
            <h1>Better software.<br/> <span>Better business.</span></h1>
            <p className="sn-lead">We build powerful ERP & CRM systems, fast websites and intelligent automation that simplify the way your business works.</p>
            <div className="sn-actions"><Link className="sn-button sn-button-primary" href="/contact">Start your project</Link><Link href="/services" className="sn-button sn-button-secondary">Explore services</Link></div>
          </div>
          <div className="sn-hero-art" aria-hidden="true">
            <div className="sn-hero-gridlines"/>
            <div className="sn-orbit sn-orbit-outer"/><div className="sn-orbit sn-orbit-inner"/>
            <div className="sn-art-glow"/>
            <Image src="/core.webp" alt="" width={1000} height={1000} priority className="sn-core-image" />
            <div className="sn-art-detail"><span/><span/><span/></div>
          </div>
        </div>
        <div className="shell sn-hero-bottom"><span>Built around your business.</span><div><span>Custom software</span><span>Digital experiences</span><span>AI & automation</span></div></div>
      </section>
      <section className="shell sn-section" id="services">
        <SectionHeading label="What we do" title="Technology, made useful." description="Focused expertise for every stage of your business." action={<Link href="/services" className="sn-text-link">View all services <ArrowUpRight size={18} aria-hidden="true"/></Link>}/>
        <ServiceCards items={featured}/>
      </section>
      <section className="sn-feature-section" id="solutions">
        <div className="shell sn-feature-grid">
          <div><p className="sn-kicker">Solutions built for you</p><h2>Less manual work.<br/>More room to grow.</h2><p>Connect sales, inventory, accounts, approvals and reporting. Build a digital foundation that grows with your business, instead of adding more complexity.</p><Link href="/solutions" className="sn-button sn-button-secondary">Explore solutions</Link></div>
          <div className="sn-benefits">
            {[
              {Icon: Boxes, title:"One connected system", text:"Unify ERP, CRM and business data in one place."},
              {Icon: Workflow, title:"Smarter workflows", text:"Automate repetitive tasks, documents and follow-ups."},
              {Icon: Layers3, title:"Ready to scale", text:"Add modules and integrations as your needs evolve."},
              {Icon: Fingerprint, title:"Designed for your team", text:"Clear interfaces, with appropriate access for each role."},
            ].map(({Icon,title,text}) => <div className="sn-benefit" key={title}><Icon size={25} strokeWidth={1.6} aria-hidden="true"/><div><h3>{title}</h3><p>{text}</p></div></div>)}
          </div>
        </div>
      </section>
      <section className="shell sn-section" id="work">
        <SectionHeading label="Our approach in action" title="See what's possible." description="Explore sample projects that illustrate how we solve real business problems." action={<Link className="sn-text-link" href="/work">Explore our work <ArrowUpRight size={18} aria-hidden="true"/></Link>}/>
        <ProjectCards items={projects}/>
      </section>
      <PageCTA title="Your next step starts here." />
    </>
  );
}
