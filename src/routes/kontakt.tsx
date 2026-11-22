import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail, MapPin, MessageCircle, Navigation, Phone, Send } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { OpenStatusBadge } from "@/components/site/OpenStatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { HOURS_DISPLAY, SHOP } from "@/lib/shop";

export const Route = createFileRoute("/kontakt")({
  head: () => ({
    meta: [
      { title: "Kontakt – Lovecké potřeby Karel Voves, Karlovy Vary" },
      { name: "description", content: "U Koupaliště 874/18, 360 05 Karlovy Vary. Tel. +420 353 224 455, +420 777 603 066, info@karelvoves.cz." },
      { property: "og:title", content: "Kontakt – Lovecké potřeby Karel Voves" },
      { property: "og:description", content: "Adresa, telefon, prodejní doba a mapa prodejny v Karlových Varech." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const phone = String(data.get("phone") ?? "");
    const message = String(data.get("message") ?? "");
    const body = `${message}\n\n${name}${phone ? `\nTel.: ${phone}` : ""}`;
    window.location.href = `mailto:${SHOP.email}?subject=${encodeURIComponent(`Dotaz z webu – ${name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <>
      <PageHeader eyebrow="Kontakt" title="Kde nás najdete">
        <OpenStatusBadge />
      </PageHeader>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-6">
          <div className="rounded-2xl border bg-card p-8 shadow-card">
            <p className="eyebrow text-primary">Prodejna a dílna</p>
            <p className="mt-3 font-display text-2xl">{SHOP.shopAddress.title}</p>
            <p className="mt-1 text-lg text-muted-foreground">{SHOP.shopAddress.street}<br />{SHOP.shopAddress.city}</p>
            <Button asChild variant="outline" className="mt-5">
              <a href={SHOP.mapsUrl} target="_blank" rel="noreferrer"><Navigation /> Navigovat</a>
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {SHOP.phones.map((p) => (
              <a key={p.href} href={p.href} className="group rounded-2xl border bg-card p-6 shadow-card transition-colors hover:border-primary">
                <Phone className="size-5 text-primary" />
                <p className="mt-3 text-sm text-muted-foreground">{p.label}</p>
                <p className="font-display text-xl group-hover:text-primary">{p.display}</p>
              </a>
            ))}
            <a href={`mailto:${SHOP.email}`} className="group rounded-2xl border bg-card p-6 shadow-card transition-colors hover:border-primary">
              <Mail className="size-5 text-primary" />
              <p className="mt-3 text-sm text-muted-foreground">E-mail</p>
              <p className="font-display text-xl group-hover:text-primary">{SHOP.email}</p>
            </a>
            <a href={SHOP.whatsapp} target="_blank" rel="noreferrer" className="group rounded-2xl border bg-card p-6 shadow-card transition-colors hover:border-primary">
              <MessageCircle className="size-5 text-primary" />
              <p className="mt-3 text-sm text-muted-foreground">WhatsApp</p>
              <p className="font-display text-xl group-hover:text-primary">Napsat zprávu</p>
            </a>
          </div>

          <div className="grid gap-6 rounded-2xl bg-secondary/60 p-8 sm:grid-cols-2">
            <div>
              <p className="eyebrow text-primary">Prodejní doba</p>
              <dl className="mt-3 space-y-1.5 text-sm">
                {HOURS_DISPLAY.map((h) => (
                  <div key={h.days} className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">{h.days}</dt>
                    <dd className="font-semibold">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="text-sm">
              <p className="eyebrow text-primary">Fakturační údaje</p>
              <p className="mt-3 font-semibold">{SHOP.billingAddress.title}</p>
              <p className="text-muted-foreground">{SHOP.billingAddress.street}, {SHOP.billingAddress.city}</p>
              <p className="mt-2 text-muted-foreground">IČ {SHOP.ico} · DIČ {SHOP.dic}</p>
              <p className="text-muted-foreground">Zbrojní licence {SHOP.licence}</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border bg-card p-8 shadow-card">
            <div>
              <h2 className="text-3xl font-medium">Napište nám</h2>
              <p className="mt-1 text-sm text-muted-foreground">Zpráva se otevře ve vašem e-mailovém programu.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Jméno *</Label>
                <Input id="name" name="name" required maxLength={100} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Telefon</Label>
                <Input id="phone" name="phone" type="tel" maxLength={30} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Zpráva *</Label>
              <Textarea id="message" name="message" required rows={5} maxLength={2000} />
            </div>
            <Button type="submit" size="xl" className="w-full sm:w-auto"><Send /> Odeslat</Button>
            {sent ? <p className="text-sm text-primary">Děkujeme! Pokud se e-mail neotevřel, napište nám na {SHOP.email}.</p> : null}
          </form>

          <div className="overflow-hidden rounded-2xl border shadow-card">
            <iframe title="Mapa prodejny" src={SHOP.mapsEmbed} loading="lazy" className="h-[360px] w-full border-0" />
          </div>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4 text-primary" /> Vchod z ulice U Koupaliště – zelené dveře s cedulí „Lovecké potřeby“.
          </p>
        </div>
      </section>
    </>
  );
}
