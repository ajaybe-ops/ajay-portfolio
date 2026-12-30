<div align="center">

# AJAY KRISHNA MANOJKUMAR — Playable 3D Portfolio

**A cinematic, playable 3D world that doubles as a portfolio.**

Not a scrolling page — an explorable island. Seven monolith stations hold the story, the work, the research and the career record. Walk in, click a monolith, watch the camera glide, read the case file.

[**▶ Enter the live world**](https://wright-world-labs.base44.app)

![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=0a0b0d&style=flat-square)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=fff&style=flat-square)
![Three.js](https://img.shields.io/badge/Three.js-r171-000?logo=three.js&logoColor=fff&style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss&logoColor=fff&style=flat-square)
![Base44](https://img.shields.io/badge/Backend-Base44-0057FF?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)

<img src="https://media.base44.com/images/public/6ab3ac0908b182ae9a1d3fe1/9541a86d5_generated_image.png" alt="The living jungle world" width="100%" />

</div>

---

## What's inside

### 🌴 A living 3D world, not a template
A procedurally built jungle island rendered with **Three.js**: swaying palms and foliage, drifting rain, fireflies, volumetric light rays, a custom GLSL water shader with animated waves and underwater caustics, soft shadows, and an `UnrealBloomPass` glow pipeline — all in real time, with ACES filmic tone mapping.

### 🗿 Playable monolith stations
Seven monoliths ring the central core. Hover highlights a station, click it and the camera glides in with an eased zoom while the world falls out of focus behind a cinematic blur. After 15 seconds of stillness, a drone camera takes over and orbits the island on a closed spline — the world performs itself.

| Station | What it holds |
| --- | --- |
| **STORY** | The personal log — how it started, writing, platforms |
| **CAREER** | Internships and education on a timeline |
| **PROJECTS** | Featured case-study gallery + full project index |
| **RESEARCH LAB** | Experiments and a live skill-matrix radar chart |
| **ARCHIVE** | Recognition and certifications |
| **NETWORK** | Live GitHub activity, synced from the GitHub API |
| **CONTACT** | Email, GitHub, LinkedIn, resume |

### 🎞 Featured case-study gallery
The three flagship AI projects open in a full-screen, card-based gallery — index watermark, category badge, holographic title, tech tags and an "Open Case File" action. Selecting a project opens the full case file over the world.

### ⌘ World Index — fast navigation
Press `ESC` (or the INDEX button) for an instant, searchable overlay: search projects by name, skill or language, or tap any of the auto-generated **skill/language filter chips** (Python, TypeScript, FastAPI, React, Three.js…). Every chapter is one click away.

### 📡 Live GitHub feed
The Network station calls a Base44 backend function that pulls your most recently active repositories and latest commit activity through the GitHub connector — repo name, language, description, commit SHA, commit message and relative timestamp, live.

### 🧪 Research Lab radar
A `recharts` radar chart plots the skill matrix (previous cycle vs current cycle) inside a radar-terminal frame with a sweeping arm, pulsing data points and a live-feed indicator.

### ✨ Holographic interface
Titles, station codes and section labels wear a `.holo-text` treatment: blue neon glow, red/cyan chromatic aberration and a subtle glitch — a brief horizontal displacement with an intensified colour split every six seconds.

### 🔊 Positional ambient audio
Procedural Web Audio: a low-frequency drone plus positional sources — bird calls near the treeline, water near the shore, rustling leaves — mixed by distance from the camera. A synthesized ambient pad fades in and out with the sound toggle.

### 📈 Analytics that answer "what caught their attention?"
Unified tracking sends every event to **Google Analytics 4** and Base44 analytics:

| Event | Fires when |
| --- | --- |
| `world_entered` / `world_time_spent` | Entering / leaving the 3D world |
| `station_opened` / `station_time_spent` | A monolith is clicked / the panel closes |
| `project_opened` | A case file is opened (with project id + title) |
| `featured_view_all` | "View all projects" from the gallery |
| `index_search_select` | A project is picked from search results (query + tech filter + project id) |
| `index_chapter_navigate` | A chapter is opened from the World Index |
| `external_link_click` | GitHub / LinkedIn / resume / email clicks |

### 📱 Mobile, accessibility & fallbacks
A dedicated card-based mobile experience mirrors the desktop content. `prefers-reduced-motion` disables the camera drift and autopilot, every control is keyboard reachable, and `ESC` closes any panel.

---

## Tech stack

- **React 18** + **Vite** — SPA, lazy-loaded 3D scene
- **Three.js** — scene, shaders, post-processing, positional audio
- **Tailwind CSS** + shadcn/ui — design tokens and primitives
- **Framer Motion** — panel and overlay choreography
- **Recharts** — skill-matrix radar
- **Base44** — auth, backend function, GitHub connector, analytics, hosting

## Project structure

```
src/
├── pages/
│   └── Portfolio.jsx          # world orchestration: menu → world → panels
├── components/
│   ├── three/
│   │   ├── WorldScene.jsx     # renderer, camera, monoliths, zoom, autopilot
│   │   ├── sceneElements.js   # terrain, palms, rain, fireflies, light rays
│   │   ├── materials.js       # GLSL water + caustics shaders
│   │   └── positionalAudio.js # procedural 3D ambience
│   ├── MainMenu.jsx           # cinematic entry menu
│   ├── HUD.jsx                # system chrome
│   ├── IndexOverlay.jsx       # searchable world index + skill filter chips
│   ├── FeaturedGallery.jsx    # 3-project case-study gallery
│   ├── StationPanels.jsx      # the seven station content panels
│   ├── ContentPanel.jsx       # cinematic panel shell
│   └── MobileExperience.jsx   # card-based mobile portfolio
├── data/portfolio.js          # ← all content lives here
├── lib/analytics.js           # unified GA4 + Base44 event tracking
└── hooks/useAmbientAudio.js   # synthesized ambient drone
base44/
├── functions/getGithubActivity/entry.ts   # live GitHub repo + commit feed
└── connectors/github.jsonc
```

## Run locally

```bash
npm install
base44 login   # one-time per machine
base44 link    # one-time per clone
base44 dev     # local backend + frontend together
```

`base44 dev` runs the frontend for you (typically on `http://localhost:5173`). See the [Base44 local development guide](https://docs.base44.com/developers/backend/overview/local-dev/local-development-overview) for details.

## Customize the content

Everything you read in the world — story, projects, experiments, career, achievements, radar data, links — is in one file: **`src/data/portfolio.js`**. Edit it and the 3D world, panels, gallery and World Index all update.

## Enable Google Analytics

Open `index.html` and replace the placeholder measurement ID `G-XXXXXXXXXX` with your own GA4 property ID.

## Credits

Built by **Ajay Krishna Manojkumar** · [GitHub](https://github.com/ajaybe-ops) · [LinkedIn](https://linkedin.com/in/ajaykrishagi)

## License

[MIT](./LICENSE)
