export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "Leadership" | "Certification" | "Technical" | "Security";
  credentialId?: string;
  verifyNote?: string;
  description: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "osci-appreciation",
    title: "OSCI'25 State Lead — Certificate of Appreciation",
    issuer: "Open Source Connect India (NexFellow & julep)",
    date: "August 2025",
    category: "Leadership",
    description:
      "Recognized for leadership, contributor coordination, and driving open-source participation across Maharashtra.",
  },
  {
    id: "unity-vr-dev",
    title: "Unity Certified User: VR Developer",
    issuer: "Unity Technologies (Certiport)",
    date: "September 7, 2026",
    category: "Certification",
    credentialId: "n2nu-uTmM",
    verifyNote: "verify.certiport.com",
    description:
      "Verified proficiency in Unity VR scene architecture, OpenXR interaction, and spatial application development.",
  },
  {
    id: "ms-applied-skills",
    title: "Microsoft Applied Skills (3× Credentials)",
    issuer: "Microsoft",
    date: "January 2025",
    category: "Technical",
    credentialId: "7F3B5E1337507FA6 · 4D42857C95A587DE · A2CD5F56FDE5FD47",
    description:
      "Earned verified credentials in Power Automate workflows, Microsoft Purview compliance/eDiscovery, and Power Apps canvas apps.",
  },
  {
    id: "pearson-comm",
    title: "Professional Communication (Critical Career Skills)",
    issuer: "Pearson / Certiport",
    date: "May 27, 2025",
    category: "Certification",
    credentialId: "b6yv-sFWE",
    verifyNote: "verify.certiport.com",
    description:
      "Certified in structured technical and workplace communication.",
  },
  {
    id: "isea-cyber",
    title: "Cyber Aware Yuva Program — Certificate of Appreciation",
    issuer: "MeitY & C-DAC (ISEA)",
    date: "April 9, 2026",
    category: "Security",
    credentialId: "ISEA/AWA/CYBYUVA/CY0539",
    description:
      "Completed 10-hour Ministry of Electronics & IT cybersecurity awareness curriculum covering digital safety and threat prevention.",
  },
  {
    id: "ms-ai-tasks",
    title: "Use AI for Everyday Tasks",
    issuer: "Microsoft Learn",
    date: "January 10, 2026",
    category: "Technical",
    description:
      "Completed practical applied AI productivity modules on Microsoft Learn.",
  },
];
