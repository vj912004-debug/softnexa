"use client";

import { useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";

const faqs = [
 {category:"Project planning",question:"How do I get started?",answer:"Start with the project planner or the contact form. Tell us what you want to improve, how your business works and any systems you already use. We can then discuss requirements and agree on a suitable scope."},
 {category:"Project planning",question:"How much does a project cost?",answer:"Costs depend on the scope, integrations, users, data migration and support needs. A website and a full custom ERP have very different requirements. Your selected budget range helps guide the discussion; we confirm the actual quotation after reviewing your needs."},
 {category:"Project planning",question:"How long does software development take?",answer:"The timeline depends on the complexity and how quickly requirements and feedback are available. We can plan a phased delivery, starting with the most important workflows, and agree on milestones before development."},
 {category:"ERP & CRM",question:"Can you build software around our existing workflow?",answer:"Yes. We begin by understanding your current process, documents and approval steps before proposing modules. We aim to minimize unnecessary changes to the way your team works."},
 {category:"ERP & CRM",question:"Can you integrate our existing ERP, Tally or accounting tools?",answer:"We can assess your current system and available integration options, such as APIs, supported connectors or exports. The feasibility and scope depend on the product, version, licensing and data access."},
 {category:"ERP & CRM",question:"Can we add modules later?",answer:"Custom systems can be designed in modules so that additional functionality can be planned as your business grows. We discuss future needs and integration requirements during architecture planning."},
 {category:"AI & automation",question:"How can AI and automation reduce manual work?",answer:"Possible applications include drafting documents, preparing reports, organizing approved knowledge and following up on tasks. We assess where automation is appropriate and keep humans involved where review or approval is needed."},
 {category:"AI & automation",question:"Is business data automatically sent to an AI service?",answer:"Not by default. Each implementation needs an agreed data-flow design, access controls and provider choices. We discuss which data can be used, where it is processed and how sensitive information should be handled."},
 {category:"Websites & apps",question:"Will my website or application work on mobile?",answer:"Responsive and mobile-friendly design is part of our approach. For mobile applications, we discuss required platforms, features and offline or device-specific requirements during planning."},
 {category:"Delivery & support",question:"What happens after launch?",answer:"We discuss handover, documentation, training and any ongoing maintenance needs during the project. Support, hosting and future enhancements depend on the terms agreed for your implementation."},
 {category:"Delivery & support",question:"Can we migrate our existing business data?",answer:"We can review the format and quality of your current data and plan an appropriate migration. Testing, access permissions, backups and validation should be agreed before moving production data."},
 {category:"Delivery & support",question:"Can I see a sample before committing?",answer:"Yes — the website includes interactive sample workflows and illustrative project examples. We can also discuss whether a prototype is appropriate for your specific requirements."},
];
const categories=["All",...new Set(faqs.map(({category})=>category))];

export function FAQList({compact=false}:{compact?:boolean}){
 const [query,setQuery]=useState("");
 const [category,setCategory]=useState("All");
 const list=(compact?faqs.slice(0,4):faqs).filter(f=>(category==="All"||f.category===category)&&`${f.question} ${f.answer} ${f.category}`.toLowerCase().includes(query.trim().toLowerCase()));
 return <div className="sn-faq">
  {!compact&&<>
   <div className="sn-faq-search"><Search size={21} strokeWidth={1.8} aria-hidden="true"/><input aria-label="Search frequently asked questions" placeholder="Search questions…" value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button type="button" onClick={()=>setQuery("")} aria-label="Clear FAQ search"><X size={19}/></button>}</div>
   <div className="sn-filter-row" role="group" aria-label="FAQ categories">{categories.map(c=><button key={c} type="button" aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div>
   <p className="sn-faq-count" role="status">{list.length} {list.length===1?"question":"questions"}</p>
  </>}
  <div className="sn-faq-list">{list.map(({question,answer})=><details key={question} className="sn-faq-item"><summary><span>{question}</span><ChevronDown size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div>
  {!list.length&&<div className="sn-faq-empty">No matching questions. Try a different search or clear your filters.<button type="button" className="sn-text-link" onClick={()=>{setQuery("");setCategory("All")}}>Clear filters</button></div>}
 </div>;
}
