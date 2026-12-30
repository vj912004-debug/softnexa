import { budgetOptions } from "@/config/site";
import { getIndustry } from "./industries";

export const goals = [
  { id:"erp", label:"ERP & operations", service:"custom-software", description:"Connect operations, stock, sales and accounts.", features:["Inventory & purchasing","Quotations, orders & invoices","Approvals & role permissions","Reports & dashboards","Existing system integration"] },
  { id:"crm", label:"CRM & sales", service:"custom-software", description:"Track leads, customer records and follow-ups.", features:["Lead & pipeline management","Customer history","Follow-up reminders","Quotations & proposals","Sales reporting"] },
  { id:"website", label:"Website & portal", service:"website-development", description:"Create a professional website or customer portal.", features:["Responsive website","Product or service catalogue","Enquiry forms","Customer portal","Search optimization"] },
  { id:"mobile", label:"Mobile application", service:"mobile-apps", description:"Bring your workflows to customers or field teams.", features:["Android & iOS experience","Secure sign-in","Offline data capture","Notifications","Backend integration"] },
  { id:"automation", label:"AI & automation", service:"business-automation", description:"Reduce repeated tasks and improve access to information.", features:["Document generation","Reminders & follow-ups","Reporting automation","AI knowledge assistant","Integration with existing tools"] },
  { id:"ai", label:"AI assistant", service:"ai-machine-learning", description:"Create an assistant grounded in approved business data.", features:["Document search","AI-assisted answers","Role-based access","Human review workflow","Knowledge management"] },
  { id:"other", label:"Something else", service:"digital-transformation", description:"Discuss a custom digital project.", features:["Business process review","Custom interface","System integration","Reporting","Phased delivery"] },
] as const;
export type Goal = typeof goals[number];
export type GoalId = Goal["id"];
export const getGoal = (id: string) => goals.find(g => g.id === id);

export const businessSizes = ["Just getting started","1–10 users","11–50 users","51–200 users","200+ users","Not sure yet"] as const;
export const timeframes = ["Exploring options","As soon as possible","Within 1–3 months","Within 3–6 months","Flexible"] as const;
export type Plan = {
  goal: GoalId;
  industry: string;
  features: number[];
  size: typeof businessSizes[number];
  timeline: typeof timeframes[number];
  budget: typeof budgetOptions[number];
};

export const initialPlan: Plan = {goal:"erp", industry:"other", features:[], size:"Not sure yet", timeline:"Exploring options", budget:"Not sure yet"};

const choice = <T extends readonly string[]>(options: T, value: string | null, fallback:T[number]): T[number] => options.includes(value ?? "") ? value as T[number] : fallback;

export const industryLabel = (slug:string) => getIndustry(slug)?.title ?? (slug === "other" ? "Other / not sure yet" : "Not specified");

export function describePlan(plan: Plan) {
  const goal = getGoal(plan.goal)!;
  const selected = goal.features.filter((_,i) => plan.features.includes(i));
  return [
    "Project brief",
    `Goal: ${goal.label}`,
    `Industry: ${industryLabel(plan.industry)}`,
    `Team size: ${plan.size}`,
    `Target timeframe: ${plan.timeline}`,
    `Budget range: ${plan.budget}`,
    "Requested capabilities:",
    ...(selected.length ? selected.map(item => `- ${item}`) : ["- To be discussed"]),
    "",
    "Additional requirements: ",
  ].join("\n");
}

export function planContactHref(plan: Plan) {
  const goal = getGoal(plan.goal)!;
  const params = new URLSearchParams({
    service: goal.service,
    plan: "1", goal: plan.goal, industry: plan.industry,
    features: plan.features.join(","), size: plan.size, timeline: plan.timeline, budget: plan.budget,
  });
  return `/contact?${params.toString()}`;
}

/** Only allow catalogue selections into the enquiry. No personal data belongs in URLs. */
export function parsePlan(params: Pick<URLSearchParams,"get">): Plan | null {
  if(params.get("plan")!=="1") return null;
  const goal = getGoal(params.get("goal") ?? "");
  if(!goal) return null;
  const industry = params.get("industry") ?? "other";
  const features = [...new Set((params.get("features") ?? "").split(",").filter(x=>/^\d+$/.test(x)).map(Number).filter(i=>i>=0 && i<goal.features.length))];
  return {
    goal:goal.id, industry:getIndustry(industry)?industry:"other", features,
    size:choice(businessSizes,params.get("size"),initialPlan.size),
    timeline:choice(timeframes,params.get("timeline"),initialPlan.timeline),
    budget:choice(budgetOptions,params.get("budget"),initialPlan.budget),
  };
}
