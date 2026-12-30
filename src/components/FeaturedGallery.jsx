import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect } from "react";
import { projects } from "@/data/portfolio";

// Immersive, full-screen card-based gallery for the top 3 AI projects.
// Presented as a cinematic case-study reveal — centered cards with
// staggered entrance, holographic styling, and a dark blurred backdrop
// that makes it feel like the gallery is projected from within the monolith.
export default function FeaturedGallery({ open, onClose, onSelectProject, onViewAll }) {
  const featured = projects.slice(0, 3);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Depth-of-field backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-void/90 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={onClose}
          />

          {/* Full-screen gallery */}
          <motion.div
            className="fixed inset-0 z-40 overflow-y-auto no-scrollbar"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-0 grain opacity-20 pointer-events-none" />
            <div className="absolute inset-0 scanlines opacity-5 pointer-events-none" />

            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-5 bg-[#0A0B0D]/80 backdrop-blur border-b border-hairline">
              <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B]">
                SYSTEM / 03 <span className="text-[#0057FF] mx-2">/</span> INTELLIGENCE LAB
              </div>
              <button
                onClick={onClose}
                className="text-[#8A929B] hover:text-[#E2E4E9] transition-colors flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.2em]"
              >
                CLOSE <X size={14} />
              </button>
            </div>

            <div className="min-h-full flex flex-col items-center justify-center px-6 py-16">
              {/* Title block */}
              <motion.div
                className="text-center mb-14"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <p className="font-mono-tech text-[10px] tracking-[0.3em] text-[#0057FF] mb-3">FEATURED CASE STUDIES</p>
                <h2 className="text-4xl md:text-6xl font-light tracking-wide holo-text text-[#E2E4E9]">SELECTED WORK</h2>
                <p className="text-[#8A929B] text-sm mt-4">Top three AI projects — click a card to inspect.</p>
              </motion.div>

              {/* Case study cards */}
              <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6">
                {featured.map((p, i) => (
                  <motion.button
                    key={p.id}
                    onClick={() => onSelectProject(p)}
                    className="group relative text-left border border-hairline overflow-hidden hover:border-[#0057FF]/40 transition-all bg-[#0d0f12] flex flex-col"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.25 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* Faded index watermark */}
                    <div className="absolute top-0 right-0 font-mono-tech text-[64px] leading-none text-[#0057FF]/[0.04] p-4 pointer-events-none select-none">
                      {String(i + 1).padStart(2, "0")}
                    </div>

                    <div className="relative p-6 md:p-8 flex flex-col h-full">
                      <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#3a4047] mb-4">{p.code}</span>
                      <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF] mb-3">{p.category}</span>
                      <h3 className="text-xl md:text-2xl holo-text text-[#E2E4E9] group-hover:text-white transition-colors mb-4">{p.title}</h3>
                      <p className="text-sm text-[#8A929B] leading-relaxed mb-6 flex-1">{p.description}</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {p.tech.slice(0, 4).map((t) => (
                          <span key={t} className="font-mono-tech text-[9px] tracking-[0.1em] text-[#8A929B] border border-hairline px-2 py-1">{t}</span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 text-[#0057FF] group-hover:gap-3 transition-all">
                        <span className="font-mono-tech text-[10px] tracking-[0.2em]">OPEN CASE FILE</span>
                        <ArrowRight size={12} />
                      </div>
                    </div>

                    {/* Hover glow line */}
                    <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0057FF] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.button>
                ))}
              </div>

              {/* View All */}
              <motion.button
                onClick={onViewAll}
                className="mt-14 font-mono-tech text-[10px] tracking-[0.3em] text-[#8A929B] hover:text-[#0057FF] transition-colors flex items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.75 }}
              >
                VIEW ALL PROJECTS <ArrowUpRight size={14} />
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}