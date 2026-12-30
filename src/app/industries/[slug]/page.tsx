import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Check, BriefcaseBusiness, ArrowRight } from "lucide-react";
import { PageCTA, SectionHeading } from "@/components/marketing/shared";
import { industryIcons } from "@/components/marketing/industry-cards";
import { getIndustry, industries } from "@/data/industries";
export function generateStaticParams(){return industries.map(({slug})=>({slug}));}
export async function generateMetadata({params}:PageProps<"/industries/[slug]">):Promise<Metadata>{
 const industry=getIndustry((await params).slug);if(!industry)return {};
 return {title:`${industry.title} Software & Automation`,description:industry.intro,alternates:{canonical:`/industries/${industry.slug}`}};
}
export default async function IndustryPage({params}:PageProps<"/industries/[slug]">){
 const industry=getIndustry((await params).slug);if(!industry)notFound();
 const Icon=industryIcons[industry.slug as keyof typeof industryIcons]??BriefcaseBusiness;
 return <>
  <article className="shell sn-detail">
   <Link href="/industries" className="sn-text-link">All industries</Link>
   <div className="sn-detail-top">
    <div><p className="sn-kicker">Industry solutions</p><h1>{industry.title}</h1><p className="sn-lead">{industry.intro}</p><Link className="sn-button sn-button-primary" href={`/plan?industry=${industry.slug}`}>Plan your solution <ArrowRight size={19}/></Link></div>
    <div className="sn-industry-visual"><Icon size={108} strokeWidth={1} aria-hidden="true"/><p>{industry.title}</p><span>Custom software & automation</span></div>
   </div>
   <section className="sn-detail-section"><h2>Common challenges</h2><ul className="sn-checklist">{industry.challenges.map(item=><li key={item}><Check size={20}/>{item}</li>)}</ul></section>
   <section className="sn-detail-section"><h2>Modules we can build</h2><div className="sn-detail-deliverables">{industry.modules.map(module=><div key={module.title}><h3>{module.title}</h3><p>{module.text}</p></div>)}</div></section>
   <section className="sn-workflow-section"><SectionHeading title="A connected workflow" description="Illustrative process — we tailor each stage to your requirements."/><div className="sn-workflow-flow">{industry.flow.map((item,i)=><div key={item}><span>{item}</span>{i<industry.flow.length-1&&<ChevronRight size={22} aria-hidden="true"/>}</div>)}</div></section>
   <div className="sn-detail-next"><Link href="/demo" className="sn-button sn-button-secondary">Try interactive demo</Link><Link href={`/plan?goal=erp&industry=${industry.slug}`} className="sn-button sn-button-primary">Plan an ERP solution</Link></div>
  </article>
  <PageCTA/>
 </>;
}
