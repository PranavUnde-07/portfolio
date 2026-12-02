export type ProjectCategory =
  | "WebXR & Immersive"
  | "Virtual Reality"
  | "Full-Stack & Mobile"
  | "AI / ML Analytics"
  | "Full-Stack Utility";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  featured: boolean;
  layoutSpan: "wide" | "standard";
  description: string;
  longDescription: string;
  highlights: string[];
  tags: string[];
  image?: string;
  imageAlt?: string;
  secondaryImage?: string;
  previewType: "image" | "electrolab-schematic" | "safesphere-mobile";
  githubUrl: string | null;
  liveUrl: string | null;
  statusLabel: string;
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "probquest",
    title: "ProbQuest",
    subtitle: "WebXR Probability Escape-Room Experience",
    category: "WebXR & Immersive",
    featured: true,
    layoutSpan: "wide",
    description:
      "An interactive WebXR educational game that helps Grade 10 students learn probability by physically tossing coins, rolling dice, drawing cards, and unlocking puzzle chambers.",
    longDescription:
      "ProbQuest transforms textbook probability problems into a multi-room 3D escape-room adventure built for desktop browsers and VR headsets. Guided by a Learn → Experiment → Practice → Solve → Reward loop, players interact with coins, dice, coloured balls, and a 52-card deck inside themed zones (Entrance Foyer, Study & Library, Coin Castle, Dice Dungeon, Mystery Box, Card Room, and Final Vault) to master sample spaces and compound events.",
    highlights: [
      "Multi-chamber 3D WebXR world with React Three Fiber, Three.js, Rapier physics, and @react-three/xr",
      "Hands-on random experiments (coin flip, die roll, ball draw, card draw) tied directly to math challenges",
      "Dual desktop (WASD + pointer) and VR controller/hand interaction support with spatial audio cues",
      "Modular Blender GLB/GLTF room architecture and Zustand progression state",
    ],
    tags: [
      "WebXR",
      "Three.js",
      "React Three Fiber",
      "TypeScript",
      "Zustand",
      "Blender",
    ],
    image: "/images/projects/probquest-foyer.png",
    imageAlt:
      "ProbQuest Entrance Foyer showing The Probability Workshop learning lobby and interactive apparatus",
    secondaryImage: "/images/projects/probquest-study.png",
    previewType: "image",
    githubUrl: "https://github.com/PranavUnde-07/ProbQuest",
    liveUrl: null, // Configurable: add deployed WebXR URL when hosted
    statusLabel: "College XR Project",
  },
  {
    id: "electrolab-vr",
    title: "ElectroLab VR",
    subtitle: "Unity Virtual Electronics Laboratory",
    category: "Virtual Reality",
    featured: true,
    layoutSpan: "standard",
    description:
      "Immersive Unity 6.3 LTS virtual electronics lab for Meta Quest and PC VR featuring PN/Zener diode I-V curves, R-L-C series resonance benches, and MCQ assessments.",
    longDescription:
      "ElectroLab VR recreates a university electronics laboratory in OpenXR. Students navigate between dedicated apparatus benches, turn voltage and frequency knobs, inspect live digital voltmeter/ammeter and dual-channel oscilloscope readouts, and analyze dynamic characteristic curves plotted on wall-mounted telemetry boards.",
    highlights: [
      "PN & Zener Diode workstation supporting forward bias, reverse leakage, and 5.6V Zener breakdown",
      "R-L-C Series Resonance station (100 Hz – 10 kHz) plotting live I_rms vs. frequency and phase angle",
      "14-question wall-mounted VR MCQ assessment panels with instant feedback and explanations",
      "Built with Unity 6.3 LTS, Universal Render Pipeline (URP), OpenXR, and XR Interaction Toolkit",
    ],
    tags: ["Unity 6.3 LTS", "C#", "OpenXR", "XRI Toolkit", "URP"],
    previewType: "electrolab-schematic",
    githubUrl: "https://github.com/PranavUnde-07/ElectroLab-VR",
    liveUrl: null, // Configurable: add release/APK or demo video URL when available
    statusLabel: "VR Lab · Meta Quest",
  },
  {
    id: "safesphere",
    title: "SafeSphere (Safera)",
    subtitle: "Full-Stack Personal Safety Ecosystem",
    category: "Full-Stack & Mobile",
    featured: true,
    layoutSpan: "standard",
    description:
      "Personal safety monorepo integrating an Expo React Native client, an Express + PostgreSQL + Prisma API, and a Next.js live trip-tracking web portal.",
    longDescription:
      "SafeSphere is structured as a Turborepo + pnpm monorepo engineered for real-time trip sharing and rapid emergency mobilization. Mobile GPS logs stream to a layered Express.js backend (Route → Controller → Service → Repository → Prisma → PostgreSQL), generating temporary shareable tracking links viewable in a Leaflet-powered web portal alongside automated SOS alerts, fake-call timers, and crowdsourced safety reports.",
    highlights: [
      "Repository-pattern Express + TypeScript REST backend with Prisma ORM, PostgreSQL, Zod, and JWT",
      "React Native (Expo Router + Zustand) mobile client for SOS dispatch, siren, fake call, and trip guards",
      "Next.js auth-less web tracking portal rendering live trip polylines via Leaflet & OpenStreetMap",
      "Shared workspace packages for strict API payloads, validation schemas, and design tokens",
    ],
    tags: [
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Next.js",
      "React Native",
    ],
    image: "/images/projects/safesphere-home.png",
    imageAlt:
      "SafeSphere mobile home dashboard showing Area Status, SOS Hold button, and Quick Actions",
    previewType: "safesphere-mobile",
    githubUrl: null, // Configurable: add GitHub repo URL when published
    liveUrl: null,
    statusLabel: "Hackathon Monorepo",
  },
  {
    id: "gridshare",
    title: "GridShare — Smart Grid Dashboard",
    subtitle: "ML-Driven Decentralized Clean Energy Network",
    category: "AI / ML Analytics",
    featured: true,
    layoutSpan: "wide",
    description:
      "Simulation-driven peer-to-peer solar microgrid platform and Streamlit analytics dashboard using scikit-learn demand forecasting to optimize battery dispatch and reduce peak grid costs.",
    longDescription:
      "GridShare models a community microgrid where houses generate solar energy, follow realistic hourly consumption profiles, and trade surplus power through a P2P energy market. An explainable scikit-learn ML engine predicts short-horizon demand and clusters household usage patterns to guide battery charging, discharging, and blackout resilience.",
    highlights: [
      "Demand Predictor (DecisionTreeRegressor) forecasting household load over rolling time horizons",
      "Behavioral Clustering (KMeans) grouping consumer load profiles to detect peak grid stress",
      "Interactive Streamlit + Plotly dashboard with KPI cards, 24-hour energy flow charts, CO₂ savings, and Blackout Mode",
      "Time-series cross-validation suite verifying prediction accuracy and residual distributions",
    ],
    tags: [
      "Python",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "Streamlit",
      "Plotly",
    ],
    image: "/images/projects/gridshare-ml.png",
    imageAlt:
      "GridShare Smart Grid ML model validation chart comparing actual vs predicted demand in kW",
    previewType: "image",
    githubUrl: null, // Configurable: add GitHub repo URL when published
    liveUrl: null,
    statusLabel: "ML Simulation Suite",
  },
];

