import type { Metadata } from "next";
import { PageIntro, PageCTA, ServiceCards } from "@/components/marketing/shared";

export const metadata: Metadata = { title: "Services", description: "Explore custom software, ERP and CRM, website development, mobile apps, AI, automation, design and cloud services.", alternates: { canonical: "/services" } };

export default function ServicesPage() {
  return <>
    <PageIntro label="Services" title={<>The right technology.<br/><span>The right way.</span></>} description="From your first business website to an enterprise system, we design and build practical solutions shaped around your goals." />
    <section className="shell sn-section sn-page-content"><ServiceCards/></section>
    <PageCTA title="Not sure where to start?" description="Tell us what you want to improve. We'll help identify the best approach." />
  </>;
}
