import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/novinky")({
  head: () => ({
    meta: [
      { title: "Novinky – Lovecké potřeby Karel Voves" },
      { name: "description", content: "Aktuality z prodejny: novinky v sortimentu, střelivo skladem a servis zbraní." },
      { property: "og:title", content: "Novinky – Lovecké potřeby Karel Voves" },
      { property: "og:description", content: "Co nového máme v prodejně v Karlových Varech." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NewsPage,
});

const POSTS: { date: string; title: string; text: string; link?: string }[] = [
  {
    date: "16. 11. 2026",
    title: "Vánoční dárky pro myslivce",
    text: "Do prodejny jsme naskladnili nože, lovecké oblečení, termosky a dárkové poukazy. Rádi poradíme s výběrem dárku pro každého, kdo tráví čas v přírodě.",
  },
  {
    date: "2. 11. 2026",
    title: "Střelivo na naháňky skladem",
    text: "Před sezónou společných lovů máme skladem široký výběr kulového i brokového střeliva Sellier & Bellot. Nemáte-li svou ráži, objednáme ji.",
  },
  {
    date: "12. 10. 2026",
    title: "Servis zbraní před zimou",
    text: "Puškařská dílna přijímá zbraně k čištění, kontrole a seřízení optiky. Doporučujeme přinést zbraň včas před hlavní sezónou.",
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
