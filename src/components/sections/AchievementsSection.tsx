import { Award, ShieldCheck, Sparkles, Verified } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ACHIEVEMENTS, type AchievementItem } from "@/data/achievements";

const CATEGORY_ICON: Record<
  AchievementItem["category"],
  React.ComponentType<{ className?: string }>
> = {
  Leadership: Sparkles,
  Certification: Award,
  Technical: Verified,
  Security: ShieldCheck,
};

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="scroll-mt-20 border-b-2 border-border bg-secondary-background"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          index="05"
          eyebrow="Achievements & Credentials"
          title="Certifications & Highlights"
          description="Verified technical credentials, leadership recognition, and completed industry skill assessments."
        />

        <div
          id="achievements-heading"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ACHIEVEMENTS.map((item) => {
            const Icon = CATEGORY_ICON[item.category];
            return (
              <Card
                key={item.id}
                size="sm"
                interactive
                className="justify-between bg-background"
              >
                <CardHeader className="space-y-2.5 pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="accent">{item.category}</Badge>
                    <span className="font-mono text-[11px] font-bold text-muted-foreground">
                      {item.date}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-base border-2 border-border bg-secondary-background">
                      <Icon className="size-4" />
                    </span>
                    <div>
                      <CardTitle className="text-base leading-snug">
                        {item.title}
                      </CardTitle>
                      <p className="mt-1 text-xs font-bold text-muted-foreground">
                        {item.issuer}
                      </p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3">
                  <CardDescription className="text-xs leading-relaxed text-foreground sm:text-sm">
                    {item.description}
                  </CardDescription>

                  {item.credentialId ? (
                    <div className="rounded-base border-2 border-border bg-secondary-background px-2.5 py-1.5 font-mono text-[11px] text-foreground break-all">
                      <span className="font-bold text-muted-foreground">
                        ID:{" "}
                      </span>
                      {item.credentialId}
                      {item.verifyNote ? ` · ${item.verifyNote}` : ""}
                    </div>
                  ) : null}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
