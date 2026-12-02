import { Briefcase, GraduationCap, Terminal } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { EXPERIENCE_TIMELINE, type ExperienceEntry } from "@/data/experience";

const TYPE_ICON: Record<
  ExperienceEntry["type"],
  React.ComponentType<{ className?: string }>
> = {
  Leadership: Briefcase,
  Education: GraduationCap,
  Engineering: Terminal,
};

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 border-b-2 border-border bg-background"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          index="04"
          eyebrow="Experience & Contributions"
          title="Timeline, Leadership & Academic Track"
          description="Verified community leadership, university studies, and ongoing engineering contributions."
        />

        <ol
          id="experience-heading"
          className="relative space-y-6 border-l-2 border-border pl-6 sm:pl-8"
        >
          {EXPERIENCE_TIMELINE.map((entry, idx) => {
            const Icon = TYPE_ICON[entry.type];
            return (
              <li key={entry.id} className="relative">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[33px] top-6 flex size-4 items-center justify-center rounded-xs border-2 border-border sm:-left-[41px] ${
                    idx === 0 ? "bg-main" : "bg-secondary-background"
                  }`}
                />

                <Card interactive>
                  <CardHeader className="border-b-2 border-border pb-4">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-base border-2 border-border bg-main text-main-foreground shadow-sm-brutal">
                          <Icon className="size-5" />
                        </span>
                        <div>
                          <CardTitle className="text-lg sm:text-xl">
                            {entry.role}
                          </CardTitle>
                          <p className="mt-0.5 text-sm font-bold text-muted-foreground">
                            {entry.organization} · {entry.location}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                        <Badge variant="accent" className="font-mono text-xs">
                          {entry.period}
                        </Badge>
                        <Badge variant="neutral" className="text-xs">
                          {entry.badge}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-3 pt-1">
                    <p className="text-sm leading-relaxed text-foreground sm:text-base">
                      {entry.summary}
                    </p>
                    <ul className="space-y-1.5">
                      {entry.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-muted-foreground"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 bg-foreground"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
