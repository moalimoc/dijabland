import Link from "next/link";
import { notFound } from "next/navigation";
import { InquiryForm } from "@/components/InquiryForm";
import { SiteFrame } from "@/components/SiteFrame";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { formatPrice, formatSize, getPainting, paintings } from "@/lib/paintings";

export function generateStaticParams() {
  return locales.flatMap((locale) => paintings.map((painting) => ({ locale, slug: painting.slug })));
}

export default async function PaintingPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const painting = getPainting(slug);
  if (!painting) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const sold = painting.status === "sold";

  return (
    <SiteFrame locale={locale} dict={dict} path={`/works/${painting.slug}`}>
      <p>
        <Link className="link" href={`/${locale}/works`}>
          {dict.painting.back}
        </Link>
      </p>
      <article className="detail">
        <img src={painting.image} alt={painting.title[locale]} />
        <div>
          {painting.sample ? <div className="badge">{dict.painting.sample}</div> : null}
          <h1>{painting.title[locale]}</h1>
          <p>{painting.note[locale]}</p>
          <ul className="facts">
            <li>
              <span>{dict.painting.oil}</span>
              <strong>{dict.series[painting.series]}</strong>
            </li>
            <li>
              <span>{dict.painting.year}</span>
              <strong>{painting.year}</strong>
            </li>
            <li>
              <span>{dict.painting.size}</span>
              <strong>{formatSize(painting)}</strong>
            </li>
            <li>
              <span>{dict.painting.price}</span>
              <strong>{sold ? dict.painting.sold : formatPrice(painting.priceEur, locale)}</strong>
            </li>
            <li>
              <span>{sold ? dict.painting.sold : dict.painting.available}</span>
              <strong>{sold ? dict.painting.sold : dict.painting.available}</strong>
            </li>
          </ul>
          <h2>{dict.painting.inquire}</h2>
          {sold ? <p className="sold-note">{dict.painting.soldNote}</p> : null}
          <InquiryForm dict={dict} locale={locale} paintingTitle={painting.title[locale]} />
        </div>
      </article>
    </SiteFrame>
  );
}
