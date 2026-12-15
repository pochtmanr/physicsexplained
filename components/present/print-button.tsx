"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

/** Opens the browser's print dialog, where "Save as PDF" is a destination. */
export function PrintButton({ children }: { children: ReactNode }) {
  return (
    <Button variant="primary" size="sm" onClick={() => window.print()}>
      {children}
    </Button>
  );
}
