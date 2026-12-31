"use client";

import { ArrowUpRight, BrainCircuit, Code2, Database, LayoutGrid, Sparkles } from "lucide-react";
import { motion, MotionConfig, useInView, useReducedMotion, type Transition, type Variants } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useSyncExternalStore } from "react";

const smooth: Transition = { duration: 0.72, ease: [0.22, 1, 0.36, 1] };
const reveal: Variants = {
  initial: { opacity: 0.76, y: 16 },
  entered: { opacity: 1, y: 0, transition: smooth },
};
const stagger: Variants = {
  initial: {},
  entered: { transition: { staggerChildren: 0.105, delayChildren: 0.045 } },
};
const nodes = [
  { label: "ERP & CRM", icon: Database, href: "/services/custom-software", position: "erp" },
  { label: "Websites", icon: Code2, href: "/services/website-development", position: "web" },
  { label: "AI & automation", icon: BrainCircuit, href: "/solutions", position: "ai" },
] as const;

// A compact entrance on every screen; continuous effects only on capable desktop pointers.
const desktopMotionQuery = "(min-width: 768px) and (hover: hover) and (pointer: fine)";
function subscribeDesktopMotion(onChange: () => void) {
  const media = window.matchMedia(desktopMotionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
function getDesktopMotion() { return window.matchMedia(desktopMotionQuery).matches; }
function getServerDesktopMotion() { return false; }

function HeroArtwork() {
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { amount: 0.2 });
  const reduced = useReducedMotion();
  const desktopMotion = useSyncExternalStore(subscribeDesktopMotion, getDesktopMotion, getServerDesktopMotion);
  const alive = inView && !reduced && desktopMotion;

  return (
    <motion.div
      ref={stage}
      className="sn-hero-art sn-hero-art-live"
      initial={{ opacity: 0.8, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ ...smooth, delay: 0.1 }}
    >
      <div className="sn-hero-art-stage">
      <div className="sn-hero-gridlines" aria-hidden="true" />
      <div className="sn-orbit sn-orbit-outer" aria-hidden="true" />
      <div className="sn-orbit sn-orbit-inner" aria-hidden="true" />

      <motion.div
        className="sn-art-glow"
        aria-hidden="true"
        animate={alive ? { scale: [1, 1.11, 1], opacity: [0.75, 1, 0.75] } : { scale: 1, opacity: 0.85 }}
        transition={alive ? { duration: 6, ease: "easeInOut", repeat: Infinity } : { duration: 0.25 }}
      />

      <motion.div
        className="sn-hero-object"
        aria-hidden="true"
        animate={alive ? { y: [0, -9, 0], rotate: [0, 1.6, 0] } : { y: 0, rotate: 0 }}
        transition={alive ? { duration: 6, ease: "easeInOut", repeat: Infinity } : { duration: 0.3 }}
      >
        <Image src="/core.webp" alt="" width={1000} height={1000} preload sizes="(max-width: 479px) 66vw, (max-width: 767px) 300px, (max-width: 1280px) 42vw, 530px" className="sn-core-image" />
      </motion.div>

      </div>
      <div className="sn-hero-nodes">
      {nodes.map(({ label, icon: Icon, href, position }, i) => (
        <motion.div
          key={position}
          className={`sn-hero-node sn-hero-node-${position}`}
          initial={{ opacity: 0.75, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...smooth, delay: 0.28 + i * 0.1 }}
          whileHover={!desktopMotion || reduced ? undefined : { y: -4 }}
        >
          <Link href={href} className="sn-hero-node-link" aria-label={`Explore ${label}`}>
            <span className="sn-hero-node-icon"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
            <span>{label}</span>
          </Link>
        </motion.div>
      ))}
      </div>
    </motion.div>
  );
}

export function AnimatedHero() {
  const reduced = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      <section className="sn-hero sn-hero-animated" id="home" aria-labelledby="home-title">
        <div className="shell sn-hero-grid">
          <motion.div className="sn-hero-copy" variants={stagger} initial="initial" animate="entered">
            <motion.p className="sn-kicker sn-hero-kicker" variants={reveal}>
              <Sparkles size={16} strokeWidth={1.8} aria-hidden="true" />
              Your technology partner
            </motion.p>
            <h1 id="home-title" className="sn-hero-headline">
              <motion.span className="sn-hero-headline-first" variants={reveal}>Better software.</motion.span>
              <motion.span className="sn-hero-headline-accent" variants={reveal}>Better business.</motion.span>
            </h1>
            <motion.p className="sn-lead" variants={reveal}>
              We build powerful ERP &amp; CRM systems, fast websites and intelligent automation that simplify the way your business works.
            </motion.p>
            <motion.div className="sn-actions" variants={reveal}>
              <Link href="/plan" className="sn-button sn-button-primary sn-hero-primary">
                Start your project
                <motion.span className="sn-hero-action-icon" whileHover={reduced ? undefined : { x: 2, y: -2 }}>
                  <ArrowUpRight size={19} strokeWidth={2} aria-hidden="true" />
                </motion.span>
              </Link>
              <Link href="/services" className="sn-button sn-button-secondary">
                <LayoutGrid size={18} strokeWidth={1.8} aria-hidden="true" />
                Explore services
              </Link>
            </motion.div>
          </motion.div>
          <HeroArtwork />
        </div>
      </section>
    </MotionConfig>
  );
}
