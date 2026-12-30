import type { Metadata } from "next";
import Link from "next/link";
import { Boxes, Fingerprint, Layers3, Workflow, ArrowUpRight } from "lucide-react";
import { PageCTA, SectionHeading, ServiceCards, ProjectCards } from "@/components/marketing/shared";
import { AnimatedHero } from "@/components/marketing/animated-hero";
import { LandingReveal } from "@/components/marketing/landing-reveal";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { industries } from "@/data/industries";
import { IndustryCards } from "@/components/marketing/industry-cards";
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
      <AnimatedHero />
      <section className="shell sn-section" id="services">
        <LandingReveal>
        <SectionHeading label="What we do" title="Technology, made useful." description="Focused expertise for every stage of your business." action={<Link href="/services" className="sn-text-link">View all services <ArrowUpRight size={18} aria-hidden="true"/></Link>}/>
        <ServiceCards items={featured}/>
        </LandingReveal>
      </section>
      <section className="sn-feature-section" id="solutions">
        <LandingReveal className="shell sn-feature-grid">
          <div><p className="sn-kicker">Solutions built for you</p><h2>Less manual work.<br/>More room to grow.</h2><p>Connect sales, inventory, accounts, approvals and reporting. Build a digital foundation that grows with your business, instead of adding more complexity.</p><div className="sn-feature-actions"><Link href="/solutions" className="sn-button sn-button-secondary">Explore solutions</Link><Link href="/demo" className="sn-button sn-button-primary">Try interactive demo</Link></div></div>
          <div className="sn-benefits">
            {[
              {Icon: Boxes, title:"One connected system", text:"Unify ERP, CRM and business data in one place."},
              {Icon: Workflow, title:"Smarter workflows", text:"Automate repetitive tasks, documents and follow-ups."},
              {Icon: Layers3, title:"Ready to scale", text:"Add modules and integrations as your needs evolve."},
              {Icon: Fingerprint, title:"Designed for your team", text:"Clear interfaces, with appropriate access for each role."},
            ].map(({Icon,title,text}) => <div className="sn-benefit" key={title}><Icon size={25} strokeWidth={1.6} aria-hidden="true"/><div><h3>{title}</h3><p>{text}</p></div></div>)}
          </div>
        </LandingReveal>
      </section>
      <section className="shell sn-section sn-home-industries">
        <LandingReveal><SectionHeading label="Industry expertise" title="Built around your business." description="Explore workflows for the industries we can build for." action={<Link href="/industries" className="sn-text-link">All industries <ArrowUpRight size={18} aria-hidden="true"/></Link>}/><IndustryCards items={industries.slice(0,3)}/></LandingReveal>
      </section>
      <section className="shell sn-section sn-home-work" id="work">
        <LandingReveal>
        <SectionHeading label="Our approach in action" title="See what's possible." description="Explore sample projects that illustrate how we solve real business problems." action={<Link className="sn-text-link" href="/work">Explore our work <ArrowUpRight size={18} aria-hidden="true"/></Link>}/>
        <ProjectCards items={projects}/>
        </LandingReveal>
      </section>
      <PageCTA title="Your next step starts here." />
    </>
  );
}
