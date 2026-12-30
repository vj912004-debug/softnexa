import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro, PageCTA, ProjectCards } from "@/components/marketing/shared";

export const metadata: Metadata = { title: "Our Work", description: "Explore sample software, mobile and AI projects that demonstrate SoftNxa's problem-solving approach.", alternates: { canonical: "/work" } };

export default function WorkPage() {
  return <>
    <PageIntro label="Our work" title={<>From ideas to<br/><span>working software.</span></>} description="See how we approach business challenges through thoughtful design and practical engineering. These sample projects demonstrate our capabilities; they are not client case studies." />
    <section className="shell sn-section sn-page-content"><ProjectCards/></section>
    <section className="shell sn-cta-section"><div className="sn-demo-callout"><div><h2>Try a working example.</h2><p>Explore sample ERP, CRM and automation controls in our interactive demo.</p></div><Link href="/demo" className="sn-button sn-button-secondary">Open interactive demo</Link></div></section>
    <PageCTA title="Let's build your next project."/>
  </>;
}
