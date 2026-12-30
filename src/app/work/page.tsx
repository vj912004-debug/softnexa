import type { Metadata } from "next";
import { PageIntro, PageCTA, ProjectCards } from "@/components/marketing/shared";

export const metadata: Metadata = { title: "Our Work", description: "Explore sample software, mobile and AI projects that demonstrate SoftNxa's problem-solving approach.", alternates: { canonical: "/work" } };

export default function WorkPage() {
  return <>
    <PageIntro label="Our work" title={<>From ideas to<br/><span>working software.</span></>} description="See how we approach business challenges through thoughtful design and practical engineering. These sample projects demonstrate our capabilities; they are not client case studies." />
    <section className="shell sn-section sn-page-content"><ProjectCards/></section>
    <PageCTA title="Let's build your next project."/>
  </>;
}
