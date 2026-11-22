import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/katalogy")({
  head: () => ({
    meta: [
      { title: "Katalogy a odkazy – Lovecké potřeby Karel Voves" },
      { name: "description", content: "Katalogy České zbrojovky, Sellier & Bellot a Meopta a značky zastoupené MPI CZ (Glock, Aimpoint, Ruger, B&T, Fobus)." },
      { property: "og:title", content: "Katalogy a odkazy – Karel Voves" },
      { property: "og:description", content: "Katalogy zboží, které u nás najdete." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CatalogsPage,
});

const CATALOGS = [
  { brand: "Česká zbrojovka", title: "Generální katalog ČZ Uherský Brod", href: "https://katalogy.czub.cz/" },
  { brand: "Sellier & Bellot", title: "Katalog střeliva", href: "https://www.sellier-bellot.cz/" },
  { brand: "Meopta", title: "Sportovní optika – ke stažení", href: "https://www.meoptasportsoptics.cz/cz/download/" },
];

const MPI = ["GLOCK Ges.m.b.H. (Rakousko)", "Aimpoint AB (Švédsko)", "Sturm, Ruger and Co. (USA)", "B&T AG (Švýcarsko)", "Fobus International (Izrael)", "NFM Group"];

function CatalogsPage() {
  return (
    <>
      <PageHeader eyebrow="Katalogy" title="Katalogy zboží, které u nás najdete">
        Prolistujte si nabídku výrobců. Cokoli z katalogů vám rádi objednáme.
      </PageHeader>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {CATALOGS.map((c) => (
            <a key={c.brand} href={c.href} target="_blank" rel="noreferrer" className="group flex flex-col justify-between rounded-2xl border bg-card p-8 shadow-card transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lift">
              <div>
                <p className="eyebrow text-primary">{c.brand}</p>
                <h2 className="mt-3 text-2xl font-medium">{c.title}</h2>
              </div>
              <span className="mt-10 inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground group-hover:text-primary">
                Otevřít katalog <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </div>

        <div className="mt-16 rounded-2xl bg-secondary/60 p-8 lg:p-12">
          <p className="eyebrow text-primary">Zastoupení firem přes MPI CZ</p>
          <h2 className="mt-3 text-3xl font-medium">Značky, které vám obstaráme</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {MPI.map((m) => (
              <li key={m} className="rounded-lg border bg-card px-5 py-4 font-medium">{m}</li>
            ))}
          </ul>
          <a href="http://mpicz.com/" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            mpicz.com <ArrowUpRight className="size-4" />
          </a>
        </div>
      </section>
    </>
  );
}
