import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/SiteFrame";
import { WorkCard } from "@/components/WorkCard";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, type Locale } from "@/lib/i18n";
import { paintings } from "@/lib/paintings";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const featured = paintings.filter((painting) => painting.status === "available").slice(0, 3);

  return (
    <SiteFrame locale={locale} dict={dict} path="">
      <section className="hero">
        <div>
          <p className="kicker">{dict.home.kicker}</p>
          <h1>{dict.name}</h1>
          <p className="lead">{dict.home.lead}</p>
        </div>
        <WorkCard painting={paintings[0]} locale={locale} dict={dict} />
      </section>
      <div className="section-head">
        <h2>{dict.home.featured}</h2>
        <Link className="link" href={`/${locale}/works`}>
          {dict.home.all}
        </Link>
      </div>
      <div className="grid">
        {featured.map((painting) => (
          <WorkCard key={painting.slug} painting={painting} locale={locale} dict={dict} />
        ))}
      </div>
    </SiteFrame>
  );
}
