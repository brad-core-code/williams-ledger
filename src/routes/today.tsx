import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSnow, CloudSun, Sun } from "lucide-react";
import { publicSrc } from "@/components/paper";
import { WeatherBulletins } from "@/components/weather-bulletins";
import { weatherKey } from "@/lib/format";

export const Route = createFileRoute("/today")({
  head: () => ({
    meta: [{ title: "Williams Today" }],
  }),
  component: TodayPage,
});

const sections = [
  { id: "news", label: "News", color: "#1665d8" },
  { id: "sports", label: "Sports", color: "#d31245" },
  { id: "entertainment", label: "Entertainment", color: "#e8770a" },
  { id: "life", label: "Life", color: "#7a3e9d" },
  { id: "money", label: "Money", color: "#0c8a4b" },
  { id: "tech", label: "Tech", color: "#0e8f8a" },
  { id: "travel", label: "Travel", color: "#c2410c" },
  { id: "opinion", label: "Opinion", color: "#141414" },
] as const;

const conditions: Record<string, string> = {
  weatherClear: "Clear",
  weatherMostlyClear: "Partly cloudy",
  weatherCloudy: "Cloudy",
  weatherFog: "Fog",
  weatherDrizzle: "Drizzle",
  weatherRain: "Rain",
  weatherSnow: "Snow",
  weatherShowers: "Showers",
  weatherStorm: "Storms",
};

type Forecast = {
  now: number;
  code: number;
  high: number;
  low: number;
  hours: { time: string; temp: number }[];
};

function Mark({ code, size = 18 }: { code: number; size?: number }) {
  if (code === 0) return <Sun size={size} />;
  if (code <= 2) return <CloudSun size={size} />;
  if (code === 45 || code === 48) return <CloudFog size={size} />;
  if (code >= 95) return <CloudLightning size={size} />;
  if (code >= 71 && code <= 77) return <CloudSnow size={size} />;
  if (code >= 51) return <CloudRain size={size} />;
  return <Cloud size={size} />;
}

function hourLabel(iso: string) {
  const hour = Number((iso.split("T")[1] ?? "0").slice(0, 2));
  const utc = new Date(Date.UTC(2020, 0, 1, hour));
  return new Intl.DateTimeFormat("en-US", { hour: "numeric", timeZone: "UTC" }).format(utc);
}

function WeatherCard() {
  const [state, setState] = useState<"loading" | "off" | Forecast>("loading");
  useEffect(() => {
    let alive = true;
    const url =
      "https://api.open-meteo.com/v1/forecast?latitude=35.2495&longitude=-112.191&current=temperature_2m,weather_code&hourly=temperature_2m&daily=temperature_2m_max,temperature_2m_min&temperature_unit=fahrenheit&timezone=America/Phoenix&forecast_days=1";
    void fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json();
      })
      .then((data) => {
        if (!alive) return;
        const parts = new Intl.DateTimeFormat("en-CA", {
          timeZone: "America/Phoenix",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          hourCycle: "h23",
        }).formatToParts(new Date());
        const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "00";
        const stamp = `${get("year")}-${get("month")}-${get("day")}T${get("hour")}`;
        const hours = (data.hourly.time as string[])
          .map((time: string, index: number) => ({ time, temp: Math.round(data.hourly.temperature_2m[index]) }))
          .filter((hour) => hour.time.slice(0, 13) >= stamp)
          .slice(0, 6);
        setState({
          now: Math.round(data.current.temperature_2m),
          code: data.current.weather_code,
          high: Math.round(data.daily.temperature_2m_max[0]),
          low: Math.round(data.daily.temperature_2m_min[0]),
          hours,
        });
      })
      .catch(() => {
        if (alive) setState("off");
      });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <aside className="border border-neutral-200 p-4">
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1665d8]">Weather</p>
      <p className="mt-1 text-sm font-semibold">Williams, AZ</p>
      {state === "loading" ? <p className="mt-4 text-4xl font-bold">—</p> : null}
      {state === "off" ? <p className="mt-3 text-sm text-neutral-500">Weather unavailable</p> : null}
      {state !== "loading" && state !== "off" ? (
        <>
          <div className="mt-2 flex items-end gap-3">
            <p className="text-6xl font-bold leading-none tabular-nums">{state.now}°</p>
            <div className="pb-1">
              <p className="flex items-center gap-1.5 text-sm font-semibold">
                <Mark code={state.code} />
                {conditions[weatherKey(state.code)]}
              </p>
              <p className="text-sm text-neutral-500 tabular-nums">
                H {state.high}° · L {state.low}°
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-6 gap-1 border-t border-neutral-200 pt-3 text-center">
            {state.hours.map((hour) => (
              <div key={hour.time}>
                <p className="text-[11px] text-neutral-500">{hourLabel(hour.time)}</p>
                <p className="mt-1 text-sm font-bold tabular-nums">{hour.temp}°</p>
              </div>
            ))}
          </div>
        </>
      ) : null}
    </aside>
  );
}

