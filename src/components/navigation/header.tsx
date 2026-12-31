"use client";

import { ArrowRight, ArrowUpRight, Building2, CircleHelp, Contact, Home, Layers3, LayoutGrid, Menu, MonitorPlay, PanelsTopLeft, Users, X } from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SoftNxaMark, SoftNxaWordmark } from "@/components/brand/logo";
import { site } from "@/config/site";
import { sectionHref, sections } from "@/data/navigation";

const mobileIcons = {home:Home,services:LayoutGrid,solutions:Layers3,industries:Building2,work:PanelsTopLeft,about:Users,contact:Contact} as const;

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open) {
      if (!dialog.current?.open) dialog.current?.showModal();
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = previous; };
    }
    if (dialog.current?.open) dialog.current.close();
  }, [open]);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 70rem)");
    const close = () => { if (media.matches) setOpen(false); };
    media.addEventListener("change", close);
    return () => media.removeEventListener("change", close);
  }, []);
  // Preserve links shared when the site was a single scrolling page.
  useEffect(() => {
    if (pathname !== "/") return;
    const redirectLegacy = () => {
      const match = sections.find(({id}) => id !== "home" && window.location.hash === `#${id}`);
      if (match) router.replace(sectionHref(match.id));
    };
    redirectLegacy();
    window.addEventListener("hashchange", redirectLegacy);
    return () => window.removeEventListener("hashchange", redirectLegacy);
  }, [pathname, router]);
  const active = (href: string) => href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
  const dismiss = () => {
    setOpen(false);
    requestAnimationFrame(() => toggle.current?.focus());
  };
  const links = sections.map(({ id, label }) => {
    const href = sectionHref(id);
    return (
      <Link key={id} href={href} aria-current={active(href) ? "page" : undefined}
        onClick={() => setOpen(false)} className="sn-nav-link">{label}</Link>
    );
  });
  return (
    <header className="sn-header">
      <div className="shell sn-header-inner">
        <Link href="/" aria-label={`${site.legalName}, home`} className="sn-brand">
          <SoftNxaMark className="size-8" />
          <SoftNxaWordmark className="h-7 w-auto" />
        </Link>
        <nav className="sn-desktop-nav" aria-label="Main navigation">{links}</nav>
        <div className="sn-header-actions">
          <Link href="/plan" className="sn-button sn-button-primary sn-header-cta">Start a project</Link>
          <Link href="/plan" className="sn-mobile-cta" aria-label="Start a project"><span>Plan project</span><ArrowUpRight size={16} aria-hidden="true"/></Link>
          <button className="sn-menu-toggle" ref={toggle} type="button" aria-label="Open menu"
          aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
          <Menu size={25} aria-hidden="true" />
          </button>
        </div>
      </div>
      <dialog ref={dialog} className="sn-mobile-dialog" aria-label="Navigation" onCancel={(e) => { e.preventDefault(); dismiss(); }}
        onClose={() => setOpen(false)}>
        {open && <MotionConfig reducedMotion="user">
          <motion.div className="sn-mobile-sheet" initial={{opacity:.65,y:-12}} animate={{opacity:1,y:0}} transition={{duration:.3,ease:[.22,1,.36,1]}}>
            <div className="sn-mobile-header">
              <Link href="/" className="sn-brand" aria-label="Home" onClick={() => setOpen(false)}>
                <SoftNxaMark className="size-8" /><SoftNxaWordmark className="h-7 w-auto" />
              </Link>
              <button className="sn-menu-toggle" aria-label="Close menu" type="button" onClick={dismiss}><X size={24} aria-hidden="true"/></button>
            </div>
            <motion.nav className="sn-mobile-nav" aria-label="Mobile navigation" initial="hidden" animate="show" variants={{hidden:{},show:{transition:{staggerChildren:.035}}}}>
              {sections.map(({id,label}) => {
                const href=sectionHref(id), Icon=mobileIcons[id];
                return <motion.div key={id} variants={{hidden:{opacity:.65,y:6},show:{opacity:1,y:0}}}>
                  <Link href={href} className="sn-nav-link" aria-current={active(href)?"page":undefined} onClick={()=>setOpen(false)}><Icon size={21} strokeWidth={1.7} aria-hidden="true"/><span>{label}</span><ArrowRight size={17} aria-hidden="true"/></Link>
                </motion.div>;
              })}
            </motion.nav>
            <div className="sn-mobile-quicklinks">
              <Link href="/demo" onClick={()=>setOpen(false)}><MonitorPlay size={20} aria-hidden="true"/><span>Interactive demo</span></Link>
              <Link href="/faq" onClick={()=>setOpen(false)}><CircleHelp size={20} aria-hidden="true"/><span>FAQs</span></Link>
            </div>
            <Link href="/plan" className="sn-button sn-button-primary sn-mobile-menu-cta" onClick={() => setOpen(false)}>Start a project <ArrowUpRight size={19} aria-hidden="true"/></Link>
          </motion.div>
        </MotionConfig>}
      </dialog>
    </header>
  );
}
