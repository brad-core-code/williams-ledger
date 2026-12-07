import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { places, sectionLabelKey, townCenter } from "@/data/edition";
import { SiteHeader } from "@/components/paper";
import { MapSlot } from "@/components/map-slot";
import { useEdition } from "@/i18n/provider";
import { milesBetween } from "@/lib/format";
import type { MapPoint } from "@/components/town-map";

export const Route = createFileRoute("/map")({
  validateSearch: (search: Record<string, unknown>) => ({
    story: typeof search.story === "string" ? search.story : "",
  }),
  component: MapPage,
});

function MapPage() {
  const { story } = Route.useSearch();
  const { t, articles, placeText } = useEdition();
  const [selected, setSelected] = useState(story);
  const [filter, setFilter] = useState<"all" | "story" | "place">("all");
  const [user, setUser] = useState<{ lat: number; lng: number } | null>(null);
  const [userTick, setUserTick] = useState(0);
  const [geo, setGeo] = useState<"idle" | "loading" | "denied" | "outside" | "here">("idle");
  const [home, setHome] = useState(0);

  const storyPoints: MapPoint[] = articles.map((article) => ({
    id: article.slug,
    kind: "story",
    lat: article.lat,
    lng: article.lng,
    title: article.title,
    detail: article.place,
    kicker: t(sectionLabelKey[article.section]),
    slug: article.slug,
  }));
  const placePoints: MapPoint[] = places.map((place) => {
    const text = placeText(place);
    return { id: place.id, kind: "place", lat: place.lat, lng: place.lng, title: text.name, detail: text.detail };
  });
  const visible = useMemo(() => {
    if (filter === "story") return storyPoints;
    if (filter === "place") return placePoints;
    return [...storyPoints, ...placePoints];
  }, [filter, storyPoints, placePoints]);

  function locate() {
    if (!navigator.geolocation) {
      setGeo("denied");
      return;
    }
    setGeo("loading");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const next = { lat: position.coords.latitude, lng: position.coords.longitude };
        setUser(next);
        setUserTick((value) => value + 1);
        setSelected("");
        setGeo(milesBetween(next.lat, next.lng, townCenter.lat, townCenter.lng) > 40 ? "outside" : "here");
      },
      () => setGeo("denied"),
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 },
    );
  }

  const chips = [
    ["all", "mapAll"],
    ["story", "mapStories"],
    ["place", "mapPlaces"],
  ] as const;

  return (
    <main className="map-shell flex h-dvh flex-col overflow-hidden bg-paper text-ink">
      <SiteHeader variant="compact" />
      <div className="grid min-h-0 flex-1 lg:grid-cols-[22rem_1fr]">
        <aside className="order-2 flex min-h-0 flex-col border-t border-rule lg:order-1 lg:border-t-0 lg:border-r">
          <div className="px-4 py-3">
            <h1 className="font-serif text-3xl leading-none">{t("mapTitle")}</h1>
            <p className="mt-2 text-sm text-muted">{t("mapIntro")}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {chips.map(([id, key]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setFilter(id)}
                  className={
                    "min-h-11 px-3 text-sm font-semibold " +
                    (filter === id ? "bg-ink text-paper" : "border border-rule text-ink")
                  }
                >
                  {t(key)}
                </button>
              ))}
              <button type="button" onClick={locate} className="min-h-11 border border-canyon px-3 text-sm font-semibold text-canyon">
                {geo === "loading" ? t("locating") : t("locate")}
              </button>
            </div>
            {geo === "denied" ? <p className="mt-2 text-sm text-canyon">{t("locateDenied")}</p> : null}
            {geo === "outside" ? (
              <p className="mt-2 text-sm text-muted">
                {t("locateOutside")}{" "}
                <button
                  type="button"
                  className="font-semibold text-canyon"
                  onClick={() => {
                    setUser(null);
                    setSelected("");
                    setGeo("idle");
                    setHome((value) => value + 1);
                  }}
                >
                  {t("backToTown")}
                </button>
              </p>
            ) : null}
          </div>
          <ul className="min-h-0 flex-1 overflow-y-auto border-t border-rule pb-16">
            {visible.map((point) => (
              <li key={point.id} id={`pin-${point.id}`} className="border-b border-rule">
                <button
                  type="button"
                  onClick={() => setSelected(point.id)}
                  className={
                    "block w-full px-4 py-3 text-left " + (selected === point.id ? "bg-paper-2" : "bg-paper")
                  }
                >
                  {point.kicker ? (
                    <span className="text-xs font-semibold uppercase tracking-wide text-canyon">{point.kicker}</span>
                  ) : (
                    <span className="text-xs font-semibold uppercase tracking-wide text-muted">{t("mapPlaces")}</span>
                  )}
                  <span className="mt-1 block font-serif text-xl leading-tight">{point.title}</span>
                  <span className="mt-1 block text-sm text-muted">{point.detail}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
        <div className="order-1 h-[46vh] min-h-0 lg:order-2 lg:h-auto">
          <MapSlot
            key={home}
            points={visible}
            selected={selected}
            onSelect={setSelected}
            user={user}
            userTick={userTick}
            userLabel={t("youAreHere")}
            readLabel={t("readStory")}
            scrollWheel
          />
        </div>
      </div>
    </main>
  );
}
