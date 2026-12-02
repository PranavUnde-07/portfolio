import { BookOpen, Compass, Cpu, Layers } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SITE_CONFIG } from "@/data/site";

const PRINCIPLES = [
  {
    icon: Layers,
    title: "Structured Architecture",
    detail:
      "Clear separation of routes, services, data models, and UI primitives across full-stack projects.",
  },
  {
    icon: Cpu,
    title: "Practical AI Integration",
    detail:
      "Applying explainable ML models and LLM workflows where they solve real user or analytical problems.",
  },
  {
    icon: Compass,
    title: "Immersive Interaction",
    detail:
      "Turning complex math and engineering labs into hands-on WebXR and Unity OpenXR environments.",
  },
  {
    icon: BookOpen,
    title: "Learn by Shipping",
    detail:
      "Iterating from first principles through prototypes, documentation, validation scripts, and live builds.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-b-2 border-border bg-secondary-background"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Engineering Mindset & Background"
          description="Practical software development rooted in Computer Science fundamentals, AI experimentation, and spatial computing."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Narrative Bio */}
          <div className="space-y-5 lg:col-span-7">
            <p
              id="about-heading"
              className="text-xl font-bold leading-snug text-foreground sm:text-2xl"
            >
              {SITE_CONFIG.about.lead}
            </p>
            {SITE_CONFIG.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}

            {/* Quick Facts Row */}
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              {SITE_CONFIG.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-base border-2 border-border bg-background px-4 py-3 shadow-sm-brutal"
                >
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-bold text-foreground">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Engineering Principles Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {PRINCIPLES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.title}
                  size="sm"
                  interactive
                  className="bg-background justify-between"
                >
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex size-9 items-center justify-center rounded-base border-2 border-border bg-main text-main-foreground">
                        <Icon className="size-4" />
                      </span>
                      <Badge variant="neutral" className="font-mono text-[11px]">
                        0{idx + 1}
                      </Badge>
                    </div>
                    <h3 className="text-base font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {item.detail}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
