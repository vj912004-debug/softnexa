import type {Metadata} from "next";
import {PageIntro,PageCTA} from "@/components/marketing/shared";
import {DemoLab} from "@/components/marketing/demo-lab";
export const metadata:Metadata={title:"Interactive Software Demos",description:"Try an interactive sample ERP, CRM and business automation experience from SoftNxa Technology.",alternates:{canonical:"/demo"}};
export default function DemoPage(){return <>
 <PageIntro label="Interactive demo" title={<>Experience software<br/><span>in action.</span></>} description="Explore how an ERP, CRM or automation workflow might work in practice. Try the controls with sample data — no login required."/>
 <section className="shell sn-section sn-page-content"><DemoLab/></section>
 <PageCTA title="Want a system designed for your business?" description="We'll shape the modules, workflows and integrations around what your team needs."/>
</>;}
