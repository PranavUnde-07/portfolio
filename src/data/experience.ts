export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: "Leadership" | "Education" | "Engineering";
  summary: string;
  points: string[];
  badge: string;
}

export const EXPERIENCE_TIMELINE: ExperienceEntry[] = [
  {
    id: "osci-state-lead",
    role: "State Lead — Maharashtra",
    organization: "Open Source Connect India (OSCI'25)",
    period: "August 15 – 30, 2025",
    location: "Maharashtra, India",
    type: "Leadership",
    badge: "OSCI'25 · Certificate of Appreciation",
    summary:
      "Led state-level contributor coordination and open-source community initiatives across Maharashtra during Open Source Connect India 2025.",
    points: [
      "Coordinated student developers and first-time contributors across Maharashtra to onboard smoothly into open-source workflows.",
      "Facilitated collaboration between contributors and program mentors throughout the August 2025 sprint.",
      "Awarded an official Certificate of Appreciation by OSCI'25 Programme Management (NexFellow & julep) for leadership and community impact.",
    ],
  },
  {
    id: "btech-adypu",
    role: "B.Tech. in Computer Science & Engineering (AR/VR)",
    organization: "Ajeenkya DY Patil University — School of Engineering",
    period: "2024 – Present",
    location: "Pune, Maharashtra",
    type: "Education",
    badge: "Undergraduate · 2nd Year",
    summary:
      "Pursuing undergraduate studies in Computer Science & Engineering with specialization in Augmented and Virtual Reality while shipping full-stack and AI projects.",
    points: [
      "Completed foundational coursework in data structures, algorithms, software engineering, and immersive computing.",
      "Built ProbQuest (WebXR educational game) and ElectroLab VR (Unity OpenXR electronics lab) applying spatial interaction principles.",
      "Earned industry-recognized credentials including Unity Certified User: VR Developer and Pearson Professional Communication.",
    ],
  },
  {
    id: "hackathon-builder",
    role: "Full-Stack & AI Systems Builder",
    organization: "Hackathons & Independent Engineering Projects",
    period: "2024 – Present",
    location: "GitHub (@PranavUnde-07)",
    type: "Engineering",
    badge: "13+ Public Repositories",
    summary:
      "Designing and building end-to-end applications spanning TypeScript monorepos, REST APIs, ML simulations, and local-first developer utilities.",
    points: [
      "Architected SafeSphere's multi-app safety ecosystem with Express, PostgreSQL, Prisma, Next.js, and React Native (Expo).",
      "Built GridShare's peer-to-peer solar microgrid simulator with scikit-learn demand prediction and a Streamlit analytics dashboard.",
      "Shipped ToolBox (local-first Sharp/pdf-lib file processor) and Memory Map (Leaflet + D3.js + Firebase Firestore).",
    ],
  },
];
