import type { ReactNode } from "react";

/**
 * Lays <Figure> children out in 2 columns from md up and 1 column on phones.
 * Figures keep their own `natural` max width, so small charts are never upscaled.
 */
export default function FigureGrid({ children }: { children: ReactNode }) {
  return (
    <div className="my-10 grid grid-cols-1 items-start gap-6 md:grid-cols-2 [&>figure]:my-0 [&>figure]:w-full">
      {children}
    </div>
  );
}
