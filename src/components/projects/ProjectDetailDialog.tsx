"use client";

import { CheckCircle2, ExternalLink, Github, Lock } from "lucide-react";
import Image from "next/image";

import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ProjectItem } from "@/data/projects";

interface ProjectDetailDialogProps {
  project: ProjectItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDetailDialog({
  project,
  open,
  onOpenChange,
}: ProjectDetailDialogProps) {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{project.category}</Badge>
            <Badge variant="neutral" className="font-mono">
              {project.statusLabel}
            </Badge>
          </div>
          <DialogTitle className="mt-1 text-2xl">{project.title}</DialogTitle>
          <DialogDescription className="text-sm font-medium text-foreground">
            {project.subtitle}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          {project.featured ? <ProjectPreview project={project} /> : null}

          {project.secondaryImage ? (
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Additional View · In-Environment Gameplay
              </p>
              <div className="relative aspect-16/9 w-full overflow-hidden rounded-base border-2 border-border bg-secondary-background">
                <Image
                  src={project.secondaryImage}
                  alt={`${project.title} secondary preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover"
                />
              </div>
            </div>
          ) : null}

          <div className="space-y-2">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Overview
            </h4>
            <p className="text-sm leading-relaxed text-foreground">
              {project.longDescription}
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Engineering Highlights
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-foreground" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="neutral">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter className="items-center justify-between sm:justify-between">
          <div className="text-xs text-muted-foreground">
            {!project.githubUrl && !project.liveUrl ? (
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Lock className="size-3.5" />
                Local hackathon build (repository URL configurable in data/projects.ts)
              </span>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.githubUrl ? (
              <ButtonLink
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="neutral"
                size="sm"
              >
                <Github className="size-4" />
                <span>View on GitHub</span>
              </ButtonLink>
            ) : null}

            {project.liveUrl ? (
              <ButtonLink
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="default"
                size="sm"
              >
                <span>Live Demo</span>
                <ExternalLink className="size-4" />
              </ButtonLink>
            ) : null}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
