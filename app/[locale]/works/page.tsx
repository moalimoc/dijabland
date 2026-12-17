import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { SiteFrame } from "@/components/SiteFrame";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, type Locale } from "@/lib/i18n";
import { paintings } from "@/lib/paintings";

export default async function WorksPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <SiteFrame locale={locale} dict={dict} path="/works">
      <p className="kicker">{dict.tagline}</p>
      <h1>{dict.works.title}</h1>
      <p className="lead">{dict.works.lead}</p>
      <Gallery paintings={paintings} locale={locale} dict={dict} />
    </SiteFrame>
  );
}
