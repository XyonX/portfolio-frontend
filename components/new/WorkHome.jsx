"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarDays, Check, Mail, MoveUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const projects = [
  { title: "A calmer way to run a studio", type: "Client portal", year: "2025", image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1400&q=85", note: "A client portal that turns scattered feedback into a clear next step.", href: "/portfolio" },
  { title: "The system behind the storefront", type: "Online business system", year: "2024", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85", note: "A faster, more dependable foundation for a growing online business.", href: "/portfolio" },
  { title: "Make the complicated feel obvious", type: "Operations dashboard", year: "2024", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85", note: "A focused dashboard built around the decisions people actually make.", href: "/portfolio" },
];

const reveal = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
const serviceCopy = [
  ["01", "A website that earns attention", "A clear, confident website that explains what you do and gives the right people a reason to get in touch."],
  ["02", "A product people can use", "A web app, dashboard, or client portal shaped around real work—not a pile of features nobody needs."],
  ["03", "The reliable machinery behind it", "APIs, databases, integrations, and internal tools that keep the visible part of your business moving."],
  ["04", "A thoughtful fix for the odd problem", "If it does not fit a neat category, bring it anyway. We can find the simplest useful shape together."],
];

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} variants={reveal} initial={reduceMotion ? "visible" : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.18 }} transition={{ delay }}>{children}</motion.div>;
}

export default function WorkHome() {
  return (
    <main className="work-home">
      <section className="work-hero">
        <div className="work-kicker"><span className="work-pulse" /> Taking on a few new projects</div>
        <p className="work-index">WORK / 2026</p>
        <Reveal><h1>Good ideas deserve<br /><em>good systems.</em></h1></Reveal>
        <Reveal className="work-hero-bottom"><p>I&apos;m Joydip—an independent builder for founders, teams, and people who need a thoughtful website, product, or backend that simply works.</p><Link href="#contact" className="work-arrow-link">Start a conversation <ArrowUpRight aria-hidden="true" /></Link></Reveal>
        <div className="work-rule" /><div className="work-marquee" aria-hidden="true"><span>WEB / PRODUCT / SYSTEMS / WEB / PRODUCT / SYSTEMS / </span></div>
      </section>

      <Reveal className="work-section" id="work"><div className="work-section-head"><p className="work-label">Selected work</p><p className="work-aside">A few things I&apos;ve helped make clearer, faster, and more useful.</p></div><div className="work-projects">{projects.map((project, index) => <Link href={project.href} className={`work-project work-project-${index + 1}`} key={project.title}><div className="work-project-image" style={{ backgroundImage: `url(${project.image})` }}><span>{String(index + 1).padStart(2, "0")}</span><b>View project <ArrowUpRight aria-hidden="true" /></b></div><div className="work-project-meta"><div><p className="work-label">{project.type}</p><h2>{project.title}</h2><p>{project.note}</p></div><span>{project.year}</span></div></Link>)}</div><Link href="/portfolio" className="work-text-link">See the longer version <MoveUpRight aria-hidden="true" /></Link></Reveal>

      <Reveal className="work-section work-services" id="services"><div className="work-section-head"><p className="work-label">What I can help with</p><p className="work-aside">You bring the context. I help turn it into something people can use.</p></div><div className="work-service-list">{serviceCopy.map(([number, title, copy]) => <div className="work-service" key={number}><span>{number}</span><div><h2>{title}</h2><p>{copy}</p></div><Check aria-hidden="true" /></div>)}</div></Reveal>

      <Reveal className="work-collage"><div className="work-collage-copy"><p className="work-label">The useful middle</p><h2>Not just a pretty front door.</h2><p>Good freelance work lives between the screen and everything underneath it. The small decisions, quiet details, and dependable systems are what make a site feel finished.</p></div><div className="work-collage-images"><div className="collage-image collage-image-a" /><div className="collage-image collage-image-b" /><div className="collage-note">A little care<br />goes a long way.</div></div></Reveal>

      <Reveal className="work-process"><div><p className="work-label">How we&apos;ll work</p><h2>No theatre. Just a clear path from <em>rough idea</em> to something real.</h2></div><ol>{["Listen first", "Make the shape", "Build in public", "Leave it better"].map((item, index) => <li key={item}><span>0{index + 1}</span><div><strong>{item}</strong><p>{["Understand what you&apos;re trying to do, who it&apos;s for, and what matters most.", "Turn the fuzzy parts into a small, honest plan we can both see.", "Share working pieces early, so there are no expensive surprises at the end.", "Ship something solid, documented, and ready for its next chapter."][index]}</p></div></li>)}</ol></Reveal>

      <section id="contact" className="work-cta"><p className="work-label">Have something in mind?</p><h2>Tell me the messy<br /><em>version of it.</em></h2><p>You don&apos;t need a finished brief. A few sentences about what you&apos;re trying to make is enough.</p><div className="work-cta-links"><Link href="/contact" className="work-button">Write an introduction <Mail aria-hidden="true" /></Link><a href="mailto:hello@joydip.dev" className="work-text-link">hello@joydip.dev <ArrowUpRight aria-hidden="true" /></a><Link href="/contact" className="work-text-link"><CalendarDays aria-hidden="true" /> Schedule a call</Link></div></section>
    </main>
  );
}

export { projects };
