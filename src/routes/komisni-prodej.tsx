import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { ConsignmentCard } from "@/components/site/ConsignmentCard";
import { Button } from "@/components/ui/button";
import { CONSIGNMENT_ITEMS } from "@/lib/consignment";
import { CATEGORY_LABELS, SHOP, type ConsignmentCategory } from "@/lib/shop";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/komisni-prodej")({
  head: () => ({
    meta: [
      { title: "Komisní prodej zbraní – Karel Voves, Karlovy Vary" },
      {
        name: "description",
        content: "Zbraně z druhé ruky v komisním prodeji: pistole, revolvery, kulovnice a adaptéry. Prodáme i vaši zbraň.",
      },
      { property: "og:title", content: "Komisní prodej zbraní – Karel Voves" },
      { property: "og:description", content: "Aktuální nabídka zbraní z druhé ruky v Karlových Varech." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConsignmentPage,
});

const FILTERS: (ConsignmentCategory | "vse")[] = ["vse", "kratke", "dlouhe", "doplnky"];

const STEPS = [
  { title: "Přineste zbraň", text: "Se zbrojním průkazem a průkazem zbraně do prodejny v prodejní době." },
  { title: "Domluvíme cenu", text: "Zbraň posoudíme a společně stanovíme reálnou prodejní cenu." },
  { title: "Prodáme za vás", text: "Zbraň vystavíme v prodejně i zde na webu a vyřídíme převod." },
];

function ConsignmentPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("vse");
  const items = filter === "vse" ? CONSIGNMENT_ITEMS : CONSIGNMENT_ITEMS.filter((i) => i.category === filter);

  return (
    <>
      <PageHeader eyebrow="Komisní prodej" title="Ověřené zbraně z druhé ruky">
        Každý kus prošel rukama puškaře. Zbraně jsou k prohlédnutí v prodejně – prodej probíhá výhradně osobně
        a v souladu se zákonem o zbraních.
      </PageHeader>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrovat nabídku">
          {FILTERS.map((f) => {
            const count = f === "vse" ? CONSIGNMENT_ITEMS.length : CONSIGNMENT_ITEMS.filter((i) => i.category === f).length;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                  filter === f ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary",
                )}
              >
                {f === "vse" ? "Vše" : CATEGORY_LABELS[f]} <span className="opacity-60">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ConsignmentCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="rounded-2xl border bg-card p-8 shadow-card lg:p-12">
          <p className="eyebrow text-primary">Nenašli jste, co hledáte?</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-medium leading-tight sm:text-4xl">
            Seženeme, objednáme a prodáme cokoliv na přání zákazníka
          </h2>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            Spolupracujeme s největšími obchodními partnery v ČR i v zahraničí – např. Glock, Sellier &amp; Bellot
            a dalšími. Stačí nám říct, co potřebujete.
          </p>
        </div>
      </section>

      <section className="bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <p className="eyebrow text-primary">Chcete prodat zbraň?</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-medium leading-tight">Jak funguje komisní prodej</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-2xl border bg-card p-8 shadow-card">
                <span className="font-display text-5xl text-brass">{i + 1}</span>
                <h3 className="mt-4 text-2xl font-medium">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
          <Button asChild size="xl" className="mt-10">
            <a href={SHOP.phones[1].href}>
              <Phone /> Domluvit se: {SHOP.phones[1].display}
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
