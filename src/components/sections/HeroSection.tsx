"use client";

import {
  ArrowDownRight,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Sparkles,
  Terminal,
} from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SITE_CONFIG } from "@/data/site";

export function HeroSection() {
  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById("projects");
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="scroll-mt-20 border-b-2 border-border bg-background"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Asymmetric Editorial Column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge
                variant="accent"
                className="gap-1.5 py-1 px-3 text-xs whitespace-normal text-left leading-snug"
              >
                <Sparkles className="size-3.5 shrink-0" />
                <span>Currently focused on: {SITE_CONFIG.currentFocus}</span>
              </Badge>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground sm:text-sm">
                {SITE_CONFIG.name} · {SITE_CONFIG.degree}
              </p>

              <h1
                id="hero-heading"
                className="text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
              >
                {SITE_CONFIG.headline}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-foreground sm:text-lg">
                {SITE_CONFIG.intro}
              </p>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {SITE_CONFIG.subIntro}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <ButtonLink
                href="#projects"
                onClick={handleExploreClick}
                variant="default"
                size="lg"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="size-4" />
              </ButtonLink>

              <ButtonLink
                href={SITE_CONFIG.resumePath}
                download="Pranav_Unde_Resume.pdf"
                variant="neutral"
                size="lg"
              >
                <Download className="size-4" />
                <span>Download Resume</span>
              </ButtonLink>
            </div>

            {/* Socials + Quick Resume View */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={SITE_CONFIG.socials.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-base border-2 border-border bg-secondary-background px-3 py-1.5 text-xs font-bold text-foreground shadow-sm-brutal transition-all hover:bg-main"
              >
                <Github className="size-3.5" />
                <span>GitHub</span>
                <ExternalLink className="size-3 opacity-60" />
              </a>

              <a
                href={SITE_CONFIG.socials.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-base border-2 border-border bg-secondary-background px-3 py-1.5 text-xs font-bold text-foreground shadow-sm-brutal transition-all hover:bg-main"
              >
                <Linkedin className="size-3.5" />
                <span>LinkedIn</span>
                <ExternalLink className="size-3 opacity-60" />
              </a>

              <Link
                href={SITE_CONFIG.resumePagePath}
                className="inline-flex items-center gap-1.5 px-2 py-1.5 font-mono text-xs font-bold text-muted-foreground underline decoration-2 underline-offset-4 transition-colors hover:text-foreground"
              >
                Preview CV Page
              </Link>
            </div>
          </div>

          {/* Right Neo-Brutalist Profile / Engineering Snapshot Card */}
          <div className="lg:col-span-5">
            <Card className="overflow-hidden py-0 gap-0 shadow-lg-brutal">
              <CardHeader className="border-b-2 border-border bg-main px-5 py-3.5">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
                    <Terminal className="size-4" />
                    <span>Developer Profile</span>
                  </CardTitle>
                  <Badge variant="neutral" className="font-mono text-[11px]">
                    {SITE_CONFIG.cohort}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 p-5">
                <div className="space-y-1 border-b-2 border-border pb-4">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Academic Track
                  </p>
                  <p className="text-base font-bold text-foreground">
                    {SITE_CONFIG.degree}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {SITE_CONFIG.university}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 border-b-2 border-border pb-4">
                  <div className="rounded-base border-2 border-border bg-background p-3">
                    <p className="font-mono text-[11px] font-bold uppercase text-muted-foreground">
                      Featured Work
                    </p>
                    <p className="mt-1 text-xl font-bold text-foreground">
                      Web · AI · XR
                    </p>
                  </div>
                  <div className="rounded-base border-2 border-border bg-background p-3">
                    <p className="font-mono text-[11px] font-bold uppercase text-muted-foreground">
                      Community
                    </p>
                    <p className="mt-1 text-xl font-bold text-foreground">
                      OSCI&apos;25 Lead
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Core Engineering Areas
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "Full-Stack Web",
                      "REST APIs & SQL",
                      "LLM Applications",
                      "WebXR & Unity VR",
                    ].map((area) => (
                      <Badge key={area} variant="default" className="text-xs">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