function Kicker({ color, children }: { color: string; children: string }) {
  return (
    <p className="text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color }}>
      {children}
    </p>
  );
}

function TodayPage() {
  return (
    <main className="today-page min-h-dvh pb-24">
      <header className="border-b border-neutral-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <p className="hidden text-xs font-semibold text-neutral-500 sm:block">Monday, December 7, 2026</p>
          <div className="flex items-center gap-2">
            <span className="h-8 w-8 rounded-full bg-[#1665d8]" aria-hidden="true" />
            <p className="today-mast text-4xl text-neutral-950 sm:text-6xl">WILLIAMS TODAY</p>
          </div>
          <button type="button" className="min-h-11 bg-[#1665d8] px-4 text-sm font-bold text-white">
            Subscribe
          </button>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-2" aria-label="Sections">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="inline-flex min-h-11 shrink-0 items-center border-b-2 border-transparent px-3 text-sm font-bold text-neutral-900 hover:border-current"
              style={{ borderColor: "transparent" }}
            >
              <span className="border-b-2 pb-0.5" style={{ borderColor: section.color }}>
                {section.label}
              </span>
            </a>
          ))}
        </nav>
      </header>

      <div className="mx-auto max-w-6xl px-4 pt-6">
        <WeatherBulletins variant="today" />
        <div className="grid gap-6 lg:grid-cols-12">
          <article id="news" className="lg:col-span-8">
            <img src={publicSrc("/photos/today-storm.jpg")} alt="Snow plows on a winter interstate before dawn" className="aspect-[16/9] w-full object-cover" />
            <Kicker color="#1665d8">News</Kicker>
            <h1 className="mt-2 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
              Winter storm shifts east as crews race to reopen the interstate
            </h1>
            <p className="mt-3 text-lg leading-snug text-neutral-600">
              Plows ran through the night. By morning the worst of it was a state away, and the question was which roads would be back before the evening commute.
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">4 min read</p>
          </article>
          <div className="flex flex-col gap-4 lg:col-span-4">
            <WeatherCard />
            <div className="border border-neutral-200 p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em]">Trending</p>
              <ol className="mt-2 divide-y divide-neutral-200">
                {[
                  "The highway that closed and the towns that stayed open",
                  "Holiday lists got shorter. The receipts did too.",
                  "A Tuesday gym is carrying a season",
                  "What a quieter phone actually changes",
                ].map((item, index) => (
                  <li key={item} className="flex gap-3 py-3">
                    <span className="text-2xl font-bold leading-none text-[#1665d8]">{index + 1}</span>
                    <span className="font-bold leading-snug">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 border-t border-neutral-200 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["News", "#1665d8", "Governors ask for a faster read on the next band of snow", "/photos/today-city.jpg"],
            ["Sports", "#d31245", "A short bench keeps a season alive on a Tuesday night", "/photos/today-hoops.jpg"],
            ["Money", "#0c8a4b", "Shoppers bought food. They skipped the rest of the list.", "/photos/today-market.jpg"],
            ["Life", "#7a3e9d", "The weeknight dinner people actually cook twice", "/photos/market.jpg"],
          ].map(([section, color, title, image]) => (
            <article key={title}>
              <img src={publicSrc(image)} alt="" className="aspect-[3/2] w-full object-cover" />
              <div className="mt-2">
                <Kicker color={color}>{section}</Kicker>
                <h2 className="mt-1 text-xl font-bold leading-tight">{title}</h2>
              </div>
            </article>
          ))}
        </div>

        <section id="sports" className="mt-10 border-t-4 pt-4" style={{ borderColor: "#d31245" }}>
          <Kicker color="#d31245">Sports</Kicker>
          <div className="mt-3 grid gap-6 lg:grid-cols-12">
            <img src={publicSrc("/photos/today-hoops.jpg")} alt="A college basketball game under arena lights" className="aspect-[3/2] w-full object-cover lg:col-span-7" />
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-bold leading-tight">December is deciding the conference, one road game at a time</h2>
              <p className="mt-3 text-neutral-600">
                Nobody is printing banners yet. The teams still standing are the ones that can win on a Tuesday in a building that is half empty.
              </p>
              <ul className="mt-4 divide-y divide-neutral-200 text-sm font-bold">
                <li className="py-3">Late rally keeps a home streak intact</li>
                <li className="py-3">The freshman who stopped turning the ball over</li>
                <li className="py-3">What the standings look like if tonight goes sideways</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="mt-10 grid gap-8 border-t border-neutral-200 pt-6 lg:grid-cols-3">
          <section id="money">
            <Kicker color="#0c8a4b">Money</Kicker>
            <h2 className="mt-2 text-2xl font-bold leading-tight">Holiday spending cooled, and the stores felt it in the aisles first</h2>
            <p className="mt-2 text-sm text-neutral-600">Carts were full of groceries and light on everything else. Managers noticed before the quarterly notes did.</p>
          </section>
          <section id="tech">
            <Kicker color="#0e8f8a">Tech</Kicker>
            <h2 className="mt-2 text-2xl font-bold leading-tight">Phones got quieter this year. The apps did not.</h2>
            <p className="mt-2 text-sm text-neutral-600">People turned the alerts off. The companies answered with more of them, just dressed as reminders.</p>
          </section>
          <section id="life">
            <Kicker color="#7a3e9d">Life</Kicker>
            <h2 className="mt-2 text-2xl font-bold leading-tight">A simpler table is the one people set again on Thursday</h2>
            <p className="mt-2 text-sm text-neutral-600">The recipes that survive December are the ones that do not need a second trip to the store.</p>
          </section>
        </div>

        <div className="mt-10 grid gap-8 border-t border-neutral-200 pt-6 lg:grid-cols-2">
          <section id="entertainment">
            <img src={publicSrc("/photos/today-city.jpg")} alt="A rainy downtown street at night" className="aspect-[16/9] w-full object-cover" />
            <div className="mt-2">
              <Kicker color="#e8770a">Entertainment</Kicker>
              <h2 className="mt-1 text-2xl font-bold leading-tight">The holiday movie everyone is arguing about is not the one in the ads</h2>
            </div>
          </section>
          <section id="travel">
            <img src={publicSrc("/photos/forest.jpg")} alt="A pine forest road in winter light" className="aspect-[16/9] w-full object-cover" />
            <div className="mt-2">
              <Kicker color="#c2410c">Travel</Kicker>
              <h2 className="mt-1 text-2xl font-bold leading-tight">The stop an hour from the canyon is staying open later than it used to</h2>
            </div>
          </section>
        </div>

        <section id="opinion" className="mt-10 border-t-4 border-neutral-950 pt-4">
          <Kicker color="#141414">Opinion</Kicker>
          <h2 className="mt-2 max-w-3xl text-3xl font-bold leading-tight">A front page is a promise about what mattered today</h2>
          <p className="mt-3 max-w-3xl text-neutral-600">
            The national paper can shout. The town paper has to be right about the street. Both of them fail the same way: when the lead is whatever was easiest to post.
          </p>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">The Editorial Board</p>
        </section>
      </div>

      <footer className="mt-12 border-t border-neutral-200">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-neutral-500">
          <p className="today-mast text-3xl text-neutral-950">WILLIAMS TODAY</p>
          <p>Williams, Arizona. A specimen front for preview.</p>
        </div>
      </footer>
    </main>
  );
}
