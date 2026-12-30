import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { Image } from "@/components/ui/image";
import { identity } from "@/data/portfolio";
import { TextParticle } from "@/components/ui/text-particle";

const items = [
  { id: "projects", label: "PROJECTS" },
  { id: "lab", label: "RESEARCH LAB" },
  { id: "career", label: "CAREER" },
  { id: "achievements", label: "ARCHIVE" },
  { id: "network", label: "NETWORK" },
  { id: "contact", label: "CONTACT" },
];

// A Far Cry 3 style main menu: full-bleed atmospheric backdrop, a vertical
// list on the left with STORY emphasized above the rest, and a bold wordmark
// pinned to the bottom-left corner.
export default function MainMenu({ backgroundUrl, onSelect, onExplore, soundOn, onToggleSound }) {
  const nameParts = identity.name.split(" ");
  const lastName = nameParts.pop();
  const firstNames = nameParts.join(" ");

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-void overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
    >
      <div className="absolute inset-0">
        <Image src={backgroundUrl} alt="" className="absolute inset-0 w-full h-full" fittingType="fill" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,11,13,0.97) 0%, rgba(10,11,13,0.88) 30%, rgba(10,11,13,0.4) 60%, rgba(10,11,13,0.15) 100%)",
          }}
        />
        <div className="absolute inset-0 grain opacity-20" />
        <div className="absolute inset-0 scanlines opacity-10" />
      </div>

      {/* top bar */}
      <div className="relative z-10 flex items-center justify-between px-8 py-6">
        <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B]">AKM / SYSTEM_OS</span>
        <div className="flex items-center gap-5">
          <button onClick={onToggleSound} aria-label="Toggle sound" className="text-[#8A929B] hover:text-[#E2E4E9] transition-colors">
            {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>
          <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B]">SIGNAL: STABLE</span>
        </div>
      </div>

      {/* menu */}
      <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-16 -mt-16">
        <motion.button
          onClick={() => onSelect("origin")}
          className="text-left mb-9 group w-fit"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-4xl md:text-6xl font-light tracking-[0.12em] text-[#E2E4E9] group-hover:text-white transition-colors">
            STORY
          </span>
          <span className="block mt-3 w-16 h-[2px] bg-[#0057FF] group-hover:w-24 transition-all" />
        </motion.button>

        <div className="flex flex-col gap-4 mb-14">
          {items.map((item, i) => (
            <motion.button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className="text-left group w-fit"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.08 * (i + 1) }}
            >
              <span className="font-mono-tech text-lg md:text-xl tracking-[0.15em] text-[#8A929B] group-hover:text-[#0057FF] transition-colors">
                {item.label}
              </span>
            </motion.button>
          ))}
        </div>

        <motion.button
          onClick={onExplore}
          className="font-mono-tech text-xs tracking-[0.2em] text-[#8A929B] hover:text-[#E2E4E9] transition-colors w-fit border-t border-hairline pt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          [ EXPLORE THE WORLD ]
        </motion.button>
      </div>

      {/* bottom-left wordmark */}
      <div className="absolute bottom-8 left-8 z-10">
        <div className="w-72 h-14 md:w-[28rem] md:h-20 mb-1">
          <TextParticle
            text={firstNames}
            fontSize={44}
            particleDensity={4}
            particleSize={2}
            particleColor="#E2E4E9"
          />
        </div>
        <p className="font-mono-tech text-[10px] md:text-xs tracking-[0.35em] text-[#0057FF] mt-1">{lastName}</p>
        <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B] mt-2">{identity.title}</p>
      </div>

      {/* bottom-right hints */}
      <div className="absolute bottom-8 right-8 z-10 font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B]">
        ↵ SELECT
      </div>
    </motion.div>
  );
}