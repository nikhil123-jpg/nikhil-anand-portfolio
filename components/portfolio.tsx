"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, BrainCircuit, Layers3, GraduationCap, MapPin, Sparkles,
  ExternalLink, Terminal, Award, ChevronRight
} from "lucide-react";

const nav = [
  ["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"],
  ["Projects", "#projects"], ["Contact", "#contact"],
];

const skills = [
  { title: "Programming", items: ["Python", "C++", "PHP", "JavaScript"], icon: Code2 },
  { title: "Web development", items: ["HTML", "CSS", "Tailwind CSS", "React basics"], icon: Layers3 },
  { title: "Currently exploring", items: ["AI / Machine Learning", "Data Science", "DSA", "Next.js"], icon: BrainCircuit },
];

const projects = [
  {
    no: "01", name: "HealthConnect", status: "In development",
    description: "A health-focused digital platform concept exploring how technology can make everyday health information more accessible.",
    tags: ["Product thinking", "Web development", "AI exploration"],
    tone: "from-violet-500/30 via-purple-500/10",
  },
  {
    no: "02", name: "Spotify Wrapped — Personal Edition", status: "Planned",
    description: "An idea for turning listening activity into a personal visual story using API access and AI-assisted insights.",
    tags: ["Python", "API concepts", "AI"],
    tone: "from-cyan-500/25 via-blue-500/10",
  },
  {
    no: "03", name: "SafeNest AI", status: "Exploring",
    description: "A concept for evaluating stays through structured information and explainable AI-assisted recommendations.",
    tags: ["AI / ML", "Data analysis", "Problem solving"],
    tone: "from-fuchsia-500/25 via-indigo-500/10",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

function Heading({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mb-12 max-w-2xl">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-violet-300">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">{title}</h2>
      {note && <p className="mt-4 max-w-xl text-base leading-7 text-slate-400">{note}</p>}
    </motion.div>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070711] text-white selection:bg-violet-400/30">
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "linear-gradient(rgba(167,139,250,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,.18) 1px, transparent 1px)", backgroundSize: "58px 58px", maskImage: "linear-gradient(to bottom, black, transparent 85%)" }} />
        <div className="absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-violet-700/20 blur-[120px]" />
        <div className="absolute right-[-10rem] top-[35rem] h-[28rem] w-[28rem] rounded-full bg-blue-600/15 blur-[120px]" />
      </div>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#080811]/75 backdrop-blur-2xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#home" className="flex items-center gap-3 font-semibold tracking-tight">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-violet-300/30 bg-violet-400/10 text-sm text-violet-200 shadow-[0_0_28px_rgba(139,92,246,.15)]">NA</span>
            <span className="text-base">Nikhil Anand<span className="text-violet-300">.</span></span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map(([label, href]) => <a key={label} href={href} className="text-sm text-slate-400 transition hover:text-white">{label}</a>)}
          </nav>
          <a href="#contact" className="hidden items-center rounded-full border border-violet-300/30 bg-violet-400/10 px-5 py-2.5 text-sm font-medium text-violet-100 transition hover:bg-violet-400/20 md:inline-flex">
            Let&apos;s talk <ArrowUpRight className="ml-2 h-4 w-4" />
          </a>
          <button aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg border border-white/10 p-2 md:hidden">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && <nav className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/10 px-5 py-5 md:hidden">
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)} className="text-sm text-slate-300">{label}</a>)}
        </nav>}
      </header>

      <section id="home" className="relative z-10 mx-auto grid min-h-[780px] max-w-7xl items-center gap-12 px-5 pb-20 pt-36 md:grid-cols-[1.15fr_.85fr] md:px-8">
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[.06] px-4 py-2 text-xs text-emerald-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Open to learning, collaboration & opportunities
          </motion.div>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08 }} className="mb-5 text-sm font-semibold tracking-[.25em] text-violet-300">HELLO, I&apos;M NIKHIL ANAND</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .16 }} className="max-w-3xl text-5xl font-bold leading-[1.04] tracking-[-.055em] sm:text-6xl lg:text-7xl">
            Curious mind.<br />Building with <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">code & ideas.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .28 }} className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            BCA student and aspiring software developer exploring web technologies, data and AI. I enjoy learning by building and solving meaningful problems.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .4 }} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#090912] transition hover:bg-violet-100">Explore my work <ArrowUpRight className="ml-2 h-4 w-4" /></a>
            <a href="#about" className="inline-flex items-center rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-white/80 transition hover:border-violet-300/40 hover:bg-white/5">About me <ArrowDown className="ml-2 h-4 w-4" /></a>
          </motion.div>
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-2"><MapPin size={14} /> Prayagraj, India</span>
            <span className="inline-flex items-center gap-2"><GraduationCap size={15} /> BCA · 5th Semester</span>
            <span className="inline-flex items-center gap-2"><Sparkles size={14} /> Always learning</span>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, scale: .94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: .25, duration: .8 }} className="relative mx-auto w-full max-w-[390px]">
          <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-violet-500/25 via-blue-500/10 to-cyan-400/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[.045] p-3 shadow-[0_25px_100px_rgba(0,0,0,.45)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-violet-950 via-slate-900 to-blue-950">
              <img
  src="/profile.webp.jpeg"
  alt="Nikhil Anand"
  className="h-full w-full object-cover"
  onError={(e) => {
    e.currentTarget.style.display = "none";
  }}
/>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070711] via-[#070711]/65 to-transparent p-6 pt-20">
                <p className="text-xs uppercase tracking-[.25em] text-violet-200">Developer in progress</p>
                <p className="mt-2 text-2xl font-semibold">Nikhil Anand</p>
                <p className="mt-1 text-sm text-slate-300">Learning · Building · Improving</p>
              </div>
            </div>
          </div>
          <div className="absolute -left-8 top-12 hidden rounded-2xl border border-white/10 bg-[#11111d]/90 p-4 shadow-xl backdrop-blur-xl sm:block">
            <Code2 className="mb-2 text-violet-300" size={20} /><p className="text-xs text-slate-400">Mindset</p><p className="text-sm font-semibold">Keep building.</p>
          </div>
          <div className="absolute -right-5 bottom-20 hidden rounded-2xl border border-white/10 bg-[#11111d]/90 p-4 shadow-xl backdrop-blur-xl sm:block">
            <Sparkles className="mb-2 text-cyan-300" size={20} /><p className="text-xs text-slate-400">Currently</p><p className="text-sm font-semibold">Exploring AI & Web</p>
          </div>
        </motion.div>
      </section>

      <section id="about" className="relative z-10 mx-auto max-w-7xl px-5 py-24 md:px-8">
        <Heading eyebrow="A little about me" title="Curious mind. Builder's mindset." note="I’m at the beginning of my professional journey, focused on building strong fundamentals and turning what I learn into practical work." />
        <div className="grid gap-5 md:grid-cols-[1.2fr_.8fr]">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="rounded-3xl border border-white/10 bg-white/[.035] p-7 md:p-9">
            <Terminal className="mb-6 text-violet-300" size={30} />
            <h3 className="mb-4 text-xl font-semibold">My journey so far</h3>
            <p className="leading-8 text-slate-400">I’m pursuing a Bachelor of Computer Applications at United Institute of Management (FUGS), Prayagraj. I’m developing my skills in programming and web development while exploring data science and AI/ML.</p>
            <p className="mt-4 leading-8 text-slate-400">A highlight of my learning journey was the Global Innovation Internship at the Asian Institute of Technology (AIT), Bangkok, where I explored emerging technologies, design thinking, data tools and cross-cultural collaboration.</p>
          </motion.div>
          <div className="grid gap-5">
            <div className="rounded-3xl border border-violet-300/15 bg-violet-400/[.055] p-7"><p className="mb-3 text-xs uppercase tracking-[.2em] text-violet-300">Currently focused on</p><h3 className="text-2xl font-semibold">Learning by <span className="text-violet-300">building.</span></h3><p className="mt-3 text-sm leading-7 text-slate-400">Strengthening Python, DSA, web development and practical problem-solving.</p></div>
            <div className="rounded-3xl border border-white/10 bg-white/[.035] p-7"><p className="mb-4 text-xs uppercase tracking-[.2em] text-slate-500">Beyond the screen</p><div className="flex flex-wrap gap-2">{["Table Tennis", "Poetry", "Exploring ideas"].map(x => <span key={x} className="rounded-full border border-white/10 px-3 py-2 text-xs text-slate-300">{x}</span>)}</div></div>
          </div>
        </div>
      </section>

      <section id="skills" className="relative z-10 mx-auto max-w-7xl px-5 py-24 md:px-8">
        <Heading eyebrow="What I work with" title="Tools in my learning stack." note="A growing toolkit. I’m continuously improving these skills through coursework, practice and personal projects." />
        <div className="grid gap-5 md:grid-cols-3">
          {skills.map((group, i) => {
            const Icon = group.icon; return <motion.div key={group.title} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * .08 }} className="group rounded-3xl border border-white/10 bg-white/[.035] p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-300/30 hover:bg-violet-400/[.06]">
              <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-violet-400/10 text-violet-200"><Icon size={22} /></div>
              <h3 className="mb-5 text-lg font-semibold">{group.title}</h3>
              <div className="flex flex-wrap gap-2">{group.items.map(item => <span key={item} className="rounded-lg border border-white/[.08] bg-black/20 px-3 py-2 text-xs text-slate-300">{item}</span>)}</div>
            </motion.div>;
          })}
        </div>
        <p className="mt-5 text-xs text-slate-600">This list reflects technologies I’m learning and working with; skill levels are not rated.</p>
      </section>

      <section id="experience" className="relative z-10 mx-auto max-w-7xl px-5 py-24 md:px-8">
        <Heading eyebrow="Experience & education" title="Learning beyond the classroom." note="Experiences that have shaped the way I think, collaborate and approach technology." />
        <div className="relative ml-3 border-l border-violet-300/20 pl-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="relative pb-10">
            <span className="absolute -left-[39px] top-1 h-3 w-3 rounded-full border-2 border-violet-300 bg-[#080811]" />
            <div className="rounded-3xl border border-white/10 bg-white/[.035] p-7 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-xs font-semibold uppercase tracking-[.2em] text-violet-300">Global innovation internship · 2026</p><span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">Completed</span></div>
              <h3 className="mt-3 text-2xl font-semibold">Asian Institute of Technology <span className="text-slate-500">(AIT)</span></h3>
              <p className="mt-1 text-sm text-slate-500">Bangkok, Thailand · June – July 2026</p>
              <p className="mt-5 max-w-3xl leading-7 text-slate-400">Selected for an international learning experience focused on innovation and emerging technologies. Explored Agentic AI, prompt engineering, exploratory data analysis, GIS tools, Power BI, design thinking, entrepreneurship and cross-cultural collaboration.</p>
              <div className="mt-5 flex flex-wrap gap-2">{["Agentic AI", "Prompt Engineering", "EDA", "GIS", "Power BI", "Design Thinking"].map(x => <span key={x} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400">{x}</span>)}</div>
            </div>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="relative">
            <span className="absolute -left-[39px] top-1 h-3 w-3 rounded-full border-2 border-blue-300 bg-[#080811]" />
            <div className="rounded-3xl border border-white/10 bg-white/[.035] p-7 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-blue-300">Education · 2024 – present</p>
              <h3 className="mt-3 text-2xl font-semibold">Bachelor of Computer Applications</h3>
              <p className="mt-1 text-sm text-slate-500">United Institute of Management (FUGS), Prayagraj</p>
              <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-400"><span className="inline-flex items-center gap-2"><GraduationCap size={16} /> BCA · 5th Semester</span><span className="inline-flex items-center gap-2"><Award size={16} /> CGPA: 7.7</span></div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="projects" className="relative z-10 mx-auto max-w-7xl px-5 py-24 md:px-8">
        <Heading eyebrow="Selected work & ideas" title="Ideas I want to bring to life." note="These are project concepts and works in progress — I’ll add live demos and repositories as they become ready." />
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project, i) => <motion.article key={project.no} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * .08 }} className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[.035] p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-300/30">
            <div className={`pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-br ${project.tone} to-transparent opacity-90`} />
            <div className="relative"><div className="mb-12 flex items-center justify-between"><span className="font-mono text-xs text-slate-500">{project.no} / 03</span><span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[10px] text-slate-300">{project.status}</span></div><p className="mb-2 text-[10px] uppercase tracking-[.18em] text-violet-200/70">Project concept</p><h3 className="text-xl font-semibold">{project.name}</h3><p className="mt-4 min-h-[112px] text-sm leading-7 text-slate-400">{project.description}</p><div className="mt-5 flex flex-wrap gap-2">{project.tags.map(tag => <span key={tag} className="rounded-md bg-white/[.05] px-2.5 py-1.5 text-[10px] text-slate-400">{tag}</span>)}</div><div className="mt-7 inline-flex items-center gap-2 text-xs font-medium text-violet-200">Concept preview <ArrowUpRight size={14} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></div></div>
          </motion.article>)}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-violet-300/15 bg-gradient-to-br from-violet-500/[.12] via-white/[.035] to-blue-500/[.08] p-8 md:p-12">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center"><div><p className="mb-4 text-xs font-semibold uppercase tracking-[.25em] text-violet-300">What drives me</p><h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">Stay curious. Keep experimenting. Make things that matter.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">I believe progress comes from consistency, asking better questions and being willing to learn something new every day.</p></div><div className="grid h-24 w-24 place-items-center rounded-3xl border border-violet-300/20 bg-violet-400/10 text-violet-200"><BrainCircuit size={42} strokeWidth={1.3} /></div></div>
        </div>
      </section>

      <section id="contact" className="relative z-10 mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[.25em] text-violet-300">Have an idea?</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Let&apos;s create something <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">meaningful.</span></h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">I’m open to connecting with fellow developers, learning from experienced people and exploring internship or collaboration opportunities.</p>
   <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=sominikhil721@gmail.com&su=Hello%20Nikhil"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-9 inline-flex items-center rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#090912] transition hover:bg-violet-100"
>
  Say hello <Mail className="ml-2 h-4 w-4" />
</a>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="https://github.com/nikhil123-jpg" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-slate-400 transition hover:border-violet-300/30 hover:text-white"><Github size={17} /> GitHub <ExternalLink size={12} /></a>
            <a href=" https://www.linkedin.com/in/nikhil-anand-72346a34b?utm_source=share_via&utm_content=profile&utm_medium=member_android/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-slate-400 transition hover:border-violet-300/30 hover:text-white"><Linkedin size={17} /> LinkedIn <ExternalLink size={12} /></a>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/[.07] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 text-xs text-slate-500 sm:flex-row md:px-8">
          <p>© {new Date().getFullYear()} Nikhil Anand. Built with curiosity & code.</p>
          <a href="#home" className="inline-flex items-center gap-2 transition hover:text-white">Back to top <ChevronRight size={13} className="-rotate-90" /></a>
        </div>
      </footer>
    </main>
  );
}
