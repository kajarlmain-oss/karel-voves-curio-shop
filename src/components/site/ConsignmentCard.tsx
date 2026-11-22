import { Phone } from "lucide-react";
import { CATEGORY_LABELS, formatCzk, SHOP, type ConsignmentItem } from "@/lib/shop";

export function ConsignmentCard({ item }: { item: ConsignmentItem }) {
  const discount = item.originalPrice ? Math.round((1 - item.price / item.originalPrice) * 100) : 0;
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[3/2] overflow-hidden bg-muted">
        <img
          src={item.photo}
          alt={`${item.type} ${item.name}, ráže ${item.caliber}`}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="eyebrow absolute left-3 top-3 rounded-full bg-forest/85 px-3 py-1 text-[0.6rem] text-forest-foreground">
          {CATEGORY_LABELS[item.category]}
        </span>
        {discount > 0 ? (
          <span className="absolute right-3 top-3 rounded-full bg-brass-gradient px-3 py-1 text-xs font-bold text-accent-foreground">
            −{discount} %
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="eyebrow text-[0.62rem] text-muted-foreground">{item.type} · ráže {item.caliber}</p>
        <h3 className="mt-2 text-xl font-medium leading-snug">{item.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
        <div className="mt-5 flex items-end justify-between gap-3 border-t pt-4">
          <div>
            {item.originalPrice ? (
              <p className="text-xs text-muted-foreground line-through">{formatCzk(item.originalPrice)}</p>
            ) : null}
            <p className="font-display text-2xl font-semibold text-primary">{formatCzk(item.price)}</p>
          </div>
          <a
            href={SHOP.phones[1].href}
            className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-3 py-2 text-xs font-semibold text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <Phone className="size-3.5" /> Mám zájem
          </a>
        </div>
      </div>
    </article>
  );
}
