import { Crosshair, Handshake, Scale, Shirt, Swords, Wrench } from "lucide-react";
import type { SERVICES } from "@/lib/shop";

const ICONS = { crosshair: Crosshair, shirt: Shirt, swords: Swords, handshake: Handshake, wrench: Wrench, scale: Scale };

export function ServiceIcon({ name, className }: { name: (typeof SERVICES)[number]["icon"]; className?: string }) {
  const Icon = ICONS[name];
  return <Icon className={className} />;
}
