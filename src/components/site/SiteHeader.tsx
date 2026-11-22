import { Link } from "@tanstack/react-router";
import { Menu, Phone } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { SHOP } from "@/lib/shop";
import { Logo } from "./Logo";

export const NAV = [
  { to: "/", label: "Úvod" },
  { to: "/komisni-prodej", label: "Komisní prodej" },
  { to: "/puskarstvi", label: "Puškařství" },
  { to: "/novinky", label: "Novinky" },
  { to: "/katalogy", label: "Katalogy" },
  { to: "/kontakt", label: "Kontakt" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const phone = SHOP.phones[0];
  return (
    <header className="sticky top-0 z-40 border-b border-forest-foreground/10 bg-forest/95 text-forest-foreground backdrop-blur supports-[backdrop-filter]:bg-forest/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-20">
        <Link to="/" className="shrink-0" aria-label="Úvodní stránka">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Hlavní menu">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-md px-3 py-2 text-sm font-medium text-forest-foreground/75 transition-colors hover:text-forest-foreground data-[status=active]:text-brass"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="brass" size="sm" className="hidden sm:inline-flex">
            <a href={phone.href}>
              <Phone /> {phone.display}
            </a>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="forestOutline" size="icon" className="lg:hidden" aria-label="Otevřít menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="border-forest-foreground/10 bg-forest text-forest-foreground">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav className="mt-10 flex flex-col gap-1 px-2" aria-label="Mobilní menu">
                {NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    activeOptions={{ exact: item.to === "/" }}
                    className="rounded-md px-4 py-3 font-display text-2xl text-forest-foreground/80 hover:bg-forest-foreground/5 data-[status=active]:text-brass"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-8 space-y-2 px-6">
                {SHOP.phones.map((p) => (
                  <a key={p.href} href={p.href} className="block text-sm text-forest-muted hover:text-forest-foreground">
                    {p.label}: <span className="font-semibold text-forest-foreground">{p.display}</span>
                  </a>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
