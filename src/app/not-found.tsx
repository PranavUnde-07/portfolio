import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md shadow-lg-brutal">
        <CardHeader className="border-b-2 border-border pb-4">
          <Badge variant="accent" className="font-mono">
            404 · Not Found
          </Badge>
          <CardTitle className="mt-2 text-2xl">Page not found</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            The route you requested does not exist on this portfolio.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-base border-2 border-border bg-main px-4 py-2 text-sm font-bold text-main-foreground shadow-shadow transition-all hover:translate-x-boxShadowX hover:translate-y-boxShadowY hover:shadow-none"
          >
            <ArrowLeft className="size-4" />
            <span>Back to Home</span>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
