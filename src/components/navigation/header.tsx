"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SoftNxaMark, SoftNxaWordmark } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/config/site";
import { sectionHref, sections, type SectionId } from "@/data/navigation";
import { duration, ease, spring } from "@/lib/motion";

/** The section crossing the middle of the screen, on the home page only. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<SectionId>("home");
  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const { id } of sections) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, [enabled]);
  return active;
}

function activeOnPage(pathname: string): SectionId | null {
  if (pathname.startsWith("/services")) return "services";
  if (pathname.startsWith("/work")) return "work";
  return null;
}

export function Header() {
  const pathname = usePathname();
  const home = pathname === "/";
  const activeSection = useActiveSection(home);
  const active = home ? activeSection : activeOnPage(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<SectionId | null>(null);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const dismissed = useRef(false);

  // Closing without choosing a link returns focus to the menu button.
  const dismiss = () => {
    dismissed.current = true;
    setOpen(false);
  };

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // A native dialog gives focus trapping, Escape and an inert page behind it.
  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    const close = () => wide.matches && setOpen(false);
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <motion.header layoutRoot className="fixed inset-x-0 top-0 z-40">
      <div
        aria-hidden="true"
        className={`absolute inset-0 border-b border-line bg-bg/85 backdrop-blur-lg transition-opacity duration-300 ${scrolled ? "opacity-100" : "opacity-0"}`}
      />
      <div className="shell relative flex h-(--header-h) items-center">
        <Link
          href="/#home"
          aria-label={`${site.legalName}, home`}
          className="flex items-center gap-3 py-2"
        >
          <SoftNxaMark className="size-7" />
          <SoftNxaWordmark className="h-[1.45rem] w-auto" />
        </Link>

        <nav
          aria-label="Main"
          className="mx-auto hidden lg:block"
          onPointerLeave={() => setHovered(null)}
        >
          <ul className="flex">
            {sections.map(({ id, label }) => (
              <li key={id} className="relative">
                {hovered === id && (
                  <motion.span
                    layoutId="nav-hover"
                    transition={spring.snap}
                    className="absolute inset-y-1 inset-x-0 rounded-full bg-raised"
                  />
                )}
                <Link
                  href={sectionHref(id)}
                  aria-current={active === id ? (home ? "location" : "page") : undefined}
                  onPointerEnter={() => setHovered(id)}
                  className={`relative flex min-h-11 items-center px-4 text-[0.975rem] transition-colors ${active === id ? "text-ink" : "text-muted hover:text-ink"}`}
                >
                  {label}
                  {active === id && (
                    <motion.span
                      layoutId="nav-active"
                      transition={spring.snap}
                      className="absolute inset-x-4 bottom-1 h-0.5 rounded-full bg-cyan"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <div className="hidden sm:block">
            <ButtonLink href="/#contact" size="compact">
              Let&rsquo;s Talk
            </ButtonLink>
          </div>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-haspopup="dialog"
            className="-mr-2 grid size-12 place-items-center rounded-full hover:bg-raised lg:hidden"
          >
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence
        onExitComplete={() => {
          if (dismissed.current) requestAnimationFrame(() => menuButton.current?.focus());
          dismissed.current = false;
        }}
      >
        {open && (
          <motion.dialog
            ref={dialog}
            aria-label="Menu"
            onCancel={(event) => {
              event.preventDefault();
              dismiss();
            }}
            className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-bg text-ink backdrop:bg-transparent"
            initial={{ opacity: 0, y: "-6%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-4%" }}
            transition={{ duration: duration.base, ease }}
          >
            <div className="shell flex min-h-full flex-col pb-8">
              <div className="flex h-(--header-h) shrink-0 items-center justify-between">
                <span className="flex items-center gap-3">
                  <SoftNxaMark className="size-7" />
                  <SoftNxaWordmark className="h-[1.45rem] w-auto" />
                </span>
                <button
                  type="button"
                  onClick={dismiss}
                  aria-label="Close menu"
                  className="-mr-2 grid size-12 place-items-center rounded-full hover:bg-raised"
                >
                  <X className="size-6" aria-hidden="true" />
                </button>
              </div>
              <nav aria-label="Mobile" className="my-auto py-6">
                <ul>
                  {sections.map(({ id, label }, i) => (
                    <motion.li
                      key={id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: duration.base, ease, delay: 0.05 + i * 0.04 }}
                    >
                      <Link
                        href={sectionHref(id)}
                        onClick={() => setOpen(false)}
                        aria-current={active === id ? (home ? "location" : "page") : undefined}
                        className="flex items-center justify-between border-b border-line py-4 text-3xl font-medium tracking-tight aria-[current]:text-cyan"
                      >
                        {label}
                        <ArrowRight className="size-6 text-muted" aria-hidden="true" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center justify-center rounded-full bg-blue font-medium text-white"
              >
                Let&rsquo;s Talk
              </Link>
            </div>
          </motion.dialog>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
