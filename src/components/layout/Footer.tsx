"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="no-print border-t-2 border-border bg-secondary-background">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="inline-flex size-9 items-center justify-center rounded-base border-2 border-border bg-main font-mono text-sm font-bold text-main-foreground shadow-sm-brutal">
            {SITE_CONFIG.initials}
          </span>
          <div>
            <p className="text-sm font-bold text-foreground">
              {SITE_CONFIG.name}
            </p>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} · {SITE_CONFIG.degree} ·{" "}
              {SITE_CONFIG.location}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={SITE_CONFIG.socials.github.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center gap-1.5 rounded-base border-2 border-border bg-background px-3 py-1.5 text-xs font-bold text-foreground transition-colors hover:bg-main"
          >
            <Github className="size-3.5" />
            GitHub
          </a>
          <a
            href={SITE_CONFIG.socials.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center gap-1.5 rounded-base border-2 border-border bg-background px-3 py-1.5 text-xs font-bold text-foreground transition-colors hover:bg-main"
          >
            <Linkedin className="size-3.5" />
            LinkedIn
          </a>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            aria-label="Email"
            className="inline-flex items-center gap-1.5 rounded-base border-2 border-border bg-background px-3 py-1.5 text-xs font-bold text-foreground transition-colors hover:bg-main"
          >
            <Mail className="size-3.5" />
            Email
          </a>
          <Button
            type="button"
            variant="default"
            size="xs"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="size-3.5" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
