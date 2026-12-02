"use client";

import { FolderGit2, Github, Layers } from "lucide-react";
import { useState } from "react";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectDetailDialog } from "@/components/projects/ProjectDetailDialog";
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
import { SectionHeading } from "@/components/ui/section-heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ARCHIVE_PROJECTS,
  FEATURED_PROJECTS,
  type ProjectItem,
} from "@/data/projects";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleInspect = (project: ProjectItem) => {
    setSelectedProject(project);
    setDialogOpen(true);
  };

  const renderArchiveCards = (items: ProjectItem[]) => (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((project) => (
        <Card
          key={project.id}
          size="sm"
          interactive
          className="justify-between bg-background"
        >
          <CardHeader className="space-y-2 pb-0">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="neutral" className="text-[11px]">
                {project.category}
              </Badge>
              <FolderGit2 className="size-4 text-muted-foreground" />
            </div>
            <CardTitle className="text-lg">{project.title}</CardTitle>
            <p className="font-mono text-[11px] font-bold text-muted-foreground">
              {project.subtitle}
            </p>
          </CardHeader>

          <CardContent className="space-y-3">
            <CardDescription className="text-xs leading-relaxed text-foreground sm:text-sm">
              {project.description}
            </CardDescription>
            <div className="flex flex-wrap gap-1">
              {project.tags.slice(0, 4).map((tag) => (
                <Badge key={tag} variant="neutral" className="text-[10px]">
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>

          <CardFooter className="flex items-center justify-between gap-2 border-t-2 border-border pt-3">
            {project.githubUrl ? (
              <ButtonLink
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="neutral"
                size="xs"
              >
                <Github className="size-3.5" />
                <span>Repo</span>
              </ButtonLink>
            ) : (
              <span className="font-mono text-[11px] text-muted-foreground">
                {project.statusLabel}
              </span>
            )}
            <Button
              type="button"
              variant="default"
              size="xs"
              onClick={() => handleInspect(project)}
            >
              Details
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-b-2 border-border bg-secondary-background"
    >
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          index="03"
          eyebrow="Featured Projects"
          title="Selected Builds & Engineering Work"
          description="Four flagship systems across WebXR, Unity VR, full-stack mobile safety, and ML energy analytics—followed by the broader build archive."
        />

        {/* Asymmetric 12-column Featured Grid */}
        <div
          id="projects-heading"
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {FEATURED_PROJECTS.map((project, index) => {
            // Alternating 7/5 and 5/7 rhythm on desktop for editorial variation
            const spanClass =
              index === 0 || index === 3 ? "lg:col-span-7" : "lg:col-span-5";
            return (
              <div key={project.id} className={spanClass}>
                <ProjectCard
                  project={project}
                  onInspect={handleInspect}
                  priority={true}
                />
              </div>
            );
          })}
        </div>

        {/* Project Archive with Filter Tabs */}
        <div className="space-y-6 border-t-2 border-border pt-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-8 items-center justify-center rounded-base border-2 border-border bg-main">
                <Layers className="size-4" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  Project Archive
                </h3>
                <p className="text-xs text-muted-foreground">
                  Additional hackathon, utility, and algorithmic repositories.
                </p>
              </div>
            </div>
          </div>

          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All ({ARCHIVE_PROJECTS.length})</TabsTrigger>
              <TabsTrigger value="web">Web & Maps</TabsTrigger>
              <TabsTrigger value="utilities">Utilities & DSA</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              {renderArchiveCards(ARCHIVE_PROJECTS)}
            </TabsContent>

            <TabsContent value="web">
              {renderArchiveCards(
                ARCHIVE_PROJECTS.filter((p) => p.category === "Full-Stack & Mobile")
              )}
            </TabsContent>

            <TabsContent value="utilities">
              {renderArchiveCards(
                ARCHIVE_PROJECTS.filter((p) => p.category === "Full-Stack Utility")
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <ProjectDetailDialog
        project={selectedProject}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </section>
  );
}
