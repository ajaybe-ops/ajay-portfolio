import { useState, useEffect, useCallback, useRef, Suspense, lazy } from "react";
import { AnimatePresence, motion } from "framer-motion";
import MainMenu from "@/components/MainMenu";
import HUD from "@/components/HUD";
import IndexOverlay from "@/components/IndexOverlay";
import MobileExperience from "@/components/MobileExperience";
import useAmbientAudio from "@/hooks/useAmbientAudio";
import {
  OriginPanel,
  ProjectsPanel,
  ProjectDetail,
  LabPanel,
  CareerPanel,
  AchievementsPanel,
  NetworkPanel,
  ContactPanel,
} from "@/components/StationPanels";
import { projects } from "@/data/portfolio";
import { trackEvent } from "@/lib/analytics";
import FeaturedGallery from "@/components/FeaturedGallery";

const WorldScene = lazy(() => import("@/components/three/WorldScene"));

const MENU_BACKGROUND_URL = "https://media.base44.com/images/public/6ab3ac0908b182ae9a1d3fe1/9541a86d5_generated_image.png";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, []);
  return reduced;
}

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return mobile;
}

export default function Portfolio() {
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();

  const [phase, setPhase] = useState("menu"); // menu | world
  const [indexOpen, setIndexOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [activeStation, setActiveStation] = useState(null);
  const [activeProject, setActiveProject] = useState(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [zooming, setZooming] = useState(false);

  const handleSelectProject = useCallback(
    (project) => {
      trackEvent({ eventName: "project_opened", properties: { project_id: project.id, project_title: project.title } });
      setActiveProject(project);
    },
    []
  );
  const worldEnterTime = useRef(null);
  const stationOpenTime = useRef(null);

  useAmbientAudio(phase === "world" && soundOn);

  const openStation = useCallback((id) => {
    if (stationOpenTime.current && activeStation) {
      const dur = Math.round((Date.now() - stationOpenTime.current) / 1000);
      trackEvent({ eventName: "station_time_spent", properties: { station: activeStation, duration_seconds: dur } });
    }
    stationOpenTime.current = Date.now();
    trackEvent({ eventName: "station_opened", properties: { station: id } });
    setZooming(false);
    setActiveProject(null);
    setActiveStation(id);
  }, [activeStation]);

  const closeStation = useCallback(() => {
    if (stationOpenTime.current && activeStation) {
      const dur = Math.round((Date.now() - stationOpenTime.current) / 1000);
      trackEvent({ eventName: "station_time_spent", properties: { station: activeStation, duration_seconds: dur } });
    }
    stationOpenTime.current = null;
    setShowAllProjects(false);
    setActiveStation(null);
    setActiveProject(null);
  }, [activeStation]);

  useEffect(() => {
    if (phase === "world") {
      worldEnterTime.current = Date.now();
      trackEvent({ eventName: "world_entered" });
    } else if (phase === "menu" && worldEnterTime.current) {
      const dur = Math.round((Date.now() - worldEnterTime.current) / 1000);
      trackEvent({ eventName: "world_time_spent", properties: { duration_seconds: dur } });
      worldEnterTime.current = null;
    }
  }, [phase]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape" && !activeStation) {
        setIndexOpen((v) => !v);
      }
      if (e.key === "Escape" && activeStation) {
        closeStation();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeStation, closeStation]);

  const selectProjectFromIndex = useCallback(
    (project) => {
      setIndexOpen(false);
      setPhase("world");
      setTimeout(() => {
        openStation("projects");
        setActiveProject(project);
      }, 350);
    },
    [openStation]
  );

  const navigateFromIndex = useCallback(
    (chapterId) => {
      setIndexOpen(false);
      setPhase("world");
      const map = {
        origin: "origin",
        journey: "career",
        build: "projects",
        lab: "lab",
        proof: "achievements",
        network: "network",
        frontier: "contact",
      };
      setTimeout(() => openStation(map[chapterId] || "origin"), 350);
    },
    [openStation]
  );

  const selectFromMenu = useCallback(
    (stationId) => {
      setPhase("world");
      setTimeout(() => openStation(stationId), 550);
    },
    [openStation]
  );

  if (isMobile) {
    return <MobileExperience />;
  }

  return (
    <div className="relative w-full h-screen overflow-hidden bg-void">
      <AnimatePresence>
        {phase === "menu" && (
          <MainMenu
            backgroundUrl={MENU_BACKGROUND_URL}
            onSelect={selectFromMenu}
            onExplore={() => setPhase("world")}
            soundOn={soundOn}
            onToggleSound={() => setSoundOn((v) => !v)}
          />
        )}
      </AnimatePresence>

      {phase === "world" && (
        <>
          <Suspense fallback={<WorldFallback />}>
            <WorldScene
              onStationClick={openStation}
              onZoomStart={() => setZooming(true)}
              activeStation={activeStation}
              reducedMotion={reduced}
              interactive={!activeStation}
              soundOn={soundOn}
            />
          </Suspense>

          <div className="pointer-events-none absolute inset-0 grain opacity-20" />
          <div className="pointer-events-none absolute inset-0 scanlines opacity-10" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(circle at 50% 60%, transparent 40%, rgba(10,11,13,0.6) 100%)" }}
          />

          {/* Cinematic blur transition during monolith zoom */}
          <AnimatePresence>
            {zooming && (
              <motion.div
                className="fixed inset-0 z-30 pointer-events-none backdrop-blur-2xl bg-[#0A0B0D]/50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {!activeStation && !indexOpen && (
              <motion.div
                className="absolute left-1/2 bottom-16 -translate-x-1/2 text-center pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <p className="font-mono-tech text-[10px] tracking-[0.3em] text-[#8A929B] animate-flicker">
                  CLICK A MONOLITH TO INTERACT · PRESS [INDEX] FOR FAST NAVIGATION
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <HUD
            onOpenIndex={() => setIndexOpen(true)}
            onHome={() => { closeStation(); setIndexOpen(false); }}
            soundOn={soundOn}
            onToggleSound={() => setSoundOn((v) => !v)}
            onExitImmersive={() => { closeStation(); setPhase("menu"); }}
          />

          <IndexOverlay
            open={indexOpen}
            onClose={() => setIndexOpen(false)}
            onNavigate={navigateFromIndex}
            onSelectProject={selectProjectFromIndex}
          />

          <OriginPanel open={activeStation === "origin"} onClose={closeStation} />
          <FeaturedGallery
            open={activeStation === "projects" && !showAllProjects}
            onClose={closeStation}
            onSelectProject={handleSelectProject}
            onViewAll={() => { trackEvent({ eventName: "featured_view_all" }); setShowAllProjects(true); }}
          />
          <ProjectsPanel
            open={activeStation === "projects" && showAllProjects}
            onClose={closeStation}
            onSelectProject={handleSelectProject}
          />
          <ProjectDetail project={activeProject ? projects.find((p) => p.id === activeProject.id) : null} onClose={() => setActiveProject(null)} />
          <LabPanel open={activeStation === "lab"} onClose={closeStation} />
          <CareerPanel open={activeStation === "career"} onClose={closeStation} />
          <AchievementsPanel open={activeStation === "achievements"} onClose={closeStation} />
          <NetworkPanel open={activeStation === "network"} onClose={closeStation} />
          <ContactPanel open={activeStation === "contact"} onClose={closeStation} />
        </>
      )}
    </div>
  );
}

function WorldFallback() {
  return (
    <div className="absolute inset-0 bg-void flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#0057FF]/30 border-t-[#0057FF] rounded-full animate-spin" />
    </div>
  );
}