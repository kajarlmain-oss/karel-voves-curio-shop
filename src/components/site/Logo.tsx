import { cn } from "@/lib/utils";

/** Antler-and-reticle wordmark for the shop. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <svg viewBox="0 0 40 40" className="size-9 text-brass lg:size-10" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <circle cx="20" cy="20" r="17" />
        <circle cx="20" cy="20" r="3" />
        <path d="M20 1v8M20 31v8M1 20h8M31 20h8" />
        <path d="M14 14c-2-3-2-6 0-9M14 10l-3-2M26 14c2-3 2-6 0-9M26 10l3-2" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-semibold tracking-tight lg:text-xl">Lovecké potřeby</span>
        <span className="eyebrow mt-1 text-[0.6rem] text-brass">Puškařství · Karel Voves</span>
      </span>
    </span>
  );
}
