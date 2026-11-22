import { useEffect, useState } from "react";
import { getOpenStatus, type OpenStatus } from "@/lib/shop";
import { cn } from "@/lib/utils";

export function OpenStatusBadge({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(getOpenStatus(new Date()));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold",
        tone === "dark"
          ? "bg-forest-foreground/10 text-forest-foreground ring-1 ring-forest-foreground/20"
          : "bg-secondary text-secondary-foreground ring-1 ring-border",
        !status && "opacity-0",
        className,
      )}
    >
      <span
        className={cn(
          "size-2 rounded-full",
          status?.open ? "bg-open animate-pulse-dot" : "bg-destructive",
        )}
      />
      {status?.text ?? "…"}
    </span>
  );
}
