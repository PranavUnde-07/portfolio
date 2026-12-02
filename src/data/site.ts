export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export const SITE_CONFIG = {
  name: "Pranav Unde",
  fullName: "Pranav Anand Unde",
  initials: "PU",
  role: "Computer Science Engineering Student",
  degree: "B.Tech. CSE (AR/VR)",
  university: "Ajeenkya DY Patil University, Pune",
  cohort: "2024 – 2028",
  location: "Pune, Maharashtra, India",
  availability: {
    label: "Open to Internships & Collaborations",
    active: true,
  },
  currentFocus: "Backend Engineering · LLM Integration · WebXR",
  headline:
    "Building reliable software for the web, AI, and immersive spaces.",
  intro:
    "Computer Science Engineering student building things for the web, AI and immersive experiences.",
  subIntro:
    "Focused on full-stack development, backend engineering, LLM-powered applications, and interactive WebXR systems.",
  email: "pranavunde45@gmail.com",
  // Configurable resume asset path served from /public
  resumePath: "/Pranav_Unde_Resume.pdf",
  resumePagePath: "/resume",
  socials: {
    github: {
      label: "GitHub",
      href: "https://github.com/PranavUnde-07",
      handle: "@PranavUnde-07",
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/pranavunde",
      handle: "in/pranavunde",
    },
  } satisfies Record<string, SocialLink>,
  about: {
    lead: "I am a Computer Science & Engineering (AR/VR) undergraduate at Ajeenkya DY Patil University, Pune, driven by practical software engineering and hands-on experimentation.",
    paragraphs: [
      "My work sits at the intersection of structured backend engineering, AI-enabled systems, and interactive 3D/XR interfaces. Whether architecting a PostgreSQL and Prisma API for personal safety tracking, training demand-forecasting models for a simulated microgrid, or designing browser-based WebXR learning worlds, I learn fastest by shipping complete, working systems.",
      "I care deeply about clean system boundaries, predictable user experiences, and solving concrete problems—from privacy-first local file utilities to educational tools that make abstract math and physics tangible.",
    ],
    highlights: [
      { label: "Degree", value: "B.Tech. CSE (AR/VR)" },
      { label: "Location", value: "Pune, India" },
      { label: "Primary Stack", value: "TypeScript · Next.js · Node.js · Python" },
      { label: "Core Focus", value: "Full-Stack · AI/LLMs · WebXR & Unity" },
    ],
  },
} as const;
