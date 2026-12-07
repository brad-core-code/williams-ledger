import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { sectionLabelKey } from "@/data/edition";
import { Kicker, Photo, SiteFooter, SiteHeader } from "@/components/paper";
import { MapSlot } from "@/components/map-slot";
import { useEdition } from "@/i18n/provider";
import { formatLongDate, readMinutes } from "@/lib/format";
import type { MapPoint } from "@/components/town-map";

export const Route = createFileRoute("/story/$slug")({
  component: StoryPage,
});

function StoryPage() {
  const { slug } = Route.useParams();
  const { t, lang, articleBySlug: viewOf, articles: edition } = useEdition();
  const article = viewOf(slug);

  useEffect(() => {
    if (!article) return;
    document.title = `${article.title} — The Williams Ledger`;
    return () => {
      document.title = "The Williams Ledger";
    };
  }, [article]);

  if (!article) {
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

  const point: MapPoint = {
    id: article.slug,
    kind: "story",
    lat: article.lat,
    lng: article.lng,
    title: article.title,
    detail: article.place,
    kicker: t(sectionLabelKey[article.section]),
    slug: article.slug,
  };
  const related = edition.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <main className="min-h-dvh bg-paper text-ink">
      <SiteHeader variant="compact" />
      <article className="mx-auto max-w-3xl px-4 py-8">
        <Kicker section={article.section} />
        <h1 className="mt-2 font-serif text-4xl leading-tight sm:text-5xl">{article.title}</h1>
        <p className="mt-4 font-serif text-xl italic leading-snug">{article.dek}</p>
        <p className="mt-4 text-sm text-muted">
          {t("by")} {article.authorLabel}
          <span className="px-2">·</span>
          {formatLongDate(article.date, lang.intl)}
          <span className="px-2">·</span>
          {t("minRead", { n: readMinutes(article.body) })}
        </p>
        {lang.code !== "en" ? <p className="mt-2 text-sm text-canyon">{t("translatedNote")}</p> : null}
        {article.image ? (
          <div className="mt-6">
            <Photo src={article.image} alt={article.imageAlt} caption={article.caption} />
          </div>
        ) : null}
        <div className="mt-6 space-y-5 text-lg leading-relaxed">
          {article.body.map((paragraph, index) =>
            article.pull && index === 1 ? (
              <blockquote key={paragraph.slice(0, 24)} className="border-l-2 border-canyon pl-4 font-serif text-2xl italic leading-snug">
                {article.pull}
              </blockquote>
            ) : (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ),
          )}
        </div>
        <section className="mt-10">
          <h2 className="font-serif text-2xl">{t("where")}</h2>
          <p className="mt-1 text-sm text-muted">{article.place}</p>
          <div className="mt-3 h-72 border border-rule">
            <MapSlot
              points={[point]}
              selected={point.id}
              userLabel={t("youAreHere")}
              readLabel={t("readStory")}
              scrollWheel={false}
            />
          </div>
          <Link
            to="/map"
            search={{ story: article.slug }}
            className="mt-3 inline-flex min-h-11 items-center font-semibold text-canyon"
          >
            {t("openMap")}
          </Link>
        </section>
        <section className="mt-10 border-t border-ink pt-6">
          <h2 className="font-serif text-2xl">{t("related")}</h2>
          <ul className="mt-3">
            {related.map((item) => (
              <li key={item.slug} className="border-b border-rule">
                <Link to="/story/$slug" params={{ slug: item.slug }} className="block py-3">
                  <Kicker section={item.section} />
                  <span className="mt-1 block font-serif text-xl leading-tight">{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
      <SiteFooter />
    </main>
  );
}
