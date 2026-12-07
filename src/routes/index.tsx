import { createFileRoute, Link } from "@tanstack/react-router";
import { articleBySlug, events, frontLayout, places, sectionLabelKey } from "@/data/edition";
import { Kicker, Photo, SiteFooter, SiteHeader, publicSrc } from "@/components/paper";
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
      <div className="mx-auto max-w-6xl px-4 pt-6">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <article className="lg:col-span-8 lg:border-r lg:border-rule lg:pr-8">
            {lead.image ? <Photo src={lead.image} alt={lead.imageAlt} caption={lead.caption} /> : null}
            <div className="mt-4">
              <Kicker section={lead.section} />
              <h1 className="mt-2 font-serif text-4xl leading-tight sm:text-5xl">
                <Link to="/story/$slug" params={{ slug: lead.slug }}>
                  {lead.title}
                </Link>
              </h1>
              <p className="mt-3 font-serif text-xl italic leading-snug text-ink">{lead.dek}</p>
              <p className="mt-3 text-sm text-muted">
                {t("by")} {lead.authorLabel}
                <span className="px-2">·</span>
                {formatShortDate(lead.date, lang.intl)}
                <span className="px-2">·</span>
                {t("minRead", { n: readMinutes(lead.body) })}
              </p>
              <p className="mt-4 text-lg leading-relaxed">{lead.body[0]}</p>
              <Link to="/story/$slug" params={{ slug: lead.slug }} className="mt-3 inline-flex min-h-11 items-center font-semibold text-canyon">
                {t("readStory")}
              </Link>
            </div>
          </article>
          <aside className="mt-8 lg:col-span-4 lg:mt-0">
            <h2 className="border-b border-ink pb-2 font-sans text-xs font-semibold uppercase tracking-wide">{t("latest")}</h2>
            <ul>
              {rail.map((item) => (
                <li key={item.slug} className="border-b border-rule py-4">
                  <Link to="/story/$slug" params={{ slug: item.slug }} className="grid grid-cols-[1fr_5rem] gap-3">
                    <span>
                      <Kicker section={item.section} />
                      <span className="mt-1 block font-serif text-xl leading-tight">{item.title}</span>
                    </span>
                    {item.image ? (
                      <img src={publicSrc(item.image)} alt="" className="aspect-square h-20 w-20 object-cover" />
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-6 border-b border-ink pb-2 font-sans text-xs font-semibold uppercase tracking-wide">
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
                    <p className="font-serif text-lg leading-tight">{text.title}</p>
                    <p className="text-sm text-muted">{text.place}</p>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>

        <div className="mt-8 grid gap-8 border-t border-ink pt-6 md:grid-cols-3">
          {photos.map((item) => (
            <article key={item.slug}>
              <Link to="/story/$slug" params={{ slug: item.slug }}>
                {item.image ? <Photo src={item.image} alt={item.imageAlt} /> : null}
                <div className="mt-3">
                  <Kicker section={item.section} />
                  <h2 className="mt-1 font-serif text-2xl leading-tight">{item.title}</h2>
                  <p className="mt-2 text-sm text-muted">{item.place}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <section className="mt-10 border-t border-ink pt-6">
          <div className="mb-3 flex items-end justify-between gap-3">
            <h2 className="font-serif text-3xl">{t("onTheMap")}</h2>
            <Link to="/map" className="inline-flex min-h-11 items-center text-sm font-semibold text-canyon">
              {t("openMap")}
            </Link>
          </div>
          <div className="h-80 border border-rule md:h-96">
            <MapSlot points={points} userLabel={t("youAreHere")} readLabel={t("readStory")} scrollWheel={false} />
          </div>
        </section>
      </div>
      <SiteFooter />
    </main>
  );
}
