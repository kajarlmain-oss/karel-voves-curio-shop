import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="bg-forest bg-contours text-forest-foreground">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:pb-20 lg:pt-20">
        <p className="eyebrow animate-rise text-brass">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl animate-rise text-4xl font-medium leading-[1.05] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {children ? (
          <div className="mt-6 max-w-2xl animate-rise text-lg leading-relaxed text-forest-muted [animation-delay:120ms]">
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
