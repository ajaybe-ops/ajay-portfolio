import { useState, useEffect } from "react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";
import { Github, ExternalLink } from "lucide-react";
import ContentPanel, { Field, TagList, ExtLink } from "./ContentPanel";
import { base44 } from "@/api/base44Client";
import { trackEvent } from "@/lib/analytics";
import {
  story,
  projects,
  experiments,
  career,
  achievements,
  skills,
  radarSkills,
  identity,
} from "@/data/portfolio";

export function OriginPanel({ open, onClose }) {
  return (
    <ContentPanel open={open} onClose={onClose} title="STORY" code="CHAPTER / 01" station="PERSONAL LOG">
      {story.paragraphs.map((p, i) => (
        <p key={i} className="text-[#E2E4E9] leading-relaxed text-sm md:text-base mb-5">
          {p}
        </p>
      ))}

      <div className="mt-10 border-t border-hairline pt-8">
        <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF] mb-3">WRITING</p>
        <p className="text-sm text-[#8A929B] leading-relaxed mb-5">{story.writing.summary}</p>
        <ul className="space-y-1.5 mb-6">
          {story.writing.stats.map((s) => (
            <li key={s} className="flex items-start gap-2 text-sm text-[#E2E4E9]">
              <span className="text-[#0057FF] mt-0.5">▸</span> {s}
            </li>
          ))}
        </ul>
        <div className="grid grid-cols-2 gap-4 mb-4">
          {story.writing.platforms.map((p) => (
            <div key={p.name} className="border border-hairline p-4">
              <p className="text-[#E2E4E9]">{p.name}</p>
              <p className="font-mono-tech text-[10px] tracking-[0.15em] text-[#8A929B] mt-1">{p.note}</p>
            </div>
          ))}
        </div>
        <p className="font-mono-tech text-[10px] tracking-[0.15em] text-[#8A929B]">{story.writing.note}</p>
      </div>
    </ContentPanel>
  );
}

export function ProjectsPanel({ open, onClose, onSelectProject }) {
  return (
    <ContentPanel open={open} onClose={onClose} title="PROJECTS" code="SYSTEM / 03" station="INTELLIGENCE LAB">
      <p className="text-[#8A929B] text-sm mb-8">Selected builds. Select a case file to inspect.</p>
      <div className="divide-y divide-[#1A1C1E]">
        {projects.map((p) => (
          <button
            key={p.id}
            onClick={() => onSelectProject(p)}
            className="group w-full flex items-center gap-4 py-5 text-left hover:bg-[#0057FF]/5 transition-colors px-2 -mx-2"
          >
            <span className="font-mono-tech text-[10px] text-[#3a4047] w-16">{p.code}</span>
            <span className="flex-1">
              <span className="block text-lg text-[#E2E4E9] group-hover:text-[#0057FF] transition-colors">{p.title}</span>
              <span className="block font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B] mt-1">{p.category}</span>
            </span>
            <span className="font-mono-tech text-[10px] text-[#8A929B] group-hover:text-[#E2E4E9] transition-colors">OPEN →</span>
          </button>
        ))}
      </div>
    </ContentPanel>
  );
}

export function ProjectDetail({ project, onClose }) {
  const p = project;
  return (
    <ContentPanel open={!!p} onClose={onClose} title={p?.title} code={p?.code} station="CASE FILE">
      {p && (
        <>
          <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF] mb-8">{p.category}</p>
          <Field label="OVERVIEW">{p.description}</Field>
          <Field label="APPROACH">{p.approach}</Field>
          <Field label="TECHNOLOGIES">
            <TagList items={p.tech} />
          </Field>
          <div className="flex gap-6 mt-10 pt-6 border-t border-hairline">
            <ExtLink href={identity.github}>GITHUB</ExtLink>
          </div>
        </>
      )}
    </ContentPanel>
  );
}

