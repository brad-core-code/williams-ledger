import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  articleBySlug,
  articles,
  events,
  places,
  type Article,
  type EventItem,
  type PlacePin,
} from "@/data/edition";
import { enUi } from "@/i18n/en";
import { languageByCode, languages, type Language } from "@/i18n/languages";

export type ArticleView = Article & { authorLabel: string };

type Pack = {
  ui?: Record<string, string>;
  articles?: Record<
    string,
    Partial<Pick<Article, "title" | "dek" | "place" | "caption" | "imageAlt" | "pull">> & {
      body?: string[];
    }
  >;
  events?: Record<string, { title?: string; place?: string }>;
  places?: Record<string, { name?: string; detail?: string }>;
};

const packLoaders = import.meta.glob("./packs/*.json") as Record<string, () => Promise<{ default: Pack }>>;

const scriptFonts: Record<string, string> = {
  ar: "https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@500;700&family=Noto+Sans+Arabic:wght@400;600&display=swap",
  he: "https://fonts.googleapis.com/css2?family=Noto+Serif+Hebrew:wght@500;700&family=Noto+Sans+Hebrew:wght@400;600&display=swap",
  ja: "https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@500;700&family=Noto+Sans+JP:wght@400;600&display=swap",
  ko: "https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@500;700&family=Noto+Sans+KR:wght@400;600&display=swap",
  zh: "https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@500;700&family=Noto+Sans+SC:wght@400;600&display=swap",
  "zh-Hant":
    "https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@500;700&family=Noto+Sans+TC:wght@400;600&display=swap",
  th: "https://fonts.googleapis.com/css2?family=Noto+Serif+Thai:wght@500;700&family=Noto+Sans+Thai:wght@400;600&display=swap",
  hi: "https://fonts.googleapis.com/css2?family=Noto+Serif+Devanagari:wght@500;700&family=Noto+Sans+Devanagari:wght@400;600&display=swap",
};

type I18nValue = {
  lang: Language;
  setLang: (code: string) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  article: (article: Article) => ArticleView;
  articleBySlug: (slug: string) => ArticleView | undefined;
  eventText: (event: EventItem) => { title: string; place: string };
  placeText: (place: PlacePin) => { name: string; detail: string };
  translating: boolean;
};

const I18nContext = createContext<I18nValue | null>(null);

function fill(template: string, vars?: Record<string, string | number>) {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? `{${key}}`));
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [code, setCode] = useState("en");
  const [pack, setPack] = useState<Pack | null>(null);
  const [packCode, setPackCode] = useState("en");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("lang");
    const stored = localStorage.getItem("wl-lang");
    const next = (fromUrl && languageByCode[fromUrl] && fromUrl) || (stored && languageByCode[stored] && stored) || "en";
    if (next !== "en") setCode(next);
  }, []);

  useEffect(() => {
    const language = languageByCode[code] ?? languages[0];
    document.documentElement.lang = language.intl;
    document.documentElement.dir = language.dir;
    const existing = document.getElementById("ledger-script-font");
    const href = scriptFonts[code];
    if (!href) {
      existing?.remove();
      return;
    }
    const link = existing instanceof HTMLLinkElement ? existing : document.createElement("link");
    link.id = "ledger-script-font";
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
  }, [code]);

  useEffect(() => {
    if (code === "en") {
      setPack(null);
      setPackCode("en");
      return;
    }
    const load = packLoaders[`./packs/${code}.json`];
    if (!load) return;
    let alive = true;
    void load().then((mod) => {
      if (!alive) return;
      setPack(mod.default);
      setPackCode(code);
    });
    return () => {
      alive = false;
    };
  }, [code]);

  const value = useMemo<I18nValue>(() => {
    const lang = languageByCode[code] ?? languages[0];
    const active = packCode === code ? pack : null;
    const t = (key: string, vars?: Record<string, string | number>) =>
      fill(active?.ui?.[key] || enUi[key] || key, vars);
    const article = (item: Article): ArticleView => {
      const translated = active?.articles?.[item.slug];
      return {
        ...item,
        title: translated?.title || item.title,
        dek: translated?.dek || item.dek,
        place: translated?.place || item.place,
        caption: translated?.caption || item.caption,
        imageAlt: translated?.imageAlt || item.imageAlt,
        pull: translated?.pull || item.pull,
        body: translated?.body?.length ? translated.body : item.body,
        authorLabel: item.authorKey ? t(item.authorKey) : item.author,
      };
    };
    return {
      lang,
      setLang: (next: string) => {
        if (!languageByCode[next]) return;
        setCode(next);
        localStorage.setItem("wl-lang", next);
        const url = new URL(window.location.href);
        if (next === "en") url.searchParams.delete("lang");
        else url.searchParams.set("lang", next);
        window.history.replaceState(null, "", url.pathname + url.search + url.hash);
      },
      t,
      article,
      articleBySlug: (slug: string) => {
        const item = articleBySlug(slug);
        return item ? article(item) : undefined;
      },
      eventText: (event: EventItem) => ({
        title: active?.events?.[event.id]?.title || event.title,
        place: active?.events?.[event.id]?.place || event.place,
      }),
      placeText: (place: PlacePin) => ({
        name: active?.places?.[place.id]?.name || place.name,
        detail: active?.places?.[place.id]?.detail || place.detail,
      }),
      translating: code !== "en" && packCode !== code,
    };
  }, [code, pack, packCode]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return value;
}

export function useEdition() {
  const i18n = useI18n();
  return {
    ...i18n,
    articles: articles.map(i18n.article),
    events,
    places,
  };
}
