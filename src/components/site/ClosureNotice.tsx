import { useEffect, useState } from "react";
import { CalendarX } from "lucide-react";
import { getUpcomingClosures, type ClosedDay } from "@/lib/shop";

export function ClosureNotice() {
  const [notices, setNotices] = useState<ClosedDay[]>([]);
  useEffect(() => setNotices(getUpcomingClosures(new Date())), []);
  if (notices.length === 0) return null;
  return (
    <div className="bg-brass-gradient text-accent-foreground">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-sm font-semibold">
        <CalendarX className="size-4 shrink-0" />
        {notices.map((n) => n.label).join(" ")}
        <span className="hidden font-normal sm:inline">Děkujeme za pochopení a těšíme se na vás v ostatních dnech!</span>
      </div>
    </div>
  );
}
