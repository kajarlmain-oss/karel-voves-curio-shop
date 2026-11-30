import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Cog, FileCheck2, Hammer, ScrollText, Target, Wrench } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import zbrane from "@/assets/photos/puskarstvi-dlouhe-zbrane.webp.asset.json";
import detail from "@/assets/photos/puskarstvi-zbrane-detail.webp.asset.json";
import soustruh from "@/assets/photos/dilna-soustruh.webp.asset.json";
import stul from "@/assets/photos/dilna-pracovni-stul.webp.asset.json";

export const Route = createFileRoute("/puskarstvi")({
  head: () => ({
    meta: [
      { title: "Puškařská dílna a soudní znalectví – Karel Voves" },
      {
        name: "description",
        content:
          "Opravy a servis zbraní, řezání závitů pro tlumiče a soudní znalecké posudky v oboru zbraně a střelivo. Karlovy Vary.",
      },
      { property: "og:title", content: "Puškařská dílna a soudní znalectví – Karel Voves" },
      { property: "og:description", content: "Servis zbraní, závity pro tlumiče a znalecké posudky v Karlových Varech." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkshopPage,
});

const WORK = [
  { icon: Wrench, title: "Opravy a servis", text: "Diagnostika, čištění, výměna dílů a seřízení loveckých i sportovních zbraní." },
  { icon: Cog, title: "Závity pro tlumiče", text: "Soustruh s průchodem vřetena 40 mm – vhodný závit pro váš tlumič vytvoříme na většinu zbraní." },
  { icon: Target, title: "Montáž optiky", text: "Montáže, kolimátory a optika – osazení a nastavení na vaši zbraň." },
  { icon: Hammer, title: "Úpravy na míru", text: "Úpravy pažeb, spouští a doplňků podle vašich požadavků." },
];

const EXPERT = [
  { icon: FileCheck2, title: "Technické posudky", text: "Posouzení technického stavu, funkčnosti a původu zbraní a střeliva." },
  { icon: ScrollText, title: "Ekonomické posudky", text: "Stanovení obvyklé ceny zbraní a střeliva, např. pro dědická řízení." },
];

function WorkshopPage() {
  return (
    <>
      <PageHeader eyebrow="Puškařství" title="Dílna, kde se zbraním věnujeme s péčí">
        Provozujeme vlastní puškařskou dílnu přímo u prodejny. Zbraň můžete přinést v prodejní době.
      </PageHeader>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-start">
        <div className="grid gap-6 sm:grid-cols-2">
          {WORK.map((w) => (
            <div key={w.title} className="rounded-2xl border bg-card p-7 shadow-card">
              <w.icon className="size-7 text-primary" />
              <h3 className="mt-5 text-2xl font-medium">{w.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{w.text}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          <img src={zbrane.url} alt="Dlouhé zbraně u puškařství" loading="lazy" width={900} height={1600} className="aspect-[9/16] w-full rounded-lg object-cover shadow-card" />
          <img src={detail.url} alt="Detail stojanu s dlouhými zbraněmi" loading="lazy" width={900} height={1600} className="aspect-[9/16] w-full rounded-lg object-cover shadow-card" />
          <img src={soustruh.url} alt="Soustruh a další stroje v naší puškařské dílně" loading="lazy" width={900} height={1600} className="aspect-[9/16] w-full rounded-lg object-cover shadow-card" />
          <img src={stul.url} alt="Pracovní stůl a nářadí v naší puškařské dílně" loading="lazy" width={900} height={1600} className="aspect-[9/16] w-full rounded-lg object-cover shadow-card" />
        </div>
      </section>

      <section className="bg-forest bg-contours text-forest-foreground">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <p className="eyebrow text-brass">Soudní znalectví</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-medium leading-tight sm:text-5xl">
            Znalecké posudky v oboru zbraně a střelivo
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {EXPERT.map((e) => (
              <div key={e.title} className="rounded-2xl border border-forest-foreground/15 p-8">
                <e.icon className="size-7 text-brass" />
                <h3 className="mt-5 text-2xl font-medium">{e.title}</h3>
                <p className="mt-2 text-forest-muted">{e.text}</p>
              </div>
            ))}
          </div>
          <Button asChild variant="brass" size="xl" className="mt-10">
            <Link to="/kontakt">Domluvit posudek <ArrowRight /></Link>
          </Button>
        </div>
      </section>
    </>
  );
}
