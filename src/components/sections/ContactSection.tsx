"use client";

import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SITE_CONFIG } from "@/data/site";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard permission is unavailable
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 bg-background"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Let's Build Something Meaningful"
          description="Open to software engineering internships, AI/WebXR collaborations, and technical discussions."
        />

        <Card className="overflow-hidden py-0 gap-0 shadow-lg-brutal">
          <CardHeader className="border-b-2 border-border bg-main px-6 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <CardTitle
                id="contact-heading"
                className="text-xl sm:text-2xl text-main-foreground"
              >
                Direct Channels & Resume
              </CardTitle>
              <Badge variant="neutral" className="gap-1.5 font-mono text-xs">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full border border-border bg-main"
                />
                <span>Pune, India · IST (UTC+5:30)</span>
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-12 lg:p-8">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-lg font-bold leading-snug text-foreground sm:text-xl">
                Looking for an engineering intern or collaborator who ships
                across full-stack web, AI integration, and immersive XR?
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                The fastest way to reach me is by email. Feel free to inspect my
                repositories on GitHub, connect on LinkedIn, or download a copy
                of my resume for review.
              </p>

              {/* Email Copy + Mailto Row */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ButtonLink
                  href={`mailto:${SITE_CONFIG.email}`}
                  variant="default"
                  size="lg"
                >
                  <Mail className="size-4" />
                  <span>{SITE_CONFIG.email}</span>
                </ButtonLink>

                <Button
                  type="button"
                  variant="neutral"
                  size="lg"
                  onClick={handleCopyEmail}
                >
                  {copied ? (
                    <>
                      <Check className="size-4" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-4" />
                      <span>Copy Email</span>
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-base border-2 border-border bg-background p-5 lg:col-span-5">
              <div className="space-y-3">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Profiles & Documents
                </p>

                <div className="flex flex-col gap-2.5">
                  <ButtonLink
                    href={SITE_CONFIG.socials.github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="neutral"
                    className="justify-between"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Github className="size-4" />
                      <span>GitHub ({SITE_CONFIG.socials.github.handle})</span>
                    </span>
                    <ExternalLink className="size-4" />
                  </ButtonLink>

                  <ButtonLink
                    href={SITE_CONFIG.socials.linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="neutral"
                    className="justify-between"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Linkedin className="size-4" />
                      <span>
                        LinkedIn ({SITE_CONFIG.socials.linkedin.handle})
                      </span>
                    </span>
                    <ExternalLink className="size-4" />
                  </ButtonLink>

                  <ButtonLink
                    href={SITE_CONFIG.resumePath}
                    download="Pranav_Unde_Resume.pdf"
                    variant="default"
                    className="justify-between"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Download className="size-4" />
                      <span>Download Resume (PDF)</span>
                    </span>
                    <span className="font-mono text-xs">CV</span>
                  </ButtonLink>
                </div>
              </div>

              <div className="border-t-2 border-border pt-3 text-right">
                <Link
                  href={SITE_CONFIG.resumePagePath}
                  className="font-mono text-xs font-bold text-foreground underline decoration-2 underline-offset-4 hover:bg-main px-1 py-0.5 rounded-xs"
                >
                  Open Interactive Printable Resume →
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