export const ARCHIVE_PROJECTS: ProjectItem[] = [
  {
    id: "memory-map",
    title: "Memory Map",
    subtitle: "Interactive Global Life Archive",
    category: "Full-Stack & Mobile",
    featured: false,
    layoutSpan: "standard",
    description:
      "Location-driven visual memory archive combining interactive Leaflet world map layers, D3.js companion relationship graphs, Nominatim geocoding, and Firebase Auth + Firestore persistence.",
    longDescription:
      "Memory Map connects personal journeys, companions, and stories across an interactive global canvas. Features Dark/Light/Satellite Leaflet views, OpenStreetMap Nominatim search and reverse geocoding, chronological timelines, and a D3 node-link graph mapping people and places.",
    highlights: [
      "Leaflet map layers with travel polylines and Nominatim global geocoding",
      "D3.js companion-location relationship graph & Recharts mood analytics",
      "Real-time Firebase Firestore sync, Auth, and offline JSON cache backup",
    ],
    tags: ["React", "TypeScript", "Tailwind CSS", "Leaflet", "D3.js", "Firebase"],
    previewType: "image",
    githubUrl: null, // Configurable: add GitHub repo URL when published
    liveUrl: null,
    statusLabel: "Hackathon Project",
  },
  {
    id: "toolbox",
    title: "ToolBox",
    subtitle: "Privacy-First Local File Toolkit",
    category: "Full-Stack Utility",
    featured: false,
    layoutSpan: "standard",
    description:
      "Local-first image, PDF, and QR processing web app built with React 19 and Express so sensitive files never leave the user's machine.",
    longDescription:
      "ToolBox processes images (PNG/JPG/WebP/AVIF conversion, compression, resize, crop) and PDFs (merge, split, Ghostscript/pdf-lib compression, PDF-to-image rasterization) locally through an Express API with magic-byte checks, Zod validation, and automatic temporary file cleanup.",
    highlights: [
      "Full-stack React 19 + Zustand frontend paired with Express + Sharp + pdf-lib backend",
      "Magic-byte file verification, rate limiting, and zero-retention temp file sweeper",
      "Live client-side QR generator with custom colors and PNG export",
    ],
    tags: ["React 19", "TypeScript", "Express.js", "Sharp", "pdf-lib", "Zod"],
    previewType: "image",
    githubUrl: "https://github.com/PranavUnde-07/Tool-Box",
    liveUrl: null,
    statusLabel: "Open Source",
  },
  {
    id: "travel-atlas",
    title: "Travel Atlas",
    subtitle: "3D Globe & Province Travel Journal",
    category: "Full-Stack & Mobile",
    featured: false,
    layoutSpan: "standard",
    description:
      "Editorial travel-journal web app built with Next.js 16, React 19, Tailwind CSS 4, and Prisma featuring an interactive 3D Orthographic Globe, EqualEarth flat map, and province drill-downs.",
    longDescription:
      "Travel Atlas lets travelers track visited and wishlist destinations across 193 countries and Indian states, log trip itineraries, write reflections, and pin geotagged photo memories with Prisma persistence.",
    highlights: [
      "Interactive switchable 3D Orthographic Globe and EqualEarth Flat Map",
      "Country & state-level drill-down maps with data-driven memory pins",
      "Prisma ORM backend with Cloudinary / Base64 persistent photo storage",
    ],
    tags: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Prisma"],
    previewType: "image",
    githubUrl: "https://github.com/PranavUnde-07/buildathon",
    liveUrl: null,
    statusLabel: "Buildathon Project",
  },
  {
    id: "dsa-leetcode",
    title: "DSA-LeetCode",
    subtitle: "Data Structures & Algorithms in Java",
    category: "Full-Stack Utility",
    featured: false,
    layoutSpan: "standard",
    description:
      "Curated repository of Data Structures and Algorithms solutions written in Java, focused on problem-solving rigor and algorithmic complexity.",
    longDescription:
      "Continuous Java practice archive covering arrays, strings, recursion, trees, graphs, and dynamic programming problems.",
    highlights: [
      "Structured Java solutions focused on time and space complexity trade-offs",
      "Consistent problem-solving practice alongside university coursework",
    ],
    tags: ["Java", "Algorithms", "Data Structures"],
    previewType: "image",
    githubUrl: "https://github.com/PranavUnde-07/DSA-LeetCode",
    liveUrl: null,
    statusLabel: "Active Practice",
  },
];
