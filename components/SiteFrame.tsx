import Link from "next/link";
import { localeLabels, locales, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionary";

export function SiteFrame({
  locale,
  dict,
  path,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  path: string;
  children: React.ReactNode;
}) {
  const nav = [
    { href: `/${locale}/works`, label: dict.nav.works, current: path === "/works" },
    { href: `/${locale}/about`, label: dict.nav.about, current: path === "/about" },
    { href: `/${locale}/studio`, label: dict.nav.studio, current: path === "/studio" },
    { href: `/${locale}/contact`, label: dict.nav.contact, current: path === "/contact" },
  ];

  return (
    <div className="shell">
      <header className="top">
        <Link className="brand" href={`/${locale}`}>
          {dict.name}
        </Link>
        <nav className="nav" aria-label={dict.name}>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={item.current ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
          <span className="langs">
            {locales.map((code) => {
              return (
                <Link
                  key={code}
                  href={`/${code}${path}`}
                  hrefLang={code}
                  aria-current={code === locale ? "true" : undefined}
                >
                  {localeLabels[code]}
                </Link>
              );
            })}
          </span>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="foot">
        <span>{dict.name}</span>
        <span>{dict.footer}</span>
      </footer>
    </div>
  );
}
