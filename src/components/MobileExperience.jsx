import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, ChevronRight, X } from "lucide-react";
import {
  identity,
  story,
  projects,
  experiments,
  career,
  achievements,
  skills,
} from "@/data/portfolio";

// Mobile: card-based exploration visually related to the desktop world.
export default function MobileExperience() {
  const [open, setOpen] = useState(null);
  const [project, setProject] = useState(null);

  const cards = [
    { id: "origin", label: "STORY", code: "00" },
    { id: "projects", label: "PROJECTS", code: "03" },
    { id: "lab", label: "RESEARCH LAB", code: "04" },
    { id: "career", label: "CAREER", code: "02" },
    { id: "achievements", label: "ARCHIVE", code: "05" },
    { id: "network", label: "NETWORK", code: "06" },
    { id: "contact", label: "CONTACT", code: "07" },
  ];

  const nameParts = identity.name.split(" ");
  const lastName = nameParts.pop();
  const firstNames = nameParts.join(" ");

  return (
    <div className="min-h-screen bg-void text-[#E2E4E9] relative overflow-hidden">
      <div className="absolute inset-0 grain opacity-30 pointer-events-none" />
      <div
        className="absolute -top-20 left-1/2 -translate-x-1/2 w-[120%] h-64 opacity-20 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #0057FF 0%, transparent 70%)" }}
      />

      <div className="relative px-5 pt-10 pb-20">
        <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF]">AKM / SYSTEM_OS</p>
        <h1 className="mt-3 text-3xl font-light tracking-[0.06em]">{firstNames}</h1>
        <p className="font-mono-tech text-xs tracking-[0.3em] text-[#0057FF]">{lastName}</p>
        <p className="mt-2 font-mono-tech text-[11px] tracking-[0.15em] text-[#8A929B]">
          {identity.title}
        </p>
        <p className="mt-5 text-sm text-[#8A929B] leading-relaxed text-balance">{identity.tagline}</p>

        <div className="mt-10 space-y-3">
          {cards.map((c) => (
            <button
              key={c.id}
              onClick={() => setOpen(c.id)}
              className="w-full flex items-center gap-4 border border-hairline p-4 text-left active:bg-[#0057FF]/5 transition-colors"
            >
              <span className="font-mono-tech text-xs text-[#3a4047] w-8">{c.code}</span>
              <span className="flex-1 text-lg tracking-wide">{c.label}</span>
              <ChevronRight size={16} className="text-[#8A929B]" />
            </button>
          ))}
        </div>

        <div className="mt-10 flex gap-5">
          <a href={identity.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.15em] text-[#8A929B]"><Github size={14} /> GITHUB</a>
          <a href={identity.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.15em] text-[#8A929B]"><Linkedin size={14} /> LINKEDIN</a>
          <a href={`mailto:${identity.email}`} className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.15em] text-[#8A929B]"><Mail size={14} /> EMAIL</a>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 bg-void flex flex-col"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-hairline">
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF]">{cards.find((c) => c.id === open)?.code} / {cards.find((c) => c.id === open)?.label}</span>
              <button onClick={() => { setOpen(null); setProject(null); }} className="text-[#8A929B]"><X size={18} /></button>
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-6">
              <MobileContent id={open} project={project} setProject={setProject} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileContent({ id, project, setProject }) {
  if (id === "origin") {
    return (
      <div>
        {story.paragraphs.map((p, i) => (
          <p key={i} className="text-[#E2E4E9] leading-relaxed mb-4">{p}</p>
        ))}
        <div className="mt-6 border-t border-hairline pt-6">
          <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF] mb-3">WRITING</p>
          <p className="text-sm text-[#8A929B] mb-4">{story.writing.summary}</p>
          <ul className="space-y-1.5 mb-4">
            {story.writing.stats.map((s) => <li key={s} className="text-sm">▸ {s}</li>)}
          </ul>
          {story.writing.platforms.map((p) => (
            <div key={p.name} className="border border-hairline p-3 mb-2">
              <p>{p.name}</p>
              <p className="font-mono-tech text-[10px] text-[#8A929B]">{p.note}</p>
            </div>
          ))}
          <p className="font-mono-tech text-[10px] text-[#8A929B] mt-2">{story.writing.note}</p>
        </div>
      </div>
    );
  }
  if (id === "projects") {
    if (project) {
      const p = project;
      return (
        <div>
          <button onClick={() => setProject(null)} className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B] mb-4">← BACK</button>
          <h2 className="text-2xl font-light">{p.title}</h2>
          <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B] mt-1">{p.category}</p>
          <Section label="OVERVIEW">{p.description}</Section>
          <Section label="APPROACH">{p.approach}</Section>
          <Section label="TECH"><div className="flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="font-mono-tech text-[10px] text-[#8A929B] border border-hairline px-2 py-1">{t}</span>)}</div></Section>
        </div>
      );
    }
    return (
      <div className="divide-y divide-[#1A1C1E]">
        {projects.map((p) => (
          <button key={p.id} onClick={() => setProject(p)} className="w-full py-4 text-left flex items-center gap-3">
            <span className="font-mono-tech text-[10px] text-[#3a4047] w-16">{p.code}</span>
            <span className="flex-1">
              <span className="block text-[#E2E4E9]">{p.title}</span>
              <span className="block font-mono-tech text-[10px] text-[#8A929B] mt-0.5">{p.category}</span>
            </span>
            <ChevronRight size={14} className="text-[#8A929B]" />
          </button>
        ))}
      </div>
    );
  }
  if (id === "lab") {
    return (
      <div className="space-y-4">
        {experiments.map((e) => (
          <div key={e.id} className="border border-hairline p-4">
            <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF]">{e.code}</p>
            <h3 className="mt-1 text-lg">{e.title}</h3>
            <p className="mt-2 text-sm text-[#8A929B]">{e.summary}</p>
            <p className="mt-2 text-sm"><span className="text-[#0057FF]">▸ </span>{e.finding}</p>
          </div>
        ))}
        <div className="mt-6">
          <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF] mb-3">SKILLS</p>
          {skills.map((s) => (
            <div key={s.domain} className="py-2">
              <p>{s.domain}</p>
              <p className="font-mono-tech text-[10px] text-[#8A929B]">{s.via}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (id === "career") {
    return (
      <div className="pl-5 border-l border-hairline space-y-8">
        {career.map((c) => (
          <div key={c.id} className="relative">
            <span className="absolute -left-[23px] top-1 w-2 h-2 rounded-full bg-[#0057FF]" />
            <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF]">{c.year}</p>
            <h3 className="mt-1 text-lg">{c.org}</h3>
            <p className="font-mono-tech text-[10px] text-[#8A929B]">{c.role}</p>
            <p className="mt-2 text-sm text-[#E2E4E9]">{c.summary}</p>
            <ul className="mt-2 space-y-1 text-sm text-[#8A929B]">{c.work.map((w) => <li key={w}>▸ {w}</li>)}</ul>
          </div>
        ))}
      </div>
    );
  }
  if (id === "achievements") {
    return (
      <div className="divide-y divide-[#1A1C1E]">
        {achievements.map((a) => (
          <div key={a.id} className="py-4 flex gap-4">
            <span className="font-mono-tech text-xl text-[#3a4047] w-8">{a.code}</span>
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF]">{a.kind}</p>
              <h3 className="mt-1">{a.title}</h3>
              <p className="mt-1 text-sm text-[#8A929B]">{a.detail}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (id === "network") {
    return (
      <div>
        <div className="divide-y divide-[#1A1C1E] mb-6">
          {projects.map((p, i) => (
            <div key={p.id} className="py-3 flex items-center gap-3">
              <span className="font-mono-tech text-sm text-[#3a4047] w-8">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1"><span className="block">{p.title}</span><span className="font-mono-tech text-[10px] text-[#8A929B]">{p.category}</span></span>
            </div>
          ))}
        </div>
        <a href={identity.github} target="_blank" rel="noreferrer" className="block border border-hairline p-4 mb-3 flex justify-between"><span>GitHub</span><span className="text-[#8A929B] text-xs">↗</span></a>
        <a href={identity.linkedin} target="_blank" rel="noreferrer" className="block border border-hairline p-4 flex justify-between"><span>LinkedIn</span><span className="text-[#8A929B] text-xs">↗</span></a>
      </div>
    );
  }
  if (id === "contact") {
    return (
      <div>
        <p className="text-[#E2E4E9]">Open to building intelligent systems with serious teams.</p>
        <p className="mt-6 font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF]">EMAIL</p>
        <a href={`mailto:${identity.email}`} className="text-[#0057FF] underline">{identity.email}</a>
        <div className="mt-6 flex gap-5">
          <a href={identity.github} target="_blank" rel="noreferrer" className="font-mono-tech text-[11px] text-[#0057FF]">GITHUB ↗</a>
          <a href={identity.linkedin} target="_blank" rel="noreferrer" className="font-mono-tech text-[11px] text-[#0057FF]">LINKEDIN ↗</a>
          <a href={identity.resume} target="_blank" rel="noreferrer" className="font-mono-tech text-[11px] text-[#0057FF]">RESUME ↗</a>
        </div>
      </div>
    );
  }
  return null;
}

function Section({ label, children }) {
  return (
    <div className="mt-6">
      <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF] mb-2">{label}</p>
      <div className="text-sm text-[#E2E4E9] leading-relaxed">{children}</div>
    </div>
  );
}