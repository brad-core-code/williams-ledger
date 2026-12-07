import { createFileRoute, Link } from "@tanstack/react-router";
import { isSection, sectionLabelKey } from "@/data/edition";
import { Kicker, Photo, SiteFooter, SiteHeader } from "@/components/paper";
import { useEdition } from "@/i18n/provider";
import { formatShortDate } from "@/lib/format";

export const Route = createFileRoute("/section/$section")({
  component: SectionPage,
});

function SectionPage() {
  const { section } = Route.useParams();
  const { t, lang, articles } = useEdition();
  if (!isSection(section)) {
    return (
      <main className="min-h-dvh bg-paper text-ink">
        <SiteHeader variant="compact" />
        <div className="mx-auto max-w-xl px-4 py-16">
          <h1 className="font-serif text-4xl">{t("notFoundTitle")}</h1>
          <Link to="/" className="mt-6 inline-flex min-h-11 items-center text-canyon">
            {t("backFront")}
          </Link>
        </div>
      </main>
    );
  }
  const list = articles.filter((article) => article.section === section);
  return (
    <main className="min-h-dvh bg-paper text-ink">
      <SiteHeader variant="compact" />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="font-serif text-5xl">{t(sectionLabelKey[section])}</h1>
        {list.length === 0 ? <p className="mt-6 text-muted">{t("emptySection")}</p> : null}
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          {list.map((article) => (
            <article key={article.slug} className="border-t border-ink pt-4">
              <Link to="/story/$slug" params={{ slug: article.slug }}>
                {article.image ? <Photo src={article.image} alt={article.imageAlt} /> : null}
                <div className={article.image ? "mt-3" : ""}>
                  <Kicker section={article.section} />
                  <h2 className="mt-1 font-serif text-3xl leading-tight">{article.title}</h2>
                  <p className="mt-2 font-serif text-lg italic">{article.dek}</p>
                  <p className="mt-2 text-sm text-muted">
                    {article.place}
                    <span className="px-2">·</span>
                    {formatShortDate(article.date, lang.intl)}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
