import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { FAQList } from "@/components/marketing/faq-list";
import { SectionHeading } from "@/components/marketing/shared";
import { Mail, Phone, MapPin, MessageCircle, Check } from "lucide-react";
import { ContactForm } from "@/components/sections/contact-form";
import { site } from "@/config/site";

export const metadata: Metadata = {title:"Contact",description:"Tell SoftNxa Technology about your ERP, CRM, website, mobile app or AI automation project.",alternates:{canonical:"/contact"}};
export default function ContactPage() {
 const details = [
  {label:"Email",value:site.email,href:site.email && `mailto:${site.email}`,Icon:Mail},
  {label:"Phone",value:site.phone,href:site.phone && `tel:${site.phone}`,Icon:Phone},
  {label:"WhatsApp",value:site.whatsapp && "Message us",href:site.whatsapp && `https://wa.me/${site.whatsapp}`,Icon:MessageCircle},
  {label:"Office",value:site.address,href:null,Icon:MapPin},
 ];
 return <> <section className="shell sn-contact-page">
   <div className="sn-contact-copy"><p className="sn-kicker">Contact us</p><h1>Let&apos;s build<br/><span>what&apos;s next.</span></h1><p className="sn-lead">Tell us a little about your business and what you want to achieve. We&apos;ll work with you to find the right technology solution.</p>
   <div className="sn-next-steps"><h2>What happens next?</h2>{["We review your requirements.","We discuss your goals and answer questions.","We agree the scope and next steps together."].map(text=><p key={text}><Check size={20} aria-hidden="true"/><span>{text}</span></p>)}</div>
   <Link href="/plan" className="sn-text-link sn-contact-plan-link">Need help defining your project? Try the planner.</Link>
   {details.some(({value})=>value) && <div className="sn-contact-details">{details.map(({label,value,href,Icon})=>value && <div key={label}><Icon size={20}/><div><span>{label}</span>{href?<a href={href}>{value}</a>:<p>{value}</p>}</div></div>)}</div>}
   </div>
   <div className="sn-contact-form"><h2>Tell us about your project</h2><p>Fields marked optional can be left blank.</p><Suspense fallback={<p role="status">Loading enquiry form…</p>}><ContactForm/></Suspense></div>
 </section><section className="shell sn-section sn-no-top sn-contact-faq"><SectionHeading title="Before we talk" description="Quick answers to common project questions." action={<Link href="/faq" className="sn-text-link">All FAQs</Link>}/><FAQList compact/></section></>;
}
