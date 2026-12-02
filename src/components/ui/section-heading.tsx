import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 pb-6 border-b-2 border-border md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className="space-y-2.5">
        <div className="flex items-center gap-2.5">
          <Badge variant="accent" className="font-mono tracking-tight">
            {index}
          </Badge>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
            {eyebrow}
          </span>
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
