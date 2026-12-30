"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SoftNxaMark, SoftNxaWordmark } from "@/components/brand/logo";
import { site } from "@/config/site";
import { sectionHref, sections } from "@/data/navigation";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 64rem)");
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
        <Link href="/contact" className="sn-button sn-button-primary sn-header-cta">Start a project</Link>
        <button className="sn-menu-toggle" ref={toggle} type="button" aria-label="Open menu"
          aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
          <Menu size={25} aria-hidden="true" />
        </button>
      </div>
      <dialog ref={dialog} className="sn-mobile-dialog" aria-label="Navigation" onCancel={(e) => { e.preventDefault(); dismiss(); }}
        onClose={() => setOpen(false)}>
        <div className="sn-mobile-header">
          <Link href="/" className="sn-brand" aria-label="Home" onClick={() => setOpen(false)}>
            <SoftNxaMark className="size-8" /><SoftNxaWordmark className="h-7 w-auto" />
          </Link>
          <button className="sn-menu-toggle" aria-label="Close menu" type="button" onClick={dismiss}><X size={25} /></button>
        </div>
        <nav className="sn-mobile-nav" aria-label="Mobile navigation">{links}</nav>
        <Link href="/contact" className="sn-button sn-button-primary" onClick={() => setOpen(false)}>Start a project</Link>
      </dialog>
    </header>
  );
}
