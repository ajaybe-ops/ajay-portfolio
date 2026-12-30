import { Github, Linkedin, Mail, Menu, X, Volume2, VolumeX } from "lucide-react";
import { identity } from "@/data/portfolio";

export default function HUD({ onOpenIndex, onHome, soundOn, onToggleSound, onExitImmersive }) {
  return (
    <>
      {/* Top left — system id / home */}
      <button
        onClick={onHome}
        className="fixed top-5 left-5 z-40 font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B] hover:text-[#E2E4E9] transition-colors holo-text"
      >
        AKM / SYSTEM_OS
      </button>

      {/* Top right — menu + sound */}
      <div className="fixed top-5 right-5 z-40 flex items-center gap-4">
        <button
          onClick={onToggleSound}
          aria-label="Toggle sound"
          className="text-[#8A929B] hover:text-[#E2E4E9] transition-colors"
        >
          {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
        </button>
        <button
          onClick={onOpenIndex}
          className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B] hover:text-[#E2E4E9] transition-colors"
        >
          <Menu size={14} /> INDEX
        </button>
      </div>

      {/* Bottom right — social coordinates */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-4 font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B]">
        <a href={identity.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-[#E2E4E9] transition-colors">
          <Github size={13} /> GH
        </a>
        <a href={identity.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-[#E2E4E9] transition-colors">
          <Linkedin size={13} /> IN
        </a>
        <a href={`mailto:${identity.email}`} className="flex items-center gap-1.5 hover:text-[#E2E4E9] transition-colors">
          <Mail size={13} /> EM
        </a>
      </div>

      {/* Bottom left — exit immersive */}
      <button
        onClick={onExitImmersive}
        className="fixed bottom-5 left-5 z-40 font-mono-tech text-[10px] tracking-[0.2em] text-[#8A929B] hover:text-[#E2E4E9] transition-colors flex items-center gap-1.5"
      >
        <X size={12} /> EXIT WORLD
      </button>
    </>
  );
}