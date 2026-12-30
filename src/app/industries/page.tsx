import type {Metadata} from "next";
import {PageIntro,PageCTA} from "@/components/marketing/shared";
import {IndustryCards} from "@/components/marketing/industry-cards";

export const metadata:Metadata={title:"Industries",description:"Explore tailored software and automation for steel and metals, manufacturing, industrial equipment, trading, field services and commerce.",alternates:{canonical:"/industries"}};
export default function IndustriesPage(){return <>
  <PageIntro label="Industries" title={<>Technology that fits<br/><span>your industry.</span></>} description="Every business works differently. Explore practical software applications for your sector, with workflows shaped around your own operations."/>
  <section className="shell sn-section sn-page-content"><IndustryCards/></section>
  <PageCTA title="Your business, your workflow." description="No matter your industry, we can help you plan a solution around the way you work."/>
</>;}
