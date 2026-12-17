"use client";

import { useMemo, useState } from "react";
import { WorkCard } from "@/components/WorkCard";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import type { Painting, SeriesId } from "@/lib/paintings";

export function Gallery({
  paintings,
  locale,
  dict,
}: {
  paintings: Painting[];
  locale: Locale;
  dict: Dictionary;
}) {
  const [status, setStatus] = useState<"all" | "available" | "sold">("all");
  const [series, setSeries] = useState<"all" | SeriesId>("all");

  const seriesIds = useMemo(() => {
    return Array.from(new Set(paintings.map((painting) => painting.series)));
  }, [paintings]);

  const visible = paintings.filter((painting) => {
    if (status !== "all" && painting.status !== status) return false;
    if (series !== "all" && painting.series !== series) return false;
    return true;
  });

  return (
    <div>
      <div className="filters" role="group" aria-label={dict.works.title}>
        {(
          [
            ["all", dict.works.all],
            ["available", dict.works.available],
            ["sold", dict.works.sold],
          ] as const
        ).map(([value, label]) => (
          <button key={value} type="button" aria-pressed={status === value} onClick={() => setStatus(value)}>
            {label}
          </button>
        ))}
        {seriesIds.map((id) => (
          <button key={id} type="button" aria-pressed={series === id} onClick={() => setSeries(series === id ? "all" : id)}>
            {dict.works.series}: {dict.series[id]}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="empty">{dict.works.empty}</p>
      ) : (
        <div className="grid">
          {visible.map((painting) => (
            <WorkCard key={painting.slug} painting={painting} locale={locale} dict={dict} />
          ))}
        </div>
      )}
    </div>
  );
}
