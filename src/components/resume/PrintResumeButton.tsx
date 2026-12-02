"use client";

import { Printer } from "lucide-react";

import { Button } from "@/components/ui/button";

export function PrintResumeButton() {
  return (
    <Button
      type="button"
      variant="neutral"
      size="sm"
      onClick={() => window.print()}
    >
      <Printer className="size-4" />
      <span>Print / Save PDF</span>
    </Button>
  );
}
