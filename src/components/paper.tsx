import { useEffect, useMemo, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import * as Popover from "@radix-ui/react-popover";
import { Check, Languages, Search, X } from "lucide-react";
import { editionDate, sectionLabelKey } from "@/data/edition";
import { languages } from "@/i18n/languages";
import { useEdition } from "@/i18n/provider";
import { formatLongDate, weatherKey } from "@/lib/format";

const sections = ["town", "business", "route66", "trails", "sports", "opinion"] as const;

export function SiteHeader({ variant = "full" }: { variant?: "full" | "compact" }) {
  const { t, lang, setLang, translating, articles } = useEdition();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [langQuery, setLangQuery] = useState("");

  const hits = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return articles.slice(0, 6);
    return articles
      .filter((article) =>
        [article.title, article.dek, article.place, article.body.join(" ")].join(" ").toLowerCase().includes(needle),
      )
      .slice(0, 8);
  }, [articles, query]);

  const languageHits = languages.filter((language) => {
    const needle = langQuery.trim().toLowerCase();
    if (!needle) return true;
    return (
      language.native.toLowerCase().includes(needle) ||
      language.name.toLowerCase().includes(needle) ||
      language.code.toLowerCase().includes(needle)
    );
  });

  return (
    <header className="border-b border-ink bg-paper">
      <div className="bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4">
          <WeatherChip />
          <p className="hidden text-[11px] font-semibold uppercase tracking-widest text-paper/80 sm:block">
            {t("edition")}
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center"
              aria-label={t("searchLabel")}
              onClick={() => setSearchOpen((open) => !open)}
            >
              {searchOpen ? <X size={18} /> : <Search size={18} />}
            </button>
            <Popover.Root>
              <Popover.Trigger
                className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-medium"
                aria-label={t("language")}
              >
                <Languages size={18} />
                <span className="max-w-28 truncate">{lang.native}</span>
                {translating ? <span className="text-paper/70">…</span> : null}
              </Popover.Trigger>
              <Popover.Portal>
                <Popover.Content
                  align="end"
                  sideOffset={8}
                  className="z-50 w-72 border border-rule bg-paper-2 p-2 text-ink"
                >
                  <input
                    value={langQuery}
                    onChange={(event) => setLangQuery(event.target.value)}
                    placeholder={t("languageSearch")}
                    aria-label={t("languageSearch")}
                    className="min-h-11 w-full border-b border-rule bg-transparent px-2 text-ink outline-none"
                  />
                  <ul className="max-h-80 overflow-y-auto">
                    {languageHits.map((language) => (
                      <li key={language.code}>
                        <button
                          type="button"
                          className="flex min-h-11 w-full items-center justify-between gap-3 px-2 text-left"
                          onClick={() => setLang(language.code)}
                        >
                          <span className="font-serif text-lg leading-none">{language.native}</span>
                          <span className="flex items-center gap-2 text-sm text-muted">
                            {language.name}
                            {language.code === lang.code ? <Check size={14} className="text-canyon" /> : null}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </Popover.Content>
              </Popover.Portal>
            </Popover.Root>
          </div>
        </div>
      </div>

      {searchOpen ? (
        <div className="border-t border-rule">
          <div className="mx-auto max-w-6xl px-4 py-2">
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("searchPlaceholder")}
              aria-label={t("searchPlaceholder")}
              className="min-h-11 w-full bg-transparent font-serif text-xl text-ink outline-none"
            />
            <ul>
              {hits.length === 0 ? <li className="py-3 text-muted">{t("searchEmpty")}</li> : null}
              {hits.map((article) => (
                <li key={article.slug} className="border-t border-rule">
                  <Link
                    to="/story/$slug"
                    params={{ slug: article.slug }}
                    className="block py-3"
                    onClick={() => setSearchOpen(false)}
                  >
                    <span className="text-xs font-semibold uppercase tracking-wide text-canyon">
                      {t(sectionLabelKey[article.section])}
                    </span>
                    <span className="mt-1 block font-serif text-xl leading-tight">{article.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      <div className="mx-auto max-w-6xl px-4 pt-4 pb-3 text-center">
        {variant === "compact" ? (
          <Link to="/" className="font-serif text-3xl leading-none tracking-tight text-ink">
            The Williams Ledger
          </Link>
        ) : (
          <>
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.32em] text-canyon">{t("dateline")}</p>
            <Link to="/" className="mt-1 block font-serif text-[2.75rem] leading-[0.9] tracking-tight text-ink sm:text-7xl md:text-8xl">
              The Williams Ledger
            </Link>
            <p className="mt-2 font-serif text-lg italic text-ink sm:text-xl">{t("tagline")}</p>
          </>
        )}
        <div className="mt-3 flex items-center gap-3">
          <span className="h-px flex-1 bg-ink" />
          <p className="shrink-0 text-[11px] font-semibold uppercase tracking-wide text-ink sm:text-xs">
            {formatLongDate(editionDate, lang.intl)}
            <span className="px-2 text-canyon">·</span>
            {t("miles")}
          </p>
          <span className="h-px flex-1 bg-ink" />
        </div>
      </div>
      <nav className="border-y-2 border-ink" aria-label={t("edition")}>
        <div className="mx-auto flex max-w-6xl justify-start gap-0 overflow-x-auto px-2 sm:justify-center">
          <Link
            to="/"
            className={
              "inline-flex min-h-11 shrink-0 items-center px-3 text-[13px] font-semibold uppercase tracking-wide " +
              (pathname === "/" ? "text-canyon" : "text-ink")
            }
          >
            {t("navFront")}
          </Link>
          {sections.map((section) => {
            const href = `/section/${section}`;
            return (
              <Link
                key={section}
                to="/section/$section"
                params={{ section }}
                className={
                  "inline-flex min-h-11 shrink-0 items-center border-l border-rule px-3 text-[13px] font-semibold uppercase tracking-wide " +
                  (pathname === href ? "text-canyon" : "text-ink")
                }
              >
                {t(sectionLabelKey[section])}
              </Link>
            );
          })}
          <Link
            to="/map"
            className={
              "inline-flex min-h-11 shrink-0 items-center border-l border-rule px-3 text-[13px] font-semibold uppercase tracking-wide " +
              (pathname === "/map" ? "text-canyon" : "text-ink")
            }
          >
            {t("navMap")}
          </Link>
        </div>
      </nav>
    </header>
  );
}

function WeatherChip() {
  const { t } = useEdition();
  const [state, setState] = useState<"loading" | "off" | { now: number; high: number; low: number; code: number }>(
    "loading",
  );

  useEffect(() => {
    let alive = true;
    const url =
      "https://api.open-meteo.com/v1/forecast?latitude=35.2495&longitude=-112.191&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&temperature_unit=fahrenheit&timezone=America/Phoenix&forecast_days=1";
    void fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json();
      })
      .then((data) => {
        if (!alive) return;
        setState({
          now: Math.round(data.current.temperature_2m),
          high: Math.round(data.daily.temperature_2m_max[0]),
          low: Math.round(data.daily.temperature_2m_min[0]),
          code: data.current.weather_code,
        });
      })
      .catch(() => {
        if (alive) setState("off");
      });
    return () => {
      alive = false;
    };
  }, []);

  if (state === "loading") return <span className="min-h-11 text-sm tabular-nums text-paper/70">—</span>;
  if (state === "off") return <span className="min-h-11 text-sm text-paper/70">{t("weatherUnavailable")}</span>;
  return (
    <p className="flex min-h-11 items-center gap-2 text-sm tabular-nums">
      <span className="font-semibold">{state.now}°</span>
      <span className="hidden sm:inline">{t(weatherKey(state.code))}</span>
      <span className="hidden text-paper/70 md:inline">
        {t("weatherHigh")} {state.high}° · {t("weatherLow")} {state.low}°
      </span>
    </p>
  );
}

export function SiteFooter() {
  const { t } = useEdition();
  return (
    <footer className="mt-12 border-t-4 border-ink">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-serif text-3xl text-ink">The Williams Ledger</p>
          <p className="mt-2 max-w-md text-sm text-muted">{t("footerColophon")}</p>
          <p className="mt-3 text-sm text-muted">{t("specimen")}</p>
        </div>
        <nav className="flex flex-wrap content-start gap-x-4 gap-y-2 text-sm font-semibold uppercase tracking-wide" aria-label={t("edition")}>
          {sections.map((section) => (
            <Link key={section} to="/section/$section" params={{ section }} className="min-h-11 inline-flex items-center">
              {t(sectionLabelKey[section])}
            </Link>
          ))}
          <Link to="/map" className="inline-flex min-h-11 items-center text-canyon">
            {t("navMap")}
          </Link>
        </nav>
      </div>
      <div className="h-2 bg-canyon" />
    </footer>
  );
}

export function publicSrc(path: string) {
  const base = import.meta.env.BASE_URL || "/";
  if (!path.startsWith("/")) return path;
  return `${base}${path.slice(1)}`;
}

export function Kicker({ section }: { section: keyof typeof sectionLabelKey }) {
  const { t } = useEdition();
  return (
    <p className="text-xs font-semibold uppercase tracking-wide text-canyon">{t(sectionLabelKey[section])}</p>
  );
}

export function Photo({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  const { t } = useEdition();
  return (
    <figure>
      <img src={publicSrc(src)} alt={alt} width={16} height={9} className="aspect-video w-full object-cover" />
      {caption ? (
        <figcaption className="mt-2 flex flex-wrap gap-x-3 text-sm">
          <span className="font-serif italic text-ink">{caption}</span>
          <span className="text-muted">{t("photoCredit")}</span>
        </figcaption>
      ) : null}
    </figure>
  );
}

export function PaperMissing() {
  const { t } = useEdition();
  return (
    <main className="min-h-dvh bg-paper text-ink">
      <SiteHeader variant="compact" />
      <div className="mx-auto max-w-xl px-4 py-16">
        <h1 className="font-serif text-4xl">{t("notFoundTitle")}</h1>
        <p className="mt-3 text-muted">{t("notFoundBody")}</p>
        <Link to="/" className="mt-6 inline-flex min-h-11 items-center text-canyon">
          {t("backFront")}
        </Link>
      </div>
    </main>
  );
}

