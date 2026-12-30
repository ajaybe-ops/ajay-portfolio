// Central content source for Ajay Krishna Manojkumar's playable portfolio.
// Sourced from his resume — edit this file to update the experience.

export const identity = {
  name: "AJAY KRISHNA MANOJKUMAR",
  title: "AI ENGINEER",
  subtitle: "ML / COMPUTER VISION / GENAI",
  tagline: "I build reliable AI systems — from research to production.",
  location: "CALICUT, KERALA, INDIA",
  email: "ajay.krishna@op.iitg.ac.in",
  github: "https://github.com/ajaybe-ops",
  linkedin: "https://linkedin.com/in/ajaykrishagi",
  resume: "https://media.base44.com/files/public/6ab3ac0908b182ae9a1d3fe1/13d4d384f_realresume.pdf",
};

export const chapters = [
  { id: "origin", num: "01", title: "STORY", station: "STORY", desc: "Who I am." },
  { id: "journey", num: "02", title: "CAREER", station: "CAREER", desc: "Internships and education." },
  { id: "build", num: "03", title: "PROJECTS", station: "PROJECTS", desc: "Selected builds." },
  { id: "lab", num: "04", title: "LAB", station: "RESEARCH LAB", desc: "Research notes." },
  { id: "proof", num: "05", title: "ARCHIVE", station: "ARCHIVE", desc: "Recognition and certifications." },
  { id: "network", num: "06", title: "NETWORK", station: "NETWORK", desc: "GitHub / LinkedIn." },
  { id: "frontier", num: "07", title: "CONTACT", station: "CONTACT", desc: "Get in touch." },
];

export const stations = [
  { id: "origin", label: "STORY", system: "00" },
  { id: "projects", label: "PROJECTS", system: "03" },
  { id: "lab", label: "RESEARCH LAB", system: "04" },
  { id: "career", label: "CAREER", system: "02" },
  { id: "achievements", label: "ARCHIVE", system: "05" },
  { id: "network", label: "NETWORK", system: "06" },
  { id: "contact", label: "CONTACT", system: "07" },
];

export const story = {
  paragraphs: [
    "Calicut, Kerala — where this started. Between exam halls and quiet nights of tinkering, computers stopped being a subject and became a workshop.",
    "That curiosity led to a B.Sc. (Hons.) in Data Science and Artificial Intelligence at the Indian Institute of Technology Guwahati, and a year abroad at Coventry University chasing the same questions from a different angle.",
    "Since 2022, alongside the labs and internships, I've been writing — breaking down AI, machine learning, and the ideas reshaping both, for anyone willing to read.",
    "Every internship since — forecasting models at EvoAstra, applied ML at Unified Mentor, ongoing AI research at EvePaper — has been the same pursuit from a new angle: turn research into something that actually works, and explain it clearly enough that someone else can trust it.",
  ],
  writing: {
    summary: "Technical writing has run in parallel with the engineering the whole time — same curiosity, different format.",
    stats: ["1.5M+ cumulative views", "Top Writer — Quantum Mechanics, Quora", "Publishing since 2022"],
    platforms: [
      { name: "Quora", note: "Top Writer · Quantum Mechanics" },
      { name: "Medium", note: "Technical essays on AI & ML" },
    ],
    note: "Direct links to individual articles are coming soon.",
  },
};

export const projects = [
  {
    id: "p01",
    code: "SYSTEM / 001",
    title: "PRODUCTION RAG APPLICATION",
    category: "LLM / RETRIEVAL",
    description: "A production-ready Retrieval-Augmented Generation system combining hybrid retrieval with grounded, citation-backed answers.",
    approach: "Hybrid retrieval across BM25 and vector search, cross-encoder reranking for precision, citation grounding to prevent hallucination, and an automated CI evaluation pipeline to catch regressions.",
    tech: ["Python", "FastAPI", "LangChain", "FAISS", "PostgreSQL", "Docker"],
  },
  {
    id: "p02",
    code: "SYSTEM / 002",
    title: "LOCAL SLM APPLICATION",
    category: "LLM / ON-DEVICE AI",
    description: "An offline AI application built entirely on local Small Language Models — no cloud dependency.",
    approach: "Benchmarked Llama, Gemma, and Phi across latency, output quality, memory footprint, and cost to find the right model for constrained environments.",
    tech: ["Ollama", "Llama", "Gemma", "Phi", "Python"],
  },
  {
    id: "p03",
    code: "SYSTEM / 003",
    title: "AI MONITORING & OBSERVABILITY",
    category: "AI INFRASTRUCTURE",
    description: "An observability layer for AI systems running in production.",
    approach: "Instrumented distributed tracing, P50/P95 latency tracking, and cost-per-request metrics, backed by automated regression testing and dashboards.",
    tech: ["OpenTelemetry", "Prometheus", "Grafana", "Python"],
  },
  {
    id: "p04",
    code: "SYSTEM / 004",
    title: "LLM FINE-TUNING WITH LoRA & DPO",
    category: "LLM / ALIGNMENT",
    description: "Fine-tuned large language models for structured extraction and tool-calling tasks.",
    approach: "Used LoRA and QLoRA for parameter-efficient fine-tuning, then applied DPO to improve alignment — validated against benchmark evaluation.",
    tech: ["PyTorch", "Hugging Face", "PEFT", "LoRA", "QLoRA", "DPO"],
  },
  {
    id: "p05",
    code: "SYSTEM / 005",
    title: "REAL-TIME MULTIMODAL ASSISTANT",
    category: "VOICE / MULTIMODAL",
    description: "A streaming voice assistant built for low-latency speech and language model inference.",
    approach: "Implemented timeout handling, graceful degradation, and latency optimization to keep the assistant responsive under real-world network conditions.",
    tech: ["Python", "Whisper", "FastAPI", "WebSockets"],
  },
];

