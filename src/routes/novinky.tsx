import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/novinky")({
  head: () => ({
    meta: [
      { title: "Novinky – Lovecké potřeby Karel Voves" },
      { name: "description", content: "Nové zbraně a doplňky skladem: Glock 44, B&T konverze, Heckler & Koch SFP9 a MR223, CZ P-10F." },
      { property: "og:title", content: "Novinky – Lovecké potřeby Karel Voves" },
      { property: "og:description", content: "Co nového máme v prodejně v Karlových Varech." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NewsPage,
});

const POSTS = [
  {
    date: "12. 2. 2020",
    title: "Nový Glock 44 v ráži .22 LR",
    text: "Poslední přírůstek do rodiny Glock. Vychází ze série compact: Safe Action systém, hybridní polymer-ocelový závěr, hlaveň Marksman, oboustranné ovládání a zásobník na 10 ran. Ideální pro levný výcvik i zábavu na střelnici.",
    link: "https://mpicz.com/sortiment/glock/rada-compact/glock-44-detail",
  },
  {
    date: "12. 3. 2019",
    title: "Brugger & Thomet – konverze USW-G17",
    text: "Konverze pro Glock (gen. 3–5) se sklopnou pažbou – pistoli lze během vteřiny používat s opěrou v rameni. Součástí je kryt závěru, adaptér a NAR/Picatinny lišta. Cena 11 350 Kč.",
    link: "http://mpicz.com/sortiment/b-t-ag/konverze/bt-430200-detail",
  },
  {
    date: "7. 3. 2019",
    title: "Heckler & Koch SFP9 L",
    text: "Nově skladem samonabíjecí pistole SFP9 L ve sportovním provedení se stavitelným hledím a světlovodnou muškou. V republice jen omezený počet kusů.",
  },
  {
    date: "13. 2. 2019",
    title: "Heckler & Koch SFP9 / SFP9 SD",
    text: "Pistole řady SFP (Striker Fired Perfection) – výsledek čtyřletého vývoje H&K. Zbraň služebního typu s polymerovým tělem.",
  },
  {
    date: "13. 2. 2019",
    title: "Heckler & Koch MR223 A3 11",
    text: "Samonabíjecí verze vojenské pušky HK416 A5, se kterou sdílí většinu konstrukce i funkčnosti.",
  },
  {
    date: "3. 2. 2019",
    title: "Pistole CZ P-10 F",
    text: "Plnorozměrná verze úspěšné řady CZ P-10 – pro všechny, kterým kompaktní model C nestačí.",
  },
];

function NewsPage() {
  return (
    <>
      <PageHeader eyebrow="Novinky" title="Co nového v prodejně" />
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <ol className="relative border-l border-border">
          {POSTS.map((p) => (
            <li key={p.title} className="mb-12 ml-8 last:mb-0">
              <span className="absolute -left-[7px] mt-2 size-3.5 rounded-full border-2 border-background bg-brass" />
              <time className="eyebrow text-muted-foreground">{p.date}</time>
              <h2 className="mt-2 text-3xl font-medium">{p.title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{p.text}</p>
              {p.link ? (
                <a href={p.link} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                  Více u výrobce <ExternalLink className="size-3.5" />
                </a>
              ) : null}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
