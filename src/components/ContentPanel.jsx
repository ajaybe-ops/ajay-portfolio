import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { useEffect } from "react";

// Generic cinematic content shell that slides over the world.
export default function ContentPanel({ open, onClose, title, code, station, children }) {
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
          {/* depth-of-field backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-void/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed top-0 right-0 bottom-0 z-40 w-full md:max-w-2xl bg-[#0d0f12] border-l border-hairline overflow-y-auto no-scrollbar"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#0d0f12]/90 backdrop-blur border-b border-hairline">
              <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B] holo-text">
                {code} <span className="text-[#0057FF] mx-2">/</span> {station}
              </div>
              <button onClick={onClose} className="text-[#8A929B] hover:text-[#E2E4E9] transition-colors flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.2em]">
                CLOSE <X size={14} />
              </button>
            </div>
            <div className="px-6 md:px-10 py-10">
              <motion.h2
                className="text-3xl md:text-5xl font-light tracking-wide text-[#E2E4E9] holo-text"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.5 }}
              >
                {title}
              </motion.h2>
              <div className="mt-8">{children}</div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function Field({ label, children }) {
  return (
    <div className="mb-7">
      <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#0057FF] mb-2 holo-text">{label}</p>
      <div className="text-[#E2E4E9] leading-relaxed text-sm md:text-base">{children}</div>
    </div>
  );
}

export function TagList({ items }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <span key={t} className="font-mono-tech text-[10px] tracking-[0.15em] text-[#8A929B] border border-hairline px-2.5 py-1">
          {t}
        </span>
      ))}
    </div>
  );
}

export function ExtLink({ href, children, onClick }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] tracking-[0.2em] text-[#0057FF] hover:text-[#3b7bff] transition-colors border-b border-[#0057FF]/30 pb-0.5"
    >
      {children} <ArrowUpRight size={13} />
    </a>
  );
}