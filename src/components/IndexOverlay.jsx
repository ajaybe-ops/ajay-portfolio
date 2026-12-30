import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search } from "lucide-react";
import { chapters, projects, identity } from "@/data/portfolio";
import { trackEvent } from "@/lib/analytics";

export default function IndexOverlay({ open, onClose, onNavigate, onSelectProject }) {
  const [query, setQuery] = useState("");
  const [activeTech, setActiveTech] = useState(null);

  const allTechs = [...new Set(projects.flatMap((p) => p.tech))].sort();

  const filteredProjects = (query.trim() || activeTech)
    ? projects.filter((p) => {
        const q = query.toLowerCase();
        const matchesQuery = !q || p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.tech.some((t) => t.toLowerCase().includes(q));
        const matchesTech = !activeTech || p.tech.includes(activeTech);
        return matchesQuery && matchesTech;
      })
    : [];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-void/95 backdrop-blur-sm flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 grain opacity-30 pointer-events-none" />
          <div className="flex items-center justify-between px-6 py-5 border-b border-hairline">
            <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B]">
              WORLD INDEX / FULL NAVIGATION
            </span>
            <button onClick={onClose} className="text-[#8A929B] hover:text-[#E2E4E9] transition-colors">
              <X size={18} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar px-6 py-10 md:py-16">
            <div className="max-w-4xl mx-auto">
              {/* Search / filter bar */}
              <div className="relative mb-4">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A929B] pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by skill or technology..."
                  className="w-full bg-[#0A0B0D] border border-hairline pl-10 pr-4 py-3 text-sm text-[#E2E4E9] placeholder-[#3a4047] focus:border-[#0057FF]/40 focus:outline-none transition-colors font-mono-tech"
                />
              </div>

              {/* Skill / language filter chips */}
              <div className="flex flex-wrap gap-2 mb-10">
                {allTechs.map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveTech(activeTech === t ? null : t)}
                    className={`font-mono-tech text-[9px] tracking-[0.1em] px-2.5 py-1 border transition-colors ${
                      activeTech === t
                        ? "border-[#0057FF] text-[#0057FF] bg-[#0057FF]/10"
                        : "border-hairline text-[#8A929B] hover:text-[#E2E4E9] hover:border-[#0057FF]/30"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              {(query.trim() || activeTech) ? (
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF] mb-3">
                    PROJECTS · {filteredProjects.length} RESULT{filteredProjects.length !== 1 ? "S" : ""}
                  </p>
                  <div className="divide-y divide-[#1A1C1E]">
                    {filteredProjects.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => { trackEvent({ eventName: "index_search_select", properties: { query, tech_filter: activeTech, project_id: p.id } }); onSelectProject?.(p); }}
                        className="group w-full flex items-baseline gap-4 py-5 text-left hover:bg-[#0057FF]/5 transition-colors px-2 -mx-2"
                      >
                        <span className="font-mono-tech text-xs text-[#3a4047] w-20">{p.code}</span>
                        <div className="flex-1">
                          <span className="block text-xl holo-text text-[#E2E4E9] group-hover:text-[#0057FF] transition-colors">{p.title}</span>
                          <span className="block font-mono-tech text-[10px] tracking-[0.15em] text-[#8A929B] mt-1">
                            {p.category} · {p.tech.join(", ")}
                          </span>
                        </div>
                        <span className="font-mono-tech text-[10px] text-[#8A929B] group-hover:text-[#E2E4E9] transition-colors">OPEN →</span>
                      </button>
                    ))}
                  </div>
                  {filteredProjects.length === 0 && (
                    <p className="text-[#8A929B] text-sm py-4">No projects match your filters.</p>
                  )}
                </div>
              ) : (
                <>
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF] mb-3">CHAPTERS</p>
                  <div className="divide-y divide-[#1A1C1E]">
                    {chapters.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => { trackEvent({ eventName: "index_chapter_navigate", properties: { chapter: c.id } }); onNavigate(c.id); }}
                        className="group w-full flex items-baseline gap-6 py-5 text-left hover:bg-[#0057FF]/5 transition-colors px-2 -mx-2"
                      >
                        <span className="font-mono-tech text-xs text-[#3a4047] w-10">{c.num}</span>
                        <span className="text-2xl md:text-4xl font-light tracking-wide holo-text text-[#E2E4E9] group-hover:text-[#0057FF] transition-colors">
                          {c.title}
                        </span>
                        <span className="hidden md:block ml-auto font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B]">
                          {c.station}
                        </span>
                        <span className="ml-auto md:ml-4 text-xs text-[#8A929B] group-hover:text-[#E2E4E9] transition-colors">
                          {c.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
                <a href={identity.github} target="_blank" rel="noreferrer" className="border border-hairline p-5 hover:border-[#0057FF]/40 transition-colors">
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B]">EXTERNAL</p>
                  <p className="mt-2 text-[#E2E4E9]">GitHub ↗</p>
                </a>
                <a href={identity.linkedin} target="_blank" rel="noreferrer" className="border border-hairline p-5 hover:border-[#0057FF]/40 transition-colors">
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B]">EXTERNAL</p>
                  <p className="mt-2 text-[#E2E4E9]">LinkedIn ↗</p>
                </a>
                <a href={`mailto:${identity.email}`} className="border border-hairline p-5 hover:border-[#0057FF]/40 transition-colors">
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B]">EXTERNAL</p>
                  <p className="mt-2 text-[#E2E4E9]">Email ↗</p>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}