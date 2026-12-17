import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/SiteFrame";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, type Locale } from "@/lib/i18n";

export default async function StudioPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <SiteFrame locale={locale} dict={dict} path="/studio">
      <p className="kicker">{dict.studio.kicker}</p>
      <h1>{dict.studio.title}</h1>
      <div className="prose">
        {dict.studio.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="sample-note">{dict.studio.sampleNote}</p>
      </div>
    </SiteFrame>
  );
}
