import { createFileRoute, Link } from "@tanstack/react-router";
import { articleBySlug, events, frontLayout, places, sectionLabelKey } from "@/data/edition";
import { FrontWeather, Kicker, Photo, SiteFooter, SiteHeader, publicSrc } from "@/components/paper";
import { WeatherBulletins } from "@/components/weather-bulletins";
import { MapSlot } from "@/components/map-slot";
import { useEdition } from "@/i18n/provider";
import { formatEventWhen, formatShortDate, readMinutes } from "@/lib/format";
import type { MapPoint } from "@/components/town-map";

export const Route = createFileRoute("/")({ component: FrontPage });

function FrontPage() {
  const { t, lang, article, eventText, placeText } = useEdition();
  const lead = article(articleBySlug(frontLayout.lead)!);
  const photos = frontLayout.photos.map((slug) => article(articleBySlug(slug)!));
  const rail = frontLayout.rail.map((slug) => article(articleBySlug(slug)!));
  const points: MapPoint[] = [
    ...[lead, ...photos, ...rail].map((item) => ({
      id: item.slug,
      kind: "story" as const,
      lat: item.lat,
      lng: item.lng,
      title: item.title,
      detail: item.place,
      kicker: t(sectionLabelKey[item.section]),
      slug: item.slug,
    })),
    ...places.map((place) => {
      const text = placeText(place);
      return { id: place.id, kind: "place" as const, lat: place.lat, lng: place.lng, title: text.name, detail: text.detail };
    }),
  ];

  return (
    <main className="min-h-dvh bg-paper text-ink">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-4">
        <WeatherBulletins variant="ledger" />
        <FrontWeather />
        <section className="border-b-4 border-ink lg:grid lg:grid-cols-12">
          <article className="py-6 lg:col-span-5 lg:border-r lg:border-ink lg:pr-6">
            <Kicker section={lead.section} />
            <h1 className="mt-2 font-serif text-4xl leading-[1.05] sm:text-5xl">
              <Link to="/story/$slug" params={{ slug: lead.slug }}>
                {lead.title}
              </Link>
            </h1>
            <p className="mt-3 font-serif text-xl italic leading-snug">{lead.dek}</p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted">
              {t("by")} {lead.authorLabel}
              <span className="px-2">·</span>
              {formatShortDate(lead.date, lang.intl)}
              <span className="px-2">·</span>
              {t("minRead", { n: readMinutes(lead.body) })}
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              <span className="font-semibold tracking-wide">{t("dateline")} — </span>
              {lead.body[0]}
            </p>
            <Link to="/story/$slug" params={{ slug: lead.slug }} className="mt-4 inline-flex min-h-11 items-center font-semibold text-canyon">
              {t("readStory")}
            </Link>
          </article>
          <div className="lg:col-span-7 lg:py-6 lg:pl-6">
            {lead.image ? <Photo src={lead.image} alt={lead.imageAlt} caption={lead.caption} /> : null}
          </div>
        </section>

        <div className="lg:grid lg:grid-cols-12">
          <div className="divide-y divide-rule border-b border-ink py-2 lg:col-span-8 lg:border-r lg:border-b-0 lg:border-ink lg:pr-6">
            {photos.map((item) => (
              <article key={item.slug} className="py-5">
                <Link to="/story/$slug" params={{ slug: item.slug }} className="grid gap-4 sm:grid-cols-[11rem_1fr]">
                  {item.image ? (
                    <img src={publicSrc(item.image)} alt={item.imageAlt} className="aspect-[4/3] w-full object-cover" />
                  ) : null}
                  <span>
                    <Kicker section={item.section} />
                    <h2 className="mt-1 font-serif text-2xl leading-tight">{item.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.dek}</p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-muted">{item.place}</p>
                  </span>
                </Link>
              </article>
            ))}
          </div>
          <aside className="py-5 lg:col-span-4 lg:pl-6">
            <h2 className="bg-ink px-3 py-1.5 font-sans text-xs font-semibold uppercase tracking-widest text-paper">
              {t("comingUp")}
            </h2>
            <ul>
              {events.map((event) => {
                const text = eventText(event);
                return (
                  <li key={event.id} className="border-b border-rule py-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-canyon">
                      {formatEventWhen(event.start, lang.intl)}
                    </p>
                    <p className="font-serif text-xl leading-tight">{text.title}</p>
                    <p className="text-sm text-muted">{text.place}</p>
                  </li>
                );
              })}
            </ul>
            <h2 className="mt-6 bg-ink px-3 py-1.5 font-sans text-xs font-semibold uppercase tracking-widest text-paper">
              {t("latest")}
            </h2>
            <ul>
              {rail.map((item) => (
                <li key={item.slug} className="border-b border-rule py-3">
                  <Link to="/story/$slug" params={{ slug: item.slug }}>
                    <Kicker section={item.section} />
                    <span className="mt-1 block font-serif text-xl leading-tight">{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <section className="mt-8 border-t-4 border-ink pt-4">
          <div className="mb-3 flex items-end justify-between gap-3">
            <h2 className="font-serif text-3xl">{t("onTheMap")}</h2>
            <Link to="/map" className="inline-flex min-h-11 items-center text-sm font-semibold text-canyon">
              {t("openMap")}
            </Link>
          </div>
          <p className="mb-3 max-w-2xl text-sm text-muted">{t("mapIntro")}</p>
          <div className="h-80 border border-ink md:h-[28rem]">
            <MapSlot points={points} userLabel={t("youAreHere")} readLabel={t("readStory")} scrollWheel={false} />
          </div>
        </section>
      </div>
      <SiteFooter />
    </main>
  );
}
