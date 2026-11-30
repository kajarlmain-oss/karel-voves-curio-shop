import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { SHOP } from "@/lib/shop";

export const Route = createFileRoute("/komisni-prodej")({
  head: () => ({
    meta: [
      { title: "Komisní prodej zbraní – Karel Voves, Karlovy Vary" },
      {
        name: "description",
        content: "Komisní prodej zbraní v Karlových Varech. Prodáme vaši zbraň a seženeme cokoliv na přání.",
      },
      { property: "og:title", content: "Komisní prodej zbraní – Karel Voves" },
      { property: "og:description", content: "Prodáme vaši zbraň a seženeme cokoliv na přání zákazníka." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConsignmentPage,
});

const STEPS = [
  { title: "Přineste zbraň", text: "Se zbrojním průkazem a průkazem zbraně do prodejny v prodejní době." },
  { title: "Domluvíme cenu", text: "Zbraň posoudíme a společně stanovíme reálnou prodejní cenu." },
  { title: "Prodáme za vás", text: "Zbraň vystavíme v prodejně a vyřídíme převod." },
];

function ConsignmentPage() {
  return (
    <>
      <PageHeader eyebrow="Komisní prodej" title="Prodáme vaši zbraň, seženeme jakoukoliv">
        Komisní prodej i objednávky na přání. Prodej probíhá výhradně osobně v prodejně a v souladu se zákonem o zbraních.
      </PageHeader>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="rounded-2xl border bg-card p-8 shadow-card lg:p-12">
          <p className="eyebrow text-primary">Nenašli jste, co hledáte?</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-medium leading-tight sm:text-4xl">
            Seženeme, objednáme a prodáme cokoliv na přání zákazníka
          </h2>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            Spolupracujeme s největšími obchodními partnery v ČR i v zahraničí – například Glock,
            Sellier &amp; Bellot, Meopta, Aimpoint, Ruger, B&amp;T, Fobus a dalšími.
          </p>
          <p className="mt-6 max-w-3xl text-xl font-semibold text-primary">
            Jsme schopni sehnat, objednat a prodat cokoliv na přání zákazníka.
          </p>
          <p className="mt-3 max-w-3xl text-lg text-muted-foreground">
            Zbraně, střelivo, optiku, lovecké vybavení i příslušenství – stačí nám říct, co hledáte.
            Nemusíte se omezovat na to, co je právě v prodejně; rádi pro vás zajistíme i zboží na objednávku.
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
