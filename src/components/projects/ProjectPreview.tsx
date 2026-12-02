import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import type { ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectPreviewProps {
  project: ProjectItem;
  className?: string;
  priority?: boolean;
}

export function ProjectPreview({
  project,
  className,
  priority = false,
}: ProjectPreviewProps) {
  if (project.previewType === "electrolab-schematic") {
    return (
      <div
        className={cn(
          "relative flex aspect-16/10 w-full flex-col justify-between overflow-hidden rounded-base border-2 border-border bg-[#171717] p-4 text-secondary-background",
          className
        )}
      >
        <div className="flex items-center justify-between gap-2 border-b border-white/20 pb-2">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-main">
            OPENXR TELEMETRY // BENCH 01 & 02
          </span>
          <Badge variant="accent" className="text-[10px] py-0 px-2">
            Unity 6.3 LTS
          </Badge>
        </div>

        {/* Clean Engineering Schematic SVG of PN/Zener I-V & RLC Resonance */}
        <div className="my-auto grid grid-cols-2 gap-3 py-2">
          <div className="rounded-base border border-white/25 bg-black/40 p-2.5">
            <p className="font-mono text-[10px] text-white/70">
              PN / ZENER I-V
            </p>
            <svg
              viewBox="0 0 120 60"
              className="mt-1.5 h-16 w-full"
              aria-hidden="true"
            >
              <line
                x1="10"
                y1="38"
                x2="112"
                y2="38"
                stroke="#ffffff"
                strokeOpacity="0.3"
                strokeWidth="1"
              />
              <line
                x1="60"
                y1="6"
                x2="60"
                y2="54"
                stroke="#ffffff"
                strokeOpacity="0.3"
                strokeWidth="1"
              />
              <path
                d="M15 52 L22 39 L80 38 Q95 38 106 10"
                fill="none"
                stroke="#E9FF75"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="97" cy="24" r="3" fill="#E9FF75" />
            </svg>
          </div>

          <div className="rounded-base border border-white/25 bg-black/40 p-2.5">
            <p className="font-mono text-[10px] text-white/70">
              RLC RESONANCE
            </p>
            <svg
              viewBox="0 0 120 60"
              className="mt-1.5 h-16 w-full"
              aria-hidden="true"
            >
              <line
                x1="10"
                y1="48"
                x2="112"
                y2="48"
                stroke="#ffffff"
                strokeOpacity="0.3"
                strokeWidth="1"
              />
              <path
                d="M14 46 Q42 46 60 12 Q78 46 108 46"
                fill="none"
                stroke="#E9FF75"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <line
                x1="60"
                y1="10"
                x2="60"
                y2="48"
                stroke="#E9FF75"
                strokeDasharray="3 3"
                strokeWidth="1.2"
              />
            </svg>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-white/75">
          <span>Vf ≈ 0.70V · Vz ≈ 5.6V</span>
          <span>100Hz – 10kHz · 14 VR MCQs</span>
        </div>
      </div>
    );
  }

  if (project.previewType === "safesphere-mobile" && project.image) {
    return (
      <div
        className={cn(
          "relative flex aspect-16/10 w-full items-center justify-center gap-4 overflow-hidden rounded-base border-2 border-border bg-background p-4",
          className
        )}
      >
        <div className="relative h-full aspect-9/19 overflow-hidden rounded-base border-2 border-border bg-secondary-background shadow-sm-brutal shrink-0">
          <Image
            src={project.image}
            alt={project.imageAlt ?? project.title}
            fill
            priority={priority}
            sizes="(max-width: 768px) 160px, 180px"
            className="object-cover object-top"
          />
        </div>
        <div className="hidden sm:flex flex-col justify-between h-full flex-1 rounded-base border-2 border-border bg-secondary-background p-3">
          <div className="space-y-1">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Turborepo Architecture
            </span>
            <p className="text-xs font-bold text-foreground">
              3 Workspace Apps
            </p>
          </div>
          <div className="space-y-1.5 font-mono text-[11px]">
            <div className="rounded-base border border-border bg-main px-2 py-1 font-bold">
              apps/mobile · Expo
            </div>
            <div className="rounded-base border border-border bg-background px-2 py-1">
              apps/backend · Prisma
            </div>
            <div className="rounded-base border border-border bg-background px-2 py-1">
              apps/tracker-web · Next.js
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.image) {
    return (
      <div
        className={cn(
          "relative aspect-16/10 w-full overflow-hidden rounded-base border-2 border-border bg-secondary-background",
          className
        )}
      >
        <Image
          src={project.image}
          alt={project.imageAlt ?? project.title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 680px"
          className="object-cover object-center transition-transform duration-300 group-hover/card:scale-[1.02]"
        />
      </div>
    );
  }

  return null;
}
