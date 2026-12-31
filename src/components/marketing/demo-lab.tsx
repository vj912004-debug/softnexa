"use client";

import { useEffect, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import Link from "next/link";
import { ArrowRight, Bot, Check, CheckCircle2, Circle, ClipboardCheck, Database, FileText, LayoutDashboard, Package, Play, RotateCcw, Truck, Users, Workflow } from "lucide-react";

const demoTabs = [
 {id:"erp", label:"ERP operations", short:"ERP", icon:LayoutDashboard, description:"Move orders through production, readiness and dispatch."},
 {id:"crm", label:"CRM pipeline", short:"CRM", icon:Users, description:"Advance sample leads through a sales pipeline."},
 {id:"automation", label:"Automation",short:"Automation",icon:Workflow,description:"Run an example workflow to see how repeated tasks can be automated."},
] as const;
type Demo = typeof demoTabs[number]["id"];
type Order = {id:string; item:string; quantity:string; status:"In production"|"Ready"|"Dispatched"};
type Lead = {id:string; company:string; interest:string; stage:"New"|"Qualified"|"Proposal"|"Won"};
const sampleOrders:Order[]=[
 {id:"SO-1048",item:"Steel brackets",quantity:"240 pcs",status:"Ready"},
 {id:"SO-1049",item:"Pipe clamps",quantity:"160 pcs",status:"In production"},
 {id:"SO-1050",item:"Wall plates",quantity:"80 pcs",status:"In production"},
 {id:"SO-1051",item:"Base frames",quantity:"24 pcs",status:"Dispatched"},
];
const sampleLeads:Lead[]=[
 {id:"L-201",company:"Demo customer A",interest:"ERP software",stage:"New"},
 {id:"L-202",company:"Demo customer B",interest:"Website",stage:"Qualified"},
 {id:"L-203",company:"Demo customer C",interest:"CRM software",stage:"Proposal"},
 {id:"L-204",company:"Demo customer D",interest:"Automation",stage:"Won"},
];
const orderNext:Record<Order["status"],Order["status"]>={"In production":"Ready","Ready":"Dispatched","Dispatched":"Dispatched"};
const leadNext:Record<Lead["stage"],Lead["stage"]>={New:"Qualified",Qualified:"Proposal",Proposal:"Won",Won:"Won"};
const automationSteps=[
 {title:"Read purchase order",text:"Capture sample order information and identify required fields.",Icon:FileText},
 {title:"Validate order details",text:"Check the sample customer, quantity and item values.",Icon:ClipboardCheck},
 {title:"Create invoice draft",text:"Prepare an example document from the sample order.",Icon:Database},
 {title:"Prepare follow-up",text:"Create a simulated reminder task for human review.",Icon:Bot},
];

export function DemoLab(){
 const [demo,setDemo]=useState<Demo>("erp");
 const [orders,setOrders]=useState<Order[]>(()=>sampleOrders.map(o=>({...o})));
 const [leads,setLeads]=useState<Lead[]>(()=>sampleLeads.map(l=>({...l})));
 const [progress,setProgress]=useState(0);
 const [running,setRunning]=useState(false);
 const [filter,setFilter]=useState("All");
 const [announcement,setAnnouncement]=useState("");
 const activeTab=demoTabs.find(t=>t.id===demo)!;
 useEffect(()=>{
  if(!running)return;
  if(progress>=automationSteps.length){
   const timer=setTimeout(()=>{setRunning(false);setAnnouncement("Simulation completed. Example invoice draft and reminder task prepared.");},300);
   return ()=>clearTimeout(timer);
  }
  const timer=setTimeout(()=>setProgress(p=>p+1),650);
  return ()=>clearTimeout(timer);
 },[running,progress]);
 function reset(){
  setOrders(sampleOrders.map(o=>({...o})));setLeads(sampleLeads.map(l=>({...l})));
  setProgress(0);setRunning(false);setFilter("All");setAnnouncement("Demo reset.");
 }
 function choose(id:Demo){setDemo(id);setFilter("All");setAnnouncement("");}
 function advanceOrder(order:Order){
  const next=orderNext[order.status];setOrders(items=>items.map(o=>o.id===order.id?{...o,status:next}:o));
  setAnnouncement(`${order.id} is now ${next}.`);
 }
 function advanceLead(lead:Lead){
  const next=leadNext[lead.stage];setLeads(items=>items.map(l=>l.id===lead.id?{...l,stage:next}:l));setAnnouncement(`${lead.company} advanced to ${next}.`);
 }
 const visibleOrders=orders.filter(o=>filter==="All"||o.status===filter);
 const visibleLeads=leads.filter(l=>filter==="All"||l.stage===filter);
 return <MotionConfig reducedMotion="user">
  <div className="sn-demo-shell">
   <div className="sn-demo-topbar"><div className="sn-demo-brand"><div className="sn-demo-brand-icon"><LayersIcon/></div><div><strong>SoftNxa workspace</strong><span>Interactive product concept</span></div></div><div className="sn-demo-top-actions"><span className="sn-demo-label">Sample data</span><button type="button" className="sn-demo-reset" onClick={reset}><RotateCcw size={17} aria-hidden="true"/> Reset demo</button></div></div>
   <div className="sn-demo-tabs" role="group" aria-label="Choose a demo">{demoTabs.map(({id,label,short,icon:Icon})=><button key={id} type="button" aria-label={label} aria-pressed={demo===id} onClick={()=>choose(id)}><Icon size={19} aria-hidden="true"/><span className="sn-demo-tab-full">{label}</span><span className="sn-demo-tab-short" aria-hidden="true">{short}</span></button>)}</div>
   <motion.div key={demo} className="sn-demo-content" initial={{opacity:.8,y:7}} animate={{opacity:1,y:0}} transition={{duration:.3}}>
    <div className="sn-demo-heading"><div><h2>{activeTab.label}</h2><p>{activeTab.description}</p></div><span className="sn-demo-live"><span/> Preview mode</span></div>
    {demo==="erp"&&<>
      <div className="sn-demo-stat-grid">
        <Metric label="Active orders" value={orders.filter(o=>o.status!=="Dispatched").length} Icon={Package}/>
        <Metric label="Ready to dispatch" value={orders.filter(o=>o.status==="Ready").length} Icon={CheckCircle2}/>
        <Metric label="Dispatched" value={orders.filter(o=>o.status==="Dispatched").length} Icon={Truck}/>
      </div>
      <div className="sn-demo-table-head"><h3>Order activity</h3><label>Filter status<select value={filter} onChange={e=>setFilter(e.target.value)}>{["All","In production","Ready","Dispatched"].map(s=><option key={s}>{s}</option>)}</select></label></div>
      <div className="sn-demo-list">{visibleOrders.map(order=><div className="sn-demo-row" key={order.id}><div><strong>{order.item}</strong><small>{order.id} · {order.quantity}</small></div><span className={`sn-demo-status ${order.status==="Dispatched"?"complete":order.status==="Ready"?"ready":""}`}>{order.status}</span><button type="button" className="sn-mini-button" onClick={()=>advanceOrder(order)} disabled={order.status==="Dispatched"} aria-label={`${order.status==="Ready"?"Dispatch":order.status==="Dispatched"?"Completed":"Mark ready"} ${order.item}`}>{order.status==="Ready"?"Dispatch":order.status==="Dispatched"?"Completed":"Mark ready"}{order.status!=="Dispatched"&&<ArrowRight size={15} aria-hidden="true"/>}</button></div>)}{!visibleOrders.length&&<p className="sn-demo-empty">No orders with this status.</p>}</div>
    </>}
    {demo==="crm"&&<>
      <div className="sn-demo-stat-grid">
        <Metric label="Open leads" value={leads.filter(l=>l.stage!=="Won").length} Icon={Users}/>
        <Metric label="In proposal" value={leads.filter(l=>l.stage==="Proposal").length} Icon={FileText}/>
        <Metric label="Won" value={leads.filter(l=>l.stage==="Won").length} Icon={CheckCircle2}/>
      </div>
      <div className="sn-demo-table-head"><h3>Lead pipeline</h3><label>Filter stage<select value={filter} onChange={e=>setFilter(e.target.value)}>{["All","New","Qualified","Proposal","Won"].map(s=><option key={s}>{s}</option>)}</select></label></div>
      <div className="sn-demo-list">{visibleLeads.map(lead=><div className="sn-demo-row" key={lead.id}><div><strong>{lead.company}</strong><small>{lead.id} · {lead.interest}</small></div><span className={`sn-demo-status ${lead.stage==="Won"?"complete":lead.stage==="Proposal"?"ready":""}`}>{lead.stage}</span><button type="button" className="sn-mini-button" disabled={lead.stage==="Won"} onClick={()=>advanceLead(lead)} aria-label={`Advance ${lead.company}`}>{lead.stage==="Won"?"Completed":`Move to ${leadNext[lead.stage]}`}{lead.stage!=="Won"&&<ArrowRight size={15}/>}</button></div>)}{!visibleLeads.length&&<p className="sn-demo-empty">No leads in this stage.</p>}</div>
    </>}
    {demo==="automation"&&<>
      <div className="sn-automation-toolbar"><div><strong>Purchase order to invoice</strong><p>Example workflow · sample PO-2041</p></div><button className="sn-button sn-button-primary" type="button" disabled={running} onClick={()=>{setProgress(0);setRunning(true);setAnnouncement("Workflow simulation started.")}}><Play size={17} aria-hidden="true"/>{running?"Running…":progress===automationSteps.length?"Run again":"Run simulation"}</button></div>
      <div className="sn-automation-steps">{automationSteps.map(({title,text,Icon},i)=><div key={title} className={`sn-automation-step ${i<progress?"complete":running&&i===progress?"running":""}`}><div className="sn-automation-icon"><Icon size={21}/></div><div><strong>{title}</strong><p>{text}</p></div><span className="sn-automation-state">{i<progress?<><Check size={17}/>Done</>:running&&i===progress?<><span className="sn-spinner"/>Processing</>:<><Circle size={15}/>Waiting</>}</span></div>)}</div>
      {progress===automationSteps.length&&!running&&<div className="sn-automation-result" role="status"><CheckCircle2 size={23}/><div><strong>Simulation completed</strong><p>A sample invoice draft and follow-up task are ready. No real document or message was created or sent.</p></div></div>}
    </>}
    <p className="sn-demo-announcement" role="status">{announcement}</p>
   </motion.div>
   <div className="sn-demo-footer"><span>Illustrative, browser-only sample. No live client data or external action.</span><Link href={`/plan?goal=${demo}`} className="sn-text-link">Plan a similar solution <ArrowRight size={17}/></Link></div>
  </div>
 </MotionConfig>;
}
function LayersIcon(){return <LayoutDashboard size={24} aria-hidden="true"/>;}
function Metric({label,value,Icon}:{label:string;value:number;Icon:typeof Package}){
 return <div className="sn-demo-stat"><div><span>{label}</span><Icon size={19} strokeWidth={1.7} aria-hidden="true"/></div><strong>{value}</strong></div>;
}
