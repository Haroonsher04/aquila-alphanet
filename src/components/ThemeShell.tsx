"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { CircuitBackground } from "./CircuitBackground";

/** Every AlphaNet page wears the dark theme with the animated circuit background; Aquila EHR/PMS keeps its own light look. */
export function ThemeShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  const isAquila = pathname.startsWith("/products/aquila-ehr");
  if (isAquila) return <div className="min-h-screen overflow-x-clip">{children}</div>;
  return (
    <div className="theme-dark relative min-h-screen overflow-x-clip">
      <CircuitBackground />
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}
