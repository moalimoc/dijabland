import Link from "next/link";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import { formatPrice, type Painting } from "@/lib/paintings";

export function WorkCard({
  painting,
  locale,
  dict,
}: {
  painting: Painting;
  locale: Locale;
  dict: Dictionary;
}) {
  const sold = painting.status === "sold";
  return (
    <article className="card">
      <Link href={`/${locale}/works/${painting.slug}`}>
        <figure>
          <img src={painting.image} alt={painting.title[locale]} />
          <figcaption>
            {painting.sample ? <div className="badge">{dict.painting.sample}</div> : null}
            <h3>{painting.title[locale]}</h3>
            <div className="meta">
              <span>{sold ? dict.painting.sold : formatPrice(painting.priceEur, locale)}</span>
              <span>{dict.series[painting.series]}</span>
            </div>
          </figcaption>
        </figure>
      </Link>
    </article>
  );
}
