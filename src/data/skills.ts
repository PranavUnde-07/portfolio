export interface SkillCategory {
  id: string;
  title: string;
  index: string;
  summary: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    index: "01",
    summary: "Component-driven interfaces, type-safe state, and WebXR canvases.",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Three.js / WebXR",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    index: "02",
    summary: "Structured REST services, schema modeling, and cloud persistence.",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "PostgreSQL",
      "MongoDB",
      "Prisma",
      "Firebase Firestore",
    ],
  },
  {
    id: "ai-data",
    title: "AI / Data",
    index: "03",
    summary: "Predictive ML modeling, tabular analysis, and LLM workflows.",
    items: [
      "Python",
      "NumPy",
      "Pandas",
      "scikit-learn",
      "Generative AI",
      "LLM Integration",
    ],
  },
  {
    id: "tools",
    title: "Tools & XR",
    index: "04",
    summary: "Version control, API verification, and real-time 3D/VR engines.",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Unity",
      "Blender",
      "Postman",
    ],
  },
];
