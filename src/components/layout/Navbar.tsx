"use client";

import { Github, Linkedin, Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { NAV_ITEMS } from "@/data/navigation";
import { SITE_CONFIG } from "@/data/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

const SECTION_IDS = NAV_ITEMS.map((item) => item.sectionId);

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    const target = document.getElementById(sectionId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      setMobileOpen(false);
    }
  };

  return (
    <header className="no-print sticky top-0 z-40 w-full border-b-2 border-border bg-background/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Personal Logo / Initials + Availability */}
        <div className="flex items-center gap-3">
          <Link
            href="#home"
            onClick={(e) => handleNavClick(e, "home")}
            className="inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-base"
          >
            <span className="inline-flex size-9 items-center justify-center rounded-base border-2 border-border bg-main font-mono text-sm font-bold text-main-foreground shadow-sm-brutal transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-none">
              {SITE_CONFIG.initials}
            </span>
            <span className="hidden text-sm font-bold tracking-tight text-foreground sm:inline-block">
              {SITE_CONFIG.name}
            </span>
          </Link>

          <Badge
            variant="neutral"
            className="hidden xl:inline-flex gap-1.5 text-[11px] py-1 px-2.5"
          >
            <span
              aria-hidden="true"
              className="size-2 rounded-full border border-border bg-main"
            />
            <span>{SITE_CONFIG.availability.label}</span>
          </Badge>
        </div>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.sectionId}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.sectionId)}
                className={cn(
                  "rounded-base border-2 px-3 py-1.5 text-sm font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "border-border bg-main text-main-foreground shadow-sm-brutal"
                    : "border-transparent text-foreground hover:border-border hover:bg-secondary-background"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Socials + Mobile Drawer */}
        <div className="flex items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger
                render={
                  <ButtonLink
                    href={SITE_CONFIG.socials.github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="neutral"
                    size="icon-sm"
                    aria-label="GitHub profile"
                  >
                    <Github className="size-4" />
                  </ButtonLink>
                }
              />
              <TooltipContent>
                GitHub ({SITE_CONFIG.socials.github.handle})
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger
                render={
                  <ButtonLink
                    href={SITE_CONFIG.socials.linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="neutral"
                    size="icon-sm"
                    aria-label="LinkedIn profile"
                  >
                    <Linkedin className="size-4" />
                  </ButtonLink>
                }
              />
              <TooltipContent>
                LinkedIn ({SITE_CONFIG.socials.linkedin.handle})
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="default"
                    size="icon-sm"
                    aria-label="Open navigation menu"
                  >
                    <Menu className="size-4" />
                  </Button>
                }
              />
              <SheetContent side="right" className="p-0">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2.5">
                    <span className="inline-flex size-8 items-center justify-center rounded-base border-2 border-border bg-main font-mono text-xs font-bold">
                      {SITE_CONFIG.initials}
                    </span>
                    <span>{SITE_CONFIG.name}</span>
                  </SheetTitle>
                </SheetHeader>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div className="space-y-4">
                    <Badge variant="neutral" className="gap-1.5 py-1">
                      <span
                        aria-hidden="true"
                        className="size-2 rounded-full border border-border bg-main"
                      />
                      <span>{SITE_CONFIG.availability.label}</span>
                    </Badge>

                    <nav
                      aria-label="Mobile navigation"
                      className="flex flex-col gap-2"
                    >
                      {NAV_ITEMS.map((item) => {
                        const isActive = activeSection === item.sectionId;
                        return (
                          <a
                            key={item.sectionId}
                            href={item.href}
                            onClick={(e) => handleNavClick(e, item.sectionId)}
                            className={cn(
                              "flex items-center justify-between rounded-base border-2 border-border px-4 py-3 text-base font-bold transition-all",
                              isActive
                                ? "bg-main text-main-foreground shadow-sm-brutal"
                                : "bg-secondary-background text-foreground hover:bg-main"
                            )}
                          >
                            <span>{item.label}</span>
                            <span className="font-mono text-xs opacity-70">
                              #{item.sectionId}
                            </span>
                          </a>
                        );
                      })}
                    </nav>
                  </div>

                  <div className="space-y-3 border-t-2 border-border pt-4">
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Connect
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <ButtonLink
                        href={SITE_CONFIG.socials.github.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="neutral"
                        size="sm"
                      >
                        <Github className="size-4" />
                        GitHub
                      </ButtonLink>
                      <ButtonLink
                        href={SITE_CONFIG.socials.linkedin.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="neutral"
                        size="sm"
                      >
                        <Linkedin className="size-4" />
                        LinkedIn
                      </ButtonLink>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
