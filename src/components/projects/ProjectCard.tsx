"use client";

import { ArrowUpRight, Eye, Github } from "lucide-react";

import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
  className?: string;
  priority?: boolean;
}

export function ProjectCard({
  project,
  onInspect,
  className,
  priority = false,
}: ProjectCardProps) {
  return (
    <Card
      interactive
      className={cn("h-full justify-between overflow-hidden", className)}
    >
      <div className="space-y-4">
        <CardHeader className="space-y-3 pb-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="accent">{project.category}</Badge>
            <span className="font-mono text-[11px] font-bold text-muted-foreground">
              {project.statusLabel}
            </span>
          </div>

          <div>
            <CardTitle className="text-xl sm:text-2xl">
              {project.title}
            </CardTitle>
            <p className="mt-1 font-mono text-xs font-bold text-muted-foreground">
              {project.subtitle}
            </p>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <ProjectPreview project={project} priority={priority} />

          <CardDescription className="text-sm text-foreground">
            {project.description}
          </CardDescription>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="default" className="text-[11px]">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </div>

      <CardFooter className="flex flex-wrap items-center justify-between gap-2.5 border-t-2 border-border pt-4">
        <div className="flex flex-wrap items-center gap-2">
          {project.githubUrl ? (
            <ButtonLink
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="neutral"
              size="sm"
            >
              <Github className="size-3.5" />
              <span>GitHub</span>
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
              <ArrowUpRight className="size-3.5" />
            </ButtonLink>
          ) : null}
        </div>

        <Button
          type="button"
          variant={project.githubUrl ? "default" : "neutral"}
          size="sm"
          onClick={() => onInspect(project)}
        >
          <Eye className="size-3.5" />
          <span>Inspect Details</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