export function LabPanel({ open, onClose }) {
  return (
    <ContentPanel open={open} onClose={onClose} title="RESEARCH LAB" code="SYSTEM / 04" station="EXPERIMENTS">
      <p className="text-[#8A929B] text-sm mb-8">Ongoing research notes.</p>
      <div className="space-y-6">
        {experiments.map((e) => (
          <div key={e.id} className="border border-hairline p-5 hover:border-[#0057FF]/30 transition-colors">
            <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF]">{e.code}</p>
            <h3 className="mt-2 text-xl text-[#E2E4E9]">{e.title}</h3>
            <p className="mt-2 text-sm text-[#8A929B] leading-relaxed">{e.summary}</p>
            <p className="mt-3 text-sm text-[#E2E4E9]"><span className="text-[#0057FF]">Finding ▸ </span>{e.finding}</p>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <div className="flex items-center justify-between mb-3">
          <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF]">CAPABILITY MATRIX</p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0057FF] radar-live-indicator" />
            <span className="font-mono-tech text-[9px] tracking-[0.15em] text-[#8A929B]">LIVE FEED</span>
          </div>
        </div>
        <div className="relative w-full h-72 border border-hairline bg-[#0A0B0D] scanlines overflow-hidden">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarSkills} outerRadius="68%">
              <PolarGrid stroke="#1A1C1E" strokeOpacity={0.6} />
              <PolarAngleAxis dataKey="axis" tick={{ fill: "#8A929B", fontSize: 8, fontFamily: "var(--font-mono)", letterSpacing: "0.08em" }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name="Previous" dataKey="prevLevel" stroke="#3a4047" fill="#3a4047" fillOpacity={0.06} strokeWidth={1} strokeDasharray="3 3" />
              <Radar name="Current" dataKey="level" stroke="#0057FF" fill="#0057FF" fillOpacity={0.18} strokeWidth={1.5}
                dot={({ cx, cy, index }) => (
                  <circle key={index} cx={cx} cy={cy} r={3} fill="#0057FF" className="radar-pulse-dot" style={{ animationDelay: `${index * 0.25}s` }} />
                )}
              />
            </RadarChart>
          </ResponsiveContainer>
          <div className="radar-sweep-overlay absolute inset-0 pointer-events-none" />
          <div className="absolute top-2 left-2 font-mono-tech text-[8px] tracking-[0.15em] text-[#3a4047]">SIGNAL // SKILL_MATRIX_v2.1</div>
          <div className="absolute bottom-2 right-2 font-mono-tech text-[8px] tracking-[0.15em] text-[#3a4047]">DELTA: +14% YoY</div>
        </div>
        <div className="flex justify-between mt-2 px-1">
          <span className="font-mono-tech text-[9px] tracking-[0.15em] text-[#3a4047]">━ PREVIOUS CYCLE</span>
          <span className="font-mono-tech text-[9px] tracking-[0.15em] text-[#0057FF]">━ CURRENT CYCLE</span>
        </div>
      </div>

      <div className="mt-8">
        <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF] mb-4">SKILLS, DEMONSTRATED</p>
        <div className="space-y-4">
          {skills.map((s) => (
            <div key={s.domain} className="flex flex-col gap-1">
              <span className="text-[#E2E4E9]">{s.domain}</span>
              <span className="font-mono-tech text-[10px] tracking-[0.15em] text-[#8A929B]">{s.via}</span>
            </div>
          ))}
        </div>
      </div>
    </ContentPanel>
  );
}

