import type { Metadata } from "next";
import { PageIntro, PageCTA, SectionHeading } from "@/components/marketing/shared";
import { principles, strengths } from "@/data/content";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "About", description: "Meet SoftNxa Technology and learn our approach to practical, scalable software and long-term technology partnerships.", alternates: { canonical:"/about" } };
const process = [
 {title:"Discover & plan",text:"We listen, understand your process and agree a clear roadmap before development begins."},
 {title:"Design & build",text:"We design understandable screens and deliver working features in stages."},
 {title:"Test & launch",text:"We test with real users, deploy the solution and help your team get started."},
 {title:"Support & grow",text:"We maintain the system and help extend it as your operations evolve."},
];
export default function AboutPage(){
 return <>
  <PageIntro label="About SoftNxa" title={<>Good technology.<br/><span>Real business impact.</span></>} description="We believe technology should make your work simpler, not harder. We build practical digital systems that help companies grow with confidence."/>
  <section className="shell sn-section sn-page-content">
   <div className="sn-about-grid">
     <div><p className="sn-kicker">Who we are</p><h2 className="sn-display">{site.tagline}</h2></div>
     <div><p className="sn-lead">SoftNxa Technology brings software engineering, thoughtful design and intelligent automation together to solve the challenges that growing businesses face.</p><p className="sn-copy">We start with your people and processes, not a pre-built template. Our focus is clear communication, reliable engineering and systems that are useful long after launch.</p></div>
   </div>
   <div className="sn-principle-grid">{principles.map(({title,text,icon:Icon})=><article key={title} className="sn-principle"><Icon size={27} strokeWidth={1.6} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div>
  </section>
  <section className="sn-feature-section"><div className="shell"><SectionHeading label="Our approach" title="Built with you. Not just for you."/><div className="sn-process-grid">{process.map(({title,text})=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
  <section className="shell sn-section"><SectionHeading title="What makes the difference"/><div className="sn-principle-grid">{strengths.map(({title,text,icon:Icon})=><article key={title} className="sn-principle"><Icon size={25} strokeWidth={1.6} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></section>
  <PageCTA/>
 </>;
}
