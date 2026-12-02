import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PrintResumeButton } from "@/components/resume/PrintResumeButton";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { ACHIEVEMENTS } from "@/data/achievements";
import { EXPERIENCE_TIMELINE } from "@/data/experience";
import { FEATURED_PROJECTS } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";
import { SKILL_CATEGORIES } from "@/data/skills";

export const metadata: Metadata = {
  title: "Resume",
  description: `Curriculum Vitae of ${SITE_CONFIG.fullName} — ${SITE_CONFIG.degree}`,
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="no-print mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-base border-2 border-border bg-secondary-background px-3.5 py-2 text-sm font-bold text-foreground shadow-sm-brutal transition-all hover:bg-main"
        >
          <ArrowLeft className="size-4" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <PrintResumeButton />
          <ButtonLink
            href={SITE_CONFIG.resumePath}
            download="Pranav_Unde_Resume.pdf"
            variant="default"
            size="sm"
          >
            Download PDF
          </ButtonLink>
        </div>
      </div>

      <article className="mx-auto max-w-4xl rounded-base border-2 border-border bg-secondary-background p-6 shadow-lg-brutal sm:p-10 print:border-0 print:p-0 print:shadow-none">
        {/* Header */}
        <header className="border-b-2 border-border pb-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {SITE_CONFIG.fullName}
              </h1>
              <p className="mt-1 text-base font-bold text-muted-foreground">
                {SITE_CONFIG.degree} · {SITE_CONFIG.university}
              </p>
            </div>
            <div className="space-y-1 text-xs font-mono sm:text-right">
              <p>{SITE_CONFIG.location}</p>
              <p>{SITE_CONFIG.email}</p>
              <p>github.com/PranavUnde-07 · linkedin.com/in/pranavunde</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-foreground">
            {SITE_CONFIG.intro} {SITE_CONFIG.subIntro}
          </p>
        </header>

        {/* Skills */}
        <section className="border-b-2 border-border py-5">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Technical Skills
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {SKILL_CATEGORIES.map((category) => (
              <div key={category.id} className="text-sm">
                <span className="font-bold text-foreground">
                  {category.title}:{" "}
                </span>
                <span className="text-muted-foreground">
                  {category.items.join(", ")}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Projects */}
        <section className="border-b-2 border-border py-5">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Selected Projects
          </h2>
          <div className="mt-3 space-y-4">
            {FEATURED_PROJECTS.map((project) => (
              <div key={project.id} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold text-foreground">
                    {project.title}{" "}
                    <span className="font-normal text-muted-foreground">
                      — {project.subtitle}
                    </span>
                  </h3>
                  <Badge variant="neutral" className="font-mono text-[10px]">
                    {project.tags.slice(0, 4).join(" · ")}
                  </Badge>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section className="border-b-2 border-border py-5">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Experience & Education
          </h2>
          <div className="mt-3 space-y-3.5">
            {EXPERIENCE_TIMELINE.map((item) => (
              <div key={item.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-foreground">
                    {item.role} · {item.organization}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="pt-5">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Certifications & Honors
          </h2>
          <ul className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            {ACHIEVEMENTS.map((item) => (
              <li key={item.id} className="text-foreground">
                <span className="font-bold">{item.title}</span>{" "}
                <span className="text-muted-foreground">
                  ({item.issuer}, {item.date})
                </span>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