export function CareerPanel({ open, onClose }) {
  return (
    <ContentPanel open={open} onClose={onClose} title="CAREER" code="SYSTEM / 02" station="CHRONOS CORRIDOR">
      <p className="text-[#8A929B] text-sm mb-8">Internships and education, most recent first.</p>
      <div className="relative pl-6 border-l border-hairline space-y-10">
        {career.map((c) => (
          <div key={c.id} className="relative">
            <span className="absolute -left-[27px] top-1 w-2.5 h-2.5 rounded-full bg-[#0057FF] ring-4 ring-[#0d0f12]" />
            <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF]">{c.year}</p>
            <h3 className="mt-1 text-xl text-[#E2E4E9]">{c.org}</h3>
            <p className="font-mono-tech text-[11px] tracking-[0.15em] text-[#8A929B] mt-1">{c.role}</p>
            <p className="mt-3 text-sm text-[#E2E4E9] leading-relaxed">{c.summary}</p>
            <ul className="mt-3 space-y-1">
              {c.work.map((w) => (
                <li key={w} className="text-sm text-[#8A929B] flex items-start gap-2">
                  <span className="text-[#0057FF] mt-0.5">▸</span> {w}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </ContentPanel>
  );
}

export function AchievementsPanel({ open, onClose }) {
  return (
    <ContentPanel open={open} onClose={onClose} title="ARCHIVE" code="SYSTEM / 05" station="ARCHIVE">
      <p className="text-[#8A929B] text-sm mb-8">Verified record.</p>
      <div className="divide-y divide-[#1A1C1E]">
        {achievements.map((a) => (
          <div key={a.id} className="py-5 flex gap-5">
            <span className="font-mono-tech text-2xl text-[#3a4047] w-10">{a.code}</span>
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF]">{a.kind}</p>
              <h3 className="mt-1 text-lg text-[#E2E4E9]">{a.title}</h3>
              <p className="mt-1 text-sm text-[#8A929B]">{a.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </ContentPanel>
  );
}

export function NetworkPanel({ open, onClose }) {
  const [repos, setRepos] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!open || repos || loading) return;
    setLoading(true);
    base44.functions
      .invoke("getGithubActivity", {})
      .then((res) => {
        setRepos(res.data?.repos || []);
        setError(null);
      })
      .catch((e) => setError(e.message || "Failed to load"))
      .finally(() => setLoading(false));
  }, [open]);

  const fmtDate = (iso) => {
    if (!iso) return "";
    const d = new Date(iso);
    const now = new Date();
    const diffH = Math.floor((now - d) / 36e5);
    if (diffH < 1) return "just now";
    if (diffH < 24) return `${diffH}h ago`;
    if (diffH < 168) return `${Math.floor(diffH / 24)}d ago`;
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <ContentPanel open={open} onClose={onClose} title="NETWORK" code="SYSTEM / 06" station="COMMUNICATIONS">
      <p className="text-[#8A929B] text-sm mb-8">Live repository activity, synced from GitHub.</p>

      {loading && (
        <div className="flex items-center gap-3 py-8">
          <div className="w-5 h-5 border-2 border-[#0057FF]/30 border-t-[#0057FF] rounded-full animate-spin" />
          <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B]">FETCHING LIVE DATA...</span>
        </div>
      )}

      {error && !loading && (
        <div className="border border-hairline p-4 mb-6">
          <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B]">SIGNAL UNAVAILABLE — SHOWING STATIC INDEX</p>
        </div>
      )}

      {!loading && repos && repos.length > 0 && (
        <div className="divide-y divide-[#1A1C1E] mb-10">
          {repos.map((r, i) => (
            <a
              key={r.fullName || i}
              href={r.url}
              target="_blank"
              rel="noreferrer"
              className="py-4 flex items-start gap-4 group hover:bg-[#0057FF]/5 -mx-2 px-2 transition-colors"
            >
              <span className="font-mono-tech text-lg text-[#3a4047] w-8 pt-0.5">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <Github size={13} className="text-[#8A929B] group-hover:text-[#0057FF] transition-colors" />
                  <span className="text-[#E2E4E9] group-hover:text-[#0057FF] transition-colors truncate">{r.name}</span>
                  {r.language && (
                    <span className="font-mono-tech text-[9px] tracking-[0.15em] text-[#8A929B] border border-hairline px-1.5 py-0.5 ml-auto shrink-0">
                      {r.language}
                    </span>
                  )}
                </div>
                {r.description && (
                  <p className="text-xs text-[#8A929B] mt-1 line-clamp-2">{r.description}</p>
                )}
                {r.lastCommit && (
                  <div className="flex items-center gap-3 mt-2">
                    <span className="font-mono-tech text-[9px] tracking-[0.15em] text-[#0057FF]">{r.lastCommit.sha}</span>
                    <span className="text-xs text-[#8A929B] truncate">{r.lastCommit.message}</span>
                    <span className="font-mono-tech text-[9px] tracking-[0.15em] text-[#3a4047] ml-auto shrink-0">{fmtDate(r.lastCommit.date)}</span>
                  </div>
                )}
              </div>
              <ExternalLink size={12} className="text-[#8A929B] group-hover:text-[#E2E4E9] transition-colors shrink-0 mt-1" />
            </a>
          ))}
        </div>
      )}

      {!loading && (!repos || repos.length === 0) && !error && (
        <div className="divide-y divide-[#1A1C1E] mb-10">
          {projects.map((p, i) => (
            <div key={p.id} className="py-4 flex items-center gap-5">
              <span className="font-mono-tech text-lg text-[#3a4047] w-8">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex-1">
                <p className="text-[#E2E4E9]">{p.title}</p>
                <p className="font-mono-tech text-[10px] tracking-[0.15em] text-[#8A929B] mt-1">{p.category}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        <a href={identity.github} target="_blank" rel="noreferrer" onClick={() => trackEvent({ eventName: "external_link_click", properties: { target: "github_profile" } })} className="border border-hairline p-4 flex justify-between items-center hover:border-[#0057FF]/40 transition-colors">
          <span className="text-[#E2E4E9]">GitHub Profile</span>
          <span className="font-mono-tech text-[10px] text-[#8A929B]">EXTERNAL ↗</span>
        </a>
        <a href={identity.linkedin} target="_blank" rel="noreferrer" onClick={() => trackEvent({ eventName: "external_link_click", properties: { target: "linkedin_profile" } })} className="border border-hairline p-4 flex justify-between items-center hover:border-[#0057FF]/40 transition-colors">
          <span className="text-[#E2E4E9]">LinkedIn Profile</span>
          <span className="font-mono-tech text-[10px] text-[#8A929B]">EXTERNAL ↗</span>
        </a>
      </div>
    </ContentPanel>
  );
}

export function ContactPanel({ open, onClose }) {
  return (
    <ContentPanel open={open} onClose={onClose} title="CONTACT" code="SYSTEM / 07" station="CONTACT HUB">
      <Field label="STATUS">Open to building intelligent systems with serious teams.</Field>
      <Field label="EMAIL">
        <a href={`mailto:${identity.email}`} className="text-[#0057FF] hover:underline">{identity.email}</a>
      </Field>
      <div className="flex gap-6 mt-8">
        <ExtLink href={identity.github} onClick={() => trackEvent({ eventName: "external_link_click", properties: { target: "github" } })}>GITHUB</ExtLink>
        <ExtLink href={identity.linkedin} onClick={() => trackEvent({ eventName: "external_link_click", properties: { target: "linkedin" } })}>LINKEDIN</ExtLink>
        <ExtLink href={identity.resume} onClick={() => trackEvent({ eventName: "external_link_click", properties: { target: "resume" } })}>RESUME</ExtLink>
      </div>
    </ContentPanel>
  );
}