import { notFound } from "next/navigation";
import { InquiryForm } from "@/components/InquiryForm";
import { SiteFrame } from "@/components/SiteFrame";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, type Locale } from "@/lib/i18n";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <SiteFrame locale={locale} dict={dict} path="/contact">
      <p className="kicker">{dict.tagline}</p>
      <h1>{dict.contact.title}</h1>
      <p className="lead">{dict.contact.lead}</p>
      <h2>{dict.contact.formTitle}</h2>
      <InquiryForm dict={dict} locale={locale} />
    </SiteFrame>
  );
}
