import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/SiteFrame";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, type Locale } from "@/lib/i18n";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <SiteFrame locale={locale} dict={dict} path="/about">
      <p className="kicker">{dict.about.kicker}</p>
      <h1>{dict.about.title}</h1>
      <div className="prose">
        {dict.about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="sample-note">{dict.about.sampleNote}</p>
      </div>
    </SiteFrame>
  );
}
