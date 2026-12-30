import { Factory, Boxes, Fuel, Truck, Wrench, ShoppingBag, ChevronRight } from "lucide-react";
import Link from "next/link";
import { industries, type Industry } from "@/data/industries";

export const industryIcons = {"steel-metals":Boxes,"manufacturing":Factory,"petroleum-industrial":Fuel,"trading-distribution":Truck,"field-services":Wrench,"retail-commerce":ShoppingBag} as const;
export function IndustryCards({items=industries}:{items?:Industry[]}){
 return <div className="sn-industry-grid">{items.map(item=>{const Icon=industryIcons[item.slug as keyof typeof industryIcons]??Factory;return <Link key={item.slug} href={`/industries/${item.slug}`} className="sn-industry-card"><span className="sn-service-icon"><Icon size={26} strokeWidth={1.7} aria-hidden="true"/></span><h3>{item.title}</h3><p>{item.short}</p><span className="sn-card-link">Explore industry <ChevronRight size={17} aria-hidden="true"/></span></Link>})}</div>;
}
