import type {Metadata} from "next";
import {PageIntro,PageCTA} from "@/components/marketing/shared";
import {FAQList} from "@/components/marketing/faq-list";
export const metadata:Metadata={title:"Frequently Asked Questions",description:"Answers about project planning, custom ERP and CRM, websites, AI automation, implementation and support.",alternates:{canonical:"/faq"}};
export default function FAQPage(){return <>
 <PageIntro label="FAQ" title={<>Your questions.<br/><span>Clear answers.</span></>} description="Find answers about custom software, project costs, implementation, integrations and the way we work."/>
 <section className="shell sn-section sn-page-content sn-faq-page"><FAQList/></section>
 <PageCTA title="Still have a question?" description="Tell us about your project and let's discuss the right approach."/>
</>;}
