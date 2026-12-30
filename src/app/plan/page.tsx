import type {Metadata} from "next";
import {Suspense} from "react";
import {PageIntro} from "@/components/marketing/shared";
import {ProjectPlanner} from "@/components/marketing/project-planner";

export const metadata:Metadata={title:"Project Planner",description:"Create a structured project brief for your ERP, CRM, website, mobile application or AI automation project.",alternates:{canonical:"/plan"}};
export default function PlanPage(){return <>
  <PageIntro label="Project planner" title={<>A clear plan for<br/><span>your next project.</span></>} description="Choose your goal, industry and requirements. Get a tailored project brief to share with our team, without writing a technical document."/>
  <section className="shell sn-section sn-page-content"><Suspense fallback={<div className="sn-planner-main" role="status">Loading project planner…</div>}><ProjectPlanner/></Suspense></section>
</>;}
