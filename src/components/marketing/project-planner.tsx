"use client";

import { useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, MotionConfig } from "motion/react";
import { ArrowLeft, ArrowRight, Bot, Building2, Check, ClipboardList, Code2, Copy, Download, Globe2, Layers3, Route, Smartphone, Users, Workflow } from "lucide-react";
import { industries, getIndustry } from "@/data/industries";
import { goals, getGoal, initialPlan, businessSizes, timeframes, describePlan, planContactHref, industryLabel, type Plan, type GoalId } from "@/data/planner";
import { budgetOptions } from "@/config/site";

const icons = {erp:Layers3,crm:Users,website:Globe2,mobile:Smartphone,automation:Workflow,ai:Bot,other:Code2};
const steps = ["Project goal","Your industry","Requirements","Project brief"];

export function ProjectPlanner() {
  const query=useSearchParams();
  const [plan,setPlan]=useState<Plan>(() => ({...initialPlan, goal:getGoal(query.get("goal")??"")?.id ?? initialPlan.goal, industry:getIndustry(query.get("industry")??"")?.slug ?? "other"}));
  const [step,setStep]=useState(0);
  const [notice,setNotice]=useState("");
  const heading=useRef<HTMLHeadingElement>(null);
  const goal=getGoal(plan.goal)!;
  const selected=goal.features.filter((_,i)=>plan.features.includes(i));
  const changeGoal=(id:GoalId)=>setPlan(p=>({...p,goal:id,features:[]}));
  const go=(next:number)=>{
    setStep(next);setNotice("");
    requestAnimationFrame(()=>{
      heading.current?.focus({preventScroll:true});
      // The next step should not remain above the fold after tapping Continue.
      if (window.matchMedia("(max-width: 767px)").matches) heading.current?.scrollIntoView({block:"start",behavior:"instant"});
    });
  };
  const toggle=(index:number)=>setPlan(p=>({...p,features:p.features.includes(index)?p.features.filter(i=>i!==index):[...p.features,index]}));
  async function copyBrief(){
    try{await navigator.clipboard.writeText(describePlan(plan));setNotice("Project brief copied.");}
    catch{setNotice("Clipboard unavailable. Use Download brief to save a copy.");}
  }
  function download(){
    const url=URL.createObjectURL(new Blob([describePlan(plan)],{type:"text/plain;charset=utf-8"}));
    const anchor=document.createElement("a");anchor.href=url;anchor.download="softnxa-project-brief.txt";anchor.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);setNotice("Project brief downloaded.");
  }
  return <MotionConfig reducedMotion="user">
    <div className="sn-planner">
      <div className="sn-planner-main">
        <div className="sn-step-label"><span>Step {step+1} of {steps.length}</span><span>{steps[step]}</span></div>
        <div className="sn-progress" role="progressbar" aria-label="Project planner progress" aria-valuemin={0} aria-valuemax={4} aria-valuenow={step+1}><motion.div initial={false} animate={{width:`${(step+1)*25}%`}} transition={{duration:.3}}/></div>
        <div className="sn-step-tabs">{steps.map((name,i)=><button key={name} type="button" disabled={i>step} onClick={()=>go(i)} aria-current={i===step?"step":undefined} className={i===step?"active":i<step?"done":""}>{i<step?<Check size={15} aria-hidden="true"/>:<span>{i+1}</span>}<span>{name}</span></button>)}</div>
        <motion.div key={step} initial={{opacity:.75,y:8}} animate={{opacity:1,y:0}} transition={{duration:.3}} className="sn-planner-content">
          {step===0&&<>
            <h2 ref={heading} tabIndex={-1}>What would you like to build?</h2>
            <p>Choose your primary goal. You can discuss additional needs later.</p>
            <div className="sn-choice-grid" role="group" aria-label="Project goal">{goals.map(({id,label,description})=>{const Icon=icons[id];return <button key={id} type="button" className={`sn-choice ${plan.goal===id?"selected":""}`} aria-pressed={plan.goal===id} onClick={()=>changeGoal(id)}><Icon size={23} aria-hidden="true"/><span><strong>{label}</strong><small>{description}</small></span>{plan.goal===id&&<Check className="sn-choice-check" size={19} aria-hidden="true"/>}</button>})}</div>
          </>}
          {step===1&&<>
            <h2 ref={heading} tabIndex={-1}>What industry are you in?</h2><p>We&apos;ll use this to understand the workflows that matter to your business.</p>
            <div className="sn-choice-grid" role="group" aria-label="Industry">{[...industries.map(i=>({slug:i.slug,title:i.title})),{slug:"other",title:"Other / not sure yet"}].map(i=><button key={i.slug} type="button" className={`sn-choice sn-choice-simple ${plan.industry===i.slug?"selected":""}`} aria-pressed={plan.industry===i.slug} onClick={()=>setPlan(p=>({...p,industry:i.slug}))}><Building2 size={22} aria-hidden="true"/><strong>{i.title}</strong>{plan.industry===i.slug&&<Check className="sn-choice-check" size={19} aria-hidden="true"/>}</button>)}</div>
          </>}
          {step===2&&<>
            <h2 ref={heading} tabIndex={-1}>Tell us what you need.</h2><p>Choose the capabilities that matter most. All of these are optional.</p>
            <div className="sn-feature-choices">{goal.features.map((feature,i)=><label className={`sn-feature-choice ${plan.features.includes(i)?"selected":""}`} key={feature}><input type="checkbox" checked={plan.features.includes(i)} onChange={()=>toggle(i)}/><span>{feature}</span></label>)}</div>
            <div className="sn-planner-fields">
              <label>Team size<select value={plan.size} onChange={e=>setPlan(p=>({...p,size:e.target.value as Plan["size"]}))}>{businessSizes.map(s=><option key={s}>{s}</option>)}</select></label>
              <label>Target timeframe<select value={plan.timeline} onChange={e=>setPlan(p=>({...p,timeline:e.target.value as Plan["timeline"]}))}>{timeframes.map(s=><option key={s}>{s}</option>)}</select></label>
              <label>Budget range<select value={plan.budget} onChange={e=>setPlan(p=>({...p,budget:e.target.value as Plan["budget"]}))}>{budgetOptions.map(s=><option key={s}>{s}</option>)}</select></label>
            </div>
          </>}
          {step===3&&<>
            <div className="sn-plan-result-icon"><ClipboardList size={29} aria-hidden="true"/></div>
            <h2 ref={heading} tabIndex={-1}>Your project brief is ready.</h2>
            <p>Use this as a starting point for a discussion. Scope, price and delivery will be confirmed after understanding your requirements.</p>
            <dl className="sn-plan-summary"><div><dt>Recommended solution</dt><dd>{goal.label}</dd></div><div><dt>Industry</dt><dd>{industryLabel(plan.industry)}</dd></div><div><dt>Team size</dt><dd>{plan.size}</dd></div><div><dt>Target timeframe</dt><dd>{plan.timeline}</dd></div><div><dt>Budget</dt><dd>{plan.budget}</dd></div></dl>
            <h3 className="sn-small-heading">Requested capabilities</h3><ul className="sn-brief-list">{(selected.length?selected:["To be discussed with our team"]).map(s=><li key={s}><Check size={17} aria-hidden="true"/>{s}</li>)}</ul>
            <div className="sn-brief-actions"><button type="button" className="sn-button sn-button-secondary" onClick={copyBrief}><Copy size={18}/>Copy brief</button><button type="button" className="sn-button sn-button-secondary" onClick={download}><Download size={18}/>Download brief</button></div>
            {notice&&<p className="sn-inline-notice" role="status">{notice}</p>}
          </>}
        </motion.div>
        <div className="sn-planner-nav">
          {step>0?<button type="button" className="sn-button sn-button-secondary" onClick={()=>go(step-1)}><ArrowLeft size={18}/>Back</button>:<Link href="/contact" className="sn-text-link">Skip to enquiry</Link>}
          {step<3?<button type="button" className="sn-button sn-button-primary" onClick={()=>go(step+1)}>Continue <ArrowRight size={19}/></button>:<Link href={planContactHref(plan)} className="sn-button sn-button-primary">Continue to enquiry <ArrowRight size={19}/></Link>}
        </div>
      </div>
      <aside className="sn-planner-aside">
        <div className="sn-aside-top"><Route size={23} aria-hidden="true"/><h2>Your project at a glance</h2></div>
        <dl><div><dt>Solution</dt><dd>{goal.label}</dd></div><div><dt>Industry</dt><dd>{industryLabel(plan.industry)}</dd></div><div><dt>Capabilities</dt><dd>{selected.length?selected.length+" selected":"Not selected yet"}</dd></div><div><dt>Budget</dt><dd>{plan.budget}</dd></div></dl>
        <div className="sn-aside-note">Your choices are used to prepare a brief. Nothing is submitted until you send the contact form.</div>
        <button className="sn-text-link" type="button" onClick={()=>{setPlan({...initialPlan});go(0)}}>Start again</button>
      </aside>
    </div>
  </MotionConfig>;
}