export const experiments = [
  {
    id: "e01",
    code: "RESEARCH LOG / 01",
    title: "AI LITERATURE SYNTHESIS",
    summary: "Ongoing research at EvePaper, tracking emerging developments in artificial intelligence.",
    finding: "Synthesizing technical literature into concise, actionable insights for multidisciplinary teams.",
  },
  {
    id: "e02",
    code: "RESEARCH LOG / 02",
    title: "LLM ALIGNMENT",
    summary: "Exploring fine-tuning techniques (LoRA, QLoRA, DPO) for structured extraction and tool-calling.",
    finding: "Parameter-efficient fine-tuning recovers most task performance at a fraction of the compute cost.",
  },
  {
    id: "e03",
    code: "RESEARCH LOG / 03",
    title: "AI OBSERVABILITY",
    summary: "Studying production monitoring patterns for LLM systems.",
    finding: "Tracing and regression testing catch quality regressions before users do.",
  },
];

export const career = [
  {
    id: "c01",
    year: "AUG 2024 — PRESENT",
    org: "EVEPAPER",
    role: "RESEARCH INTERN",
    summary: "Researching emerging developments in artificial intelligence, synthesizing technical literature into concise, actionable summaries.",
    work: ["AI literature synthesis", "Cross-team trend communication"],
  },
  {
    id: "c02",
    year: "AUG 2024 — JAN 2025",
    org: "FORUPPO FELLOWSHIP",
    role: "PROJECT MANAGEMENT FELLOW",
    summary: "Structured training in startup building, product management, and project execution.",
    work: ["Cross-functional technology initiatives", "Planning and delivery"],
  },
  {
    id: "c03",
    year: "AUG 2024 — OCT 2024",
    org: "UNIFIED MENTOR",
    role: "MACHINE LEARNING INTERN",
    summary: "Researched and implemented machine learning algorithms to address applied, real-world business problems.",
    work: ["Model training and evaluation", "Mentor-guided experimentation"],
  },
  {
    id: "c04",
    year: "JUL 2024 — AUG 2024",
    org: "EVOASTRA VENTURES PVT. LTD.",
    role: "DATA SCIENCE INTERN",
    summary: "Built predictive sales forecasting models to support data-driven inventory planning.",
    work: ["Exploratory data analysis", "Feature engineering & preprocessing"],
  },
  {
    id: "c05",
    year: "GRADUATE",
    org: "INDIAN INSTITUTE OF TECHNOLOGY GUWAHATI",
    role: "B.SC. (HONS.) DATA SCIENCE & AI · CGPA 7.2",
    summary: "Core degree with a one-year exchange program at Coventry University in Computer Science with Artificial Intelligence.",
    work: ["Coventry University exchange year", "Diploma in Computer Applications — IHRD Calicut"],
  },
];

export const achievements = [
  { id: "a01", code: "01", kind: "RECOGNITION", title: "Top Writer — Quora", detail: "Recognized in the Quantum Mechanics category for consistent, high-quality technical writing." },
  { id: "a02", code: "02", kind: "MILESTONE", title: "1.5M+ cumulative views", detail: "Technical articles on AI, ML and emerging tech across Quora & Medium since 2022." },
  { id: "a03", code: "03", kind: "CERTIFICATION", title: "AI/ML Certifications", detail: "Google Data Analytics Professional Certificate · IIT Bombay AI/ML with Python · ISRO AI/ML, Remote Sensing & GIS · Goethe German B2." },
  { id: "a04", code: "04", kind: "LEADERSHIP", title: "Computer Club Leader", detail: "Organized programming activities and mentored students in software development fundamentals." },
];

export const skills = [
  { domain: "COMPUTER VISION", via: "OpenCV, real-time perception, multimodal assistants" },
  { domain: "LLM ENGINEERING", via: "RAG, fine-tuning (LoRA/QLoRA/DPO), local SLMs" },
  { domain: "AI INFRASTRUCTURE", via: "Observability, monitoring, evaluation pipelines" },
  { domain: "APPLIED ML", via: "Forecasting, feature engineering, model evaluation" },
];

// Skill proficiency levels (0–100) for the Research Lab radar chart.
export const radarSkills = [
  { axis: "AI ENGINEERING", level: 92, prevLevel: 78 },
  { axis: "LLM SYSTEMS", level: 88, prevLevel: 72 },
  { axis: "COMPUTER VISION", level: 82, prevLevel: 68 },
  { axis: "AI INFRASTRUCTURE", level: 80, prevLevel: 65 },
  { axis: "APPLIED ML", level: 85, prevLevel: 73 },
  { axis: "TECHNICAL WRITING", level: 88, prevLevel: 80 },
];