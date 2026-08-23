"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarDays, Check, Mail, MoveUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const projects = [
  { title: "A calmer way to run a studio", type: "Web app / product design", year: "2025", image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1400&q=85", note: "A client portal that turns scattered feedback into a clear next step." },
  { title: "The system behind the storefront", type: "Commerce / backend", year: "2024", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85", note: "A faster, more dependable foundation for a growing online business." },
  { title: "Make the complicated feel obvious", type: "Dashboard / internal tool", year: "2024", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85", note: "A focused operations dashboard built around the decisions people actually make." },
];

const reveal = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } } };

export default function WorkHome() {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: reduceMotion ? 0 : 0.08 } } }} className="work-home">
      <section className="work-hero">
        <motion.div variants={reveal} className="work-kicker"><span className="work-pulse" /> Taking on a few new projects</motion.div>
        <motion.p variants={reveal} className="work-index">WORK / 2026</motion.p>
        <motion.h1 variants={reveal}>Good ideas deserve<br /><em>good systems.</em></motion.h1>
        <motion.div variants={reveal} className="work-hero-bottom">
          <p>I&apos;m Joydip — an independent builder for founders, teams, and people who need a thoughtful website, product, or backend that simply works.</p>
          <Link href="/contact" className="work-arrow-link">Start a conversation <ArrowUpRight aria-hidden="true" /></Link>
        </motion.div>
        <div className="work-rule" />
        <div className="work-marquee" aria-hidden="true"><span>WEB / PRODUCT / SYSTEMS / WEB / PRODUCT / SYSTEMS / </span></div>
      </section>

      <section id="work" className="work-section">
        <div className="work-section-head"><p className="work-label">Selected work</p><p className="work-aside">A few things I&apos;ve helped make clearer, faster, and more useful.</p></div>
        <div className="work-projects">{projects.map((project, index) => (
          <motion.article variants={reveal} className={`work-project work-project-${index + 1}`} key={project.title}>
            <div className="work-project-image" style={{ backgroundImage: `url(${project.image})` }}><span>{String(index + 1).padStart(2, "0")}</span></div>
            <div className="work-project-meta"><div><p className="work-label">{project.type}</p><h2>{project.title}</h2><p>{project.note}</p></div><span>{project.year}</span></div>
          </motion.article>
        ))}</div>
        <Link href="/portfolio" className="work-text-link">See the longer version <MoveUpRight aria-hidden="true" /></Link>
      </section>

      <section id="services" className="work-section work-services"><div className="work-section-head"><p className="work-label">What I can help with</p><p className="work-aside">The shape of the work changes. The care doesn&apos;t.</p></div><div className="work-service-list">{["A sharp website", "A useful web app", "A backend you can trust", "The awkward thing in between"].map((item, index) => <div className="work-service" key={item}><span>0{index + 1}</span><h2>{item}</h2><Check aria-hidden="true" /></div>)}</div></section>

      <section className="work-process"><div><p className="work-label">How we&apos;ll work</p><h2>No theatre. Just a clear path from <em>rough idea</em> to something real.</h2></div><ol>{["Listen first", "Make the shape", "Build in public", "Leave it better"].map((item, index) => <li key={item}><span>0{index + 1}</span><div><strong>{item}</strong><p>{["Understand what you&apos;re trying to do, who it&apos;s for, and what matters most.", "Turn the fuzzy parts into a small, honest plan we can both see.", "Share working pieces early, so there are no expensive surprises at the end.", "Ship something solid, documented, and ready for its next chapter."][index]}</p></div></li>)}</ol></section>

      <section id="contact" className="work-cta"><p className="work-label">Have something in mind?</p><h2>Tell me the messy<br /><em>version of it.</em></h2><p>You don&apos;t need a finished brief. A few sentences about what you&apos;re trying to make is enough.</p><div className="work-cta-links"><Link href="/contact" className="work-button">Write an introduction <Mail aria-hidden="true" /></Link><a href="mailto:hello@joydip.dev" className="work-text-link">hello@joydip.dev <ArrowUpRight aria-hidden="true" /></a><Link href="/contact" className="work-text-link"><CalendarDays aria-hidden="true" /> Schedule a call</Link></div></section>
    </motion.div>
  );
}

export { projects };
                                    
