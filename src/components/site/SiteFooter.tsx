import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { HOURS_DISPLAY, SHOP } from "@/lib/shop";
import { Logo } from "./Logo";
import { NAV } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="bg-forest bg-contours text-forest-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="text-sm leading-relaxed text-forest-muted">
            Prodejna loveckých potřeb a puškařská dílna v Karlových Varech. E-shop s ohledem na sortiment
            neprovozujeme – přijďte se podívat osobně.
          </p>
        </div>

        <div>
          <h3 className="eyebrow mb-4 text-brass">Prodejní doba</h3>
          <dl className="space-y-2 text-sm">
            {HOURS_DISPLAY.map((h) => (
              <div key={h.days} className="flex justify-between gap-4 border-b border-forest-foreground/10 pb-2">
                <dt className="text-forest-muted">{h.days}</dt>
                <dd className="font-semibold">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="eyebrow mb-4 text-brass">Kontakt</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brass" />
              <a href={SHOP.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-brass">
                {SHOP.shopAddress.street}
                <br />
                {SHOP.shopAddress.city}
              </a>
            </li>
            {SHOP.phones.map((p) => (
              <li key={p.href} className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-brass" />
                <a href={p.href} className="hover:text-brass">{p.display}</a>
              </li>
            ))}
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-brass" />
              <a href={`mailto:${SHOP.email}`} className="hover:text-brass">{SHOP.email}</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-4 text-brass">Stránky</h3>
          <ul className="grid grid-cols-2 gap-2 text-sm lg:grid-cols-1">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-forest-muted hover:text-forest-foreground">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-forest-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 pb-24 pt-6 text-xs text-forest-muted sm:flex-row sm:justify-between sm:px-6 sm:pb-6 sm:pr-44">
          <span>© {new Date().getFullYear()} {SHOP.name}</span>
          <span>IČ {SHOP.ico} · DIČ {SHOP.dic} · Zbrojní licence {SHOP.licence}</span>
        </div>
      </div>
    </footer>
  );
}
