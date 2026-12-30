import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Users, BrainCircuit, Workflow, Globe, Smartphone } from "lucide-react";
import { CheckList, PageIntro, PageCTA, SectionHeading } from "@/components/marketing/shared";
import { OperationsScreen } from "@/components/mockups/solution-screens";

export const metadata: Metadata = { title:"Business Solutions", description:"Discover tailored ERP, CRM, AI and automation solutions for business operations, sales and digital growth.", alternates:{canonical:"/solutions"} };
const solutions = [
  {icon:Building2,title:"ERP & operations",text:"Connect sales, purchase, stock, dispatch, accounts and reporting.",items:["Inventory and order visibility","Purchase and approval workflows","Invoice and document generation"],href:"/services/custom-software"},
  {icon:Users,title:"CRM & sales",text:"Manage customer relationships from the first enquiry to the next sale.",items:["Lead and pipeline tracking","Follow-up reminders","Customer history in one place"],href:"/services/custom-software"},
  {icon:BrainCircuit,title:"AI assistants",text:"Make business knowledge easier to access without losing human control.",items:["Answers grounded in your documents","Data-aware business insights","Role-based access and escalation"],href:"/services/ai-machine-learning"},
  {icon:Workflow,title:"Business automation",text:"Reduce manual entry and repetitive tasks throughout your operations.",items:["Automated reports and reminders","Reusable document workflows","Integration with existing tools"],href:"/services/business-automation"},
  {icon:Globe,title:"Customer portals",text:"Let customers track, request and manage their information online.",items:["Self-service order status","Secure document access","Mobile-friendly customer experience"],href:"/services/website-development"},
  {icon:Smartphone,title:"Field service & mobile",text:"Keep teams connected when work takes place outside the office.",items:["Task and visit tracking","Mobile-first forms","Offline capture where needed"],href:"/services/mobile-apps"},
];
export default function SolutionsPage(){
 return <>
  <PageIntro label="Business solutions" title={<>One connected business.<br/><span>More possibilities.</span></>} description="We build systems that connect your people, processes and information, so you can spend more time moving the business forward."/>
  <section className="shell sn-section sn-page-content">
   <div className="sn-solution-feature"><div><p className="sn-kicker">ERP & CRM</p><h2>Work from one source of truth.</h2><p>Bring daily operations and customer relationships together, with software configured for your unique business processes.</p><div className="sn-feature-actions"><Link href="/demo" className="sn-button sn-button-primary">Try interactive demo</Link><Link href="/services/custom-software" className="sn-button sn-button-secondary">Explore software</Link></div></div><div className="sn-solution-screen"><p className="sn-meta">Illustrative ERP dashboard · Sample data</p><OperationsScreen/></div></div>
  </section>
  <section className="shell sn-section sn-no-top"><SectionHeading title="Solutions for your business"/><div className="sn-solutions-grid">{solutions.map(({icon:Icon,title,text,items,href})=><article className="sn-solution-card" key={title}><span className="sn-service-icon"><Icon size={26} strokeWidth={1.7}/></span><h3>{title}</h3><p>{text}</p><CheckList items={items}/><Link href={href} className="sn-card-link">Learn more</Link></article>)}</div></section>
  <PageCTA/>
 </>;
}
