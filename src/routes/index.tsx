import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, CreditCard, MapPin, Phone, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OpenStatusBadge } from "@/components/site/OpenStatusBadge";
import { ServiceIcon } from "@/components/site/ServiceIcon";
import { HOURS_DISPLAY, SERVICES, SHOP } from "@/lib/shop";
import hero from "@/assets/hero-forest.jpg";
import obleceni from "@/assets/photos/prodejna-lovecke-obleceni.webp.asset.json";
import optika from "@/assets/photos/prodejna-optika-noze.webp.asset.json";
import sortiment from "@/assets/photos/prodejna-sortiment.webp.asset.json";
import vitriny from "@/assets/photos/prodejna-vitriny.webp.asset.json";
import strelivo from "@/assets/photos/prodejna-strelivo.webp.asset.json";
import interier from "@/assets/photos/prodejna-interier.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lovecké potřeby a puškařství Karel Voves – Karlovy Vary" },
      {
        name: "description",
        content:
          "Zbraně, střelivo, oblečení do přírody, nože, puškařská dílna, komisní prodej a soudní znalectví. Prodejna v Karlových Varech.",
      },
      { property: "og:title", content: "Lovecké potřeby a puškařství Karel Voves" },
      {
        property: "og:description",
        content: "Vše pro lov, střelbu a přírodu – prodejna a puškařská dílna v Karlových Varech.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const BRANDS = ["Glock", "Sellier & Bellot", "Meopta", "Aimpoint", "Ruger", "B&T", "Fobus"];

const SHOP_PHOTOS = [
  { asset: obleceni, alt: "Lovecké oblečení, klobouky a brašny v prodejně" },
  { asset: optika, alt: "Optika, dalekohledy a nože v prodejně" },
  { asset: interier, alt: "Pohled do prodejny s oblečením a vitrínami" },
  { asset: vitriny, alt: "Prodejní vitríny s doplňky pro lov a střelbu" },
  { asset: strelivo, alt: "Police se střelivem v prodejně" },
  { asset: sortiment, alt: "Pohled na sortiment a police v prodejně" },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-forest text-forest-foreground">
        <img src={hero} alt="Mlhavý les za úsvitu s jelenem na mýtině" className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="bg-hero-overlay absolute inset-0 -z-10" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 pb-16 pt-24 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:pb-24 lg:pt-40">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="eyebrow animate-rise rounded-full border border-brass/40 px-3 py-1 text-brass">35 let tradice · od roku 1991</span>
              <OpenStatusBadge className="animate-rise" />
            </div>
            <h1 className="mt-6 animate-rise text-5xl font-medium leading-[1.02] [animation-delay:80ms] sm:text-6xl lg:text-7xl">
              Vše pro lov, střelbu
              <br />
              <em className="font-normal text-brass">a pobyt v přírodě.</em>
            </h1>
            <p className="mt-6 max-w-xl animate-rise text-lg leading-relaxed text-forest-foreground/80 [animation-delay:160ms]">
              Už 35 let jsme v Karlových Varech jistotou pro myslivce i sportovní střelce. Prodejna, puškařská
              dílna, komisní prodej a soudní znalectví – vše na jednom místě.
            </p>
            <div className="mt-8 flex animate-rise flex-wrap gap-3 [animation-delay:240ms]">
              <Button asChild variant="brass" size="xl">
                <a href={SHOP.mapsUrl} target="_blank" rel="noreferrer">
                  <MapPin /> Jak k nám
                </a>
              </Button>
              <Button asChild variant="forestOutline" size="xl">
                <a href={SHOP.phones[0].href}>
                  <Phone /> {SHOP.phones[0].display}
                </a>
              </Button>
            </div>
          </div>

          <aside className="min-w-0 animate-rise rounded-2xl border border-forest-foreground/15 bg-forest/70 p-6 backdrop-blur-md [animation-delay:320ms]">
            <p className="eyebrow text-brass">Prodejní doba</p>
            <dl className="mt-4 space-y-3">
              {HOURS_DISPLAY.map((h) => (
                <div key={h.days} className="flex items-baseline justify-between gap-4 border-b border-forest-foreground/10 pb-3 last:border-0 last:pb-0">
                  <dt className="min-w-0 text-sm text-forest-muted">{h.days}</dt>
                  <dd className="whitespace-nowrap font-display text-lg sm:text-xl">{h.time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 flex items-start gap-2 text-sm text-forest-muted">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brass" />
              {SHOP.shopAddress.street}, {SHOP.shopAddress.city}
            </p>
          </aside>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-primary">Co všechno umíme</p>
            <h2 className="mt-3 max-w-xl text-4xl font-medium leading-tight sm:text-5xl">Šest služeb, 35 let zkušeností</h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Od prvního zbrojního průkazu po servis vaší oblíbené kulovnice – poradíme, prodáme, opravíme.
          </p>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <div key={s.title} className="group bg-card p-8 transition-colors hover:bg-secondary/60">
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:scale-110">
                  <ServiceIcon name={s.icon} className="size-5" />
                </span>
                <span className="font-display text-sm text-muted-foreground">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-2xl font-medium">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Shop photos */}
      <section className="bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="max-w-3xl">
            <p className="eyebrow text-primary">Naše prodejna</p>
            <h2 className="mt-3 text-4xl font-medium leading-tight sm:text-5xl">Přijďte si zboží osahat</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              S ohledem na sortiment neprovozujeme e-shop. Tyto stránky slouží k tomu, abyste věděli, co u nás
              najdete a jak nás zastihnout. Zbraně, optiku i oblečení si u nás v klidu prohlédnete a vyzkoušíte.
            </p>
            <ul className="mt-8 space-y-4">
              <li className="flex gap-3">
                <Store className="mt-0.5 size-5 shrink-0 text-primary" />
                <span><strong>Vchod z ulice U Koupaliště</strong> – hledejte zelené dveře a ceduli „Lovecké potřeby“.</span>
              </li>
              <li className="flex gap-3">
                <CreditCard className="mt-0.5 size-5 shrink-0 text-primary" />
                <span><strong>Nákup na splátky</strong> se společností Home Credit.</span>
              </li>
              <li className="flex gap-3">
                <BadgeCheck className="mt-0.5 size-5 shrink-0 text-primary" />
                <span><strong>35 let na trhu</strong> – rodinná firma s tradicí a osobním přístupem.</span>
              </li>
            </ul>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
            {SHOP_PHOTOS.map((photo) => (
              <img key={photo.asset.asset_id} src={photo.asset.url} alt={photo.alt} loading="lazy" width={900} height={1600} className="aspect-[9/16] w-full rounded-lg object-cover shadow-card" />
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="border-y bg-card">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-[auto_1fr]">
          <p className="max-w-[16rem] text-sm text-muted-foreground">
            Spolupracujeme s <strong className="text-foreground">největšími obchodními partnery</strong> v ČR i v zahraničí
          </p>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 md:justify-end">
            {BRANDS.map((b) => (
              <li key={b} className="font-display text-xl text-muted-foreground transition-colors hover:text-foreground">
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid overflow-hidden rounded-3xl bg-forest text-forest-foreground shadow-lift lg:grid-cols-2">
          <div className="bg-contours p-10 lg:p-14">
            <p className="eyebrow text-brass">Navštivte nás</p>
            <h2 className="mt-3 text-4xl font-medium leading-tight sm:text-5xl">Těšíme se na vás v Karlových Varech</h2>
            <p className="mt-5 text-forest-muted">
              {SHOP.shopAddress.street}, {SHOP.shopAddress.city}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="brass" size="xl">
                <Link to="/kontakt">Kontakt a mapa <ArrowRight /></Link>
              </Button>
              <Button asChild variant="forestOutline" size="xl">
                <a href={SHOP.phones[1].href}><Phone /> {SHOP.phones[1].display}</a>
              </Button>
            </div>
          </div>
          <iframe
            title="Mapa – Lovecké potřeby Karel Voves"
            src={SHOP.mapsEmbed}
            loading="lazy"
            className="h-full min-h-[320px] w-full border-0 grayscale-[40%]"
          />
        </div>
      </section>
    </>
  );
}
