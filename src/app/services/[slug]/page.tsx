import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceVisual } from "@/components/mockups/service-visuals";
import { CheckList, PageCTA } from "@/components/marketing/shared";
import { site, siteUrl } from "@/config/site";
import { getService, services } from "@/data/services";

export function generateStaticParams(){return services.map(({slug}) => ({slug}));}
export async function generateMetadata({params}:PageProps<"/services/[slug]">):Promise<Metadata>{
 const service=getService((await params).slug);
 if(!service)return {};
 return {title:service.title,description:service.summary,alternates:{canonical:`/services/${service.slug}`},openGraph:{title:service.title,description:service.summary}};
}
export default async function ServicePage({params}:PageProps<"/services/[slug]">){
 const service=getService((await params).slug);
 if(!service)notFound();
 const next=services[(services.indexOf(service)+1)%services.length];
 const schema={"@context":"https://schema.org","@type":"Service",name:service.title,description:service.summary,url:`${siteUrl}/services/${service.slug}`,provider:{"@type":"Organization",name:site.legalName,url:siteUrl}};
 return <>
  <article className="shell sn-detail">
   <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
   <Link href="/services" className="sn-text-link">All services</Link>
   <div className="sn-detail-top"><div><p className="sn-kicker">Our services</p><h1>{service.title}</h1><p className="sn-lead">{service.intro}</p><Link href={`/contact?service=${service.slug}`} className="sn-button sn-button-primary">Discuss your project</Link></div><div className="group window flex min-h-[19rem] flex-col justify-center overflow-clip p-6 sm:p-9" aria-hidden="true"><ServiceVisual slug={service.slug}/></div></div>
   {service.slug==="custom-software" && <section className="sn-detail-section"><h2>ERP & CRM, built for you</h2><div><p>Connect daily operations and make customer information easier to manage, with a system designed around your workflows.</p><CheckList items={["Sales, purchase, inventory and dispatch","Customer records, leads and follow-ups","Invoices, approvals, dashboards and reporting","Integrations and role-based access"]}/></div></section>}
   <section className="sn-detail-section"><h2>Is this right for you?</h2><CheckList items={service.goodFor}/></section>
   <section className="sn-detail-section"><h2>What you receive</h2><div className="sn-detail-deliverables">{service.deliverables.map(({title,text})=><div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div></section>
   <div className="sn-detail-next"><Link href={`/services/${next.slug}`} className="sn-text-link">Next service: {next.title}</Link><Link href="/services" className="sn-button sn-button-secondary">All services</Link></div>
  </article>
  <PageCTA/>
 </>;
}
