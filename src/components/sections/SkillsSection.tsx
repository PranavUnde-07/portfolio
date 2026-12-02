import { Code2, Cpu, Database, Wrench } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SKILL_CATEGORIES } from "@/data/skills";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> =
  {
    frontend: Code2,
    backend: Database,
    "ai-data": Cpu,
    tools: Wrench,
  };

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 border-b-2 border-border bg-background"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          index="02"
          eyebrow="Technology Stack"
          title="Tools & Technologies I Build With"
          description="Every technology listed here is actively used across my GitHub repositories, hackathon builds, and academic XR labs."
        />

        <div
          id="skills-heading"
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <Card key={category.id} interactive className="justify-between">
                <CardHeader className="border-b-2 border-border pb-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex size-10 items-center justify-center rounded-base border-2 border-border bg-main text-main-foreground shadow-sm-brutal">
                        <Icon className="size-5" />
                      </span>
                      <div>
                        <CardTitle className="text-xl">
                          {category.title}
                        </CardTitle>
                        <CardDescription className="mt-1">
                          {category.summary}
                        </CardDescription>
                      </div>
                    </div>
                    <Badge variant="neutral" className="font-mono">
                      {category.index}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="pt-1">
                  <ul
                    aria-label={`${category.title} technologies`}
                    className="flex flex-wrap gap-2"
                  >
                    {category.items.map((skill) => (
                      <li key={skill}>
                        <Badge
                          variant="default"
                          className="px-3 py-1 text-xs font-bold transition-colors hover:bg-main"
                        >
                          {skill}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
