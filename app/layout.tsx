import type { Metadata } from "next";
import { headers } from "next/headers";
import { Fraunces, Noto_Naskh_Arabic, Source_Sans_3 } from "next/font/google";
import { dirFor, isLocale } from "@/lib/i18n";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const sans = Source_Sans_3({ subsets: ["latin"], variable: "--font-sans" });
const arabic = Noto_Naskh_Arabic({ subsets: ["arabic"], variable: "--font-arabic" });

export const metadata: Metadata = {
  title: "DijaBland",
  description: "Oil paintings by DijaBland",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headerList = await headers();
  const requested = headerList.get("x-locale") ?? "fr";
  const locale = isLocale(requested) ? requested : "fr";

  return (
    <html lang={locale} dir={dirFor(locale)} className={`${display.variable} ${sans.variable} ${arabic.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
