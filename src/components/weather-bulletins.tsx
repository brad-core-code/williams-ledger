import { useEffect, useState } from "react";
import { useEdition } from "@/i18n/provider";

type AlertItem = { id: string; event: string; headline: string };
type Period = { name: string; temp: string; summary: string; detail: string };

const POINT = "https://api.weather.gov/points/35.2495,-112.191";
const ALERTS = "https://api.weather.gov/alerts/active?point=35.2495,-112.191";

function nws(url: string) {
  return fetch(url, { headers: { Accept: "application/geo+json" } }).then((response) => {
    if (!response.ok) throw new Error(String(response.status));
    return response.json();
  });
}

export function WeatherBulletins({ variant }: { variant: "ledger" | "today" }) {
  const { t } = useEdition();
  const [state, setState] = useState<"loading" | "off" | { alerts: AlertItem[]; periods: Period[] }>("loading");

  useEffect(() => {
    let alive = true;
    void Promise.all([nws(ALERTS), nws(POINT).then((point) => nws(point.properties.forecast))])
      .then(([alerts, forecast]) => {
        if (!alive) return;
        const items = (alerts.features ?? []).slice(0, 3).map((feature: { id?: string; properties?: { event?: string; headline?: string } }) => ({
          id: feature.id ?? feature.properties?.headline ?? "alert",
          event: feature.properties?.event ?? "Weather bulletin",
          headline: feature.properties?.headline ?? "",
        }));
        const periods = (forecast.properties?.periods ?? []).slice(0, 3).map(
          (period: { name: string; temperature: number; temperatureUnit: string; shortForecast: string; detailedForecast: string }) => ({
            name: period.name,
            temp: `${period.temperature}°${period.temperatureUnit}`,
            summary: period.shortForecast,
            detail: period.detailedForecast,
          }),
        );
        setState({ alerts: items, periods });
      })
      .catch(() => {
        if (alive) setState("off");
      });
    return () => {
      alive = false;
    };
  }, []);

  if (state === "loading") {
    return <section className={variant === "ledger" ? "min-h-16 border-b border-ink" : "min-h-16"} aria-hidden="true" />;
  }
  if (state === "off" || state.periods.length === 0) return null;

  if (variant === "today") {
    return (
      <section className="mb-6" aria-label={t("weatherBulletins")}>
        {state.alerts.length > 0 ? (
          <div className="mb-3 bg-[#d31245] px-4 py-3 text-white">
            {state.alerts.map((alert) => (
              <div key={alert.id} className="py-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em]">Bulletin</p>
                <p className="text-lg font-bold leading-tight">{alert.event}</p>
                {alert.headline ? <p className="mt-1 text-sm">{alert.headline}</p> : null}
              </div>
            ))}
          </div>
        ) : (
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-500">{t("weatherNoAlerts")}</p>
        )}
        <div className="grid gap-3 md:grid-cols-3">
          {state.periods.map((period) => (
            <article key={period.name} className="border border-neutral-200 p-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1665d8]">
                {period.name} · {period.temp}
              </p>
              <h2 className="mt-1 text-lg font-bold leading-tight">{period.summary}</h2>
              <p className="mt-2 text-sm leading-snug text-neutral-600">{period.detail}</p>
            </article>
          ))}
        </div>
        <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-neutral-400">{t("weatherSource")} · Williams</p>
      </section>
    );
  }

  return (
    <section className="border-b-4 border-ink py-4" aria-label={t("weatherBulletins")}>
      <h2 className="inline-block bg-ink px-3 py-1.5 font-sans text-xs font-semibold uppercase tracking-widest text-paper">
        {t("weatherBulletins")}
      </h2>
      {state.alerts.length > 0 ? (
        <ul className="mt-3">
          {state.alerts.map((alert) => (
            <li key={alert.id} className="border border-canyon bg-paper-2 px-3 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-canyon">{alert.event}</p>
              {alert.headline ? <p className="mt-1 font-serif text-xl leading-tight">{alert.headline}</p> : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-muted">{t("weatherNoAlerts")}</p>
      )}
      <ul className="mt-2">
        {state.periods.map((period) => (
          <li key={period.name} className="border-t border-rule py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-canyon">
              {period.name}
              <span className="px-2">·</span>
              {period.temp}
            </p>
            <p className="font-serif text-2xl leading-tight">{period.summary}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{period.detail}</p>
          </li>
        ))}
      </ul>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{t("weatherSource")} · Williams</p>
    </section>
  );
}
