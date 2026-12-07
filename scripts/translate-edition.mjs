import { writeFileSync, mkdirSync, existsSync, readFileSync } from "node:fs";
import { articles, events, places } from "../src/data/edition.ts";
import { enUi } from "../src/i18n/en.ts";
import { languages } from "../src/i18n/languages.ts";

const SEP = "\n<<<#>>>\n";
const outDir = new URL("../src/i18n/packs/", import.meta.url);

function protect(text) {
  return text.replace(/\{(\w+)\}/g, "⟦$1⟧");
}

function restore(text) {
  return text.replace(/⟦(\w+)⟧/g, "{$1}").trim();
}

function collect() {
  const items = [];
  for (const [key, value] of Object.entries(enUi)) {
    items.push({ path: ["ui", key], text: value });
  }
  for (const article of articles) {
    const base = ["articles", article.slug];
    items.push({ path: [...base, "title"], text: article.title });
    items.push({ path: [...base, "dek"], text: article.dek });
    items.push({ path: [...base, "place"], text: article.place });
    if (article.caption) items.push({ path: [...base, "caption"], text: article.caption });
    if (article.imageAlt) items.push({ path: [...base, "imageAlt"], text: article.imageAlt });
    if (article.pull) items.push({ path: [...base, "pull"], text: article.pull });
    article.body.forEach((paragraph, index) => {
      items.push({ path: [...base, "body", String(index)], text: paragraph });
    });
  }
  for (const event of events) {
    items.push({ path: ["events", event.id, "title"], text: event.title });
    items.push({ path: ["events", event.id, "place"], text: event.place });
  }
  for (const place of places) {
    items.push({ path: ["places", place.id, "name"], text: place.name });
    items.push({ path: ["places", place.id, "detail"], text: place.detail });
  }
  return items;
}

function put(root, path, value) {
  let cursor = root;
  for (let i = 0; i < path.length - 1; i += 1) {
    const key = path[i];
    const next = path[i + 1];
    if (cursor[key] == null) cursor[key] = /^\d+$/.test(next) ? [] : {};
    cursor = cursor[key];
  }
  cursor[path[path.length - 1]] = value;
}

async function translateText(text, target) {
  const url =
    "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=" +
    encodeURIComponent(target) +
    "&dt=t&q=" +
    encodeURIComponent(text);
  let lastError = "unknown";
  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(String(response.status));
      const data = await response.json();
      const joined = data[0].map((part) => part[0]).join("");
      if (!joined) throw new Error("empty");
      return joined;
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
      await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)));
    }
  }
  throw new Error(lastError);
}

function chunk(items, limit = 1400) {
  const chunks = [];
  let current = [];
  let size = 0;
  for (const item of items) {
    const length = protect(item.text).length + SEP.length;
    if (current.length && size + length > limit) {
      chunks.push(current);
      current = [];
      size = 0;
    }
    current.push(item);
    size += length;
  }
  if (current.length) chunks.push(current);
  return chunks;
}

async function translateItems(items, target) {
  const translated = new Map();
  const chunks = chunk(items);
  let cursor = 0;
  async function worker() {
    while (cursor < chunks.length) {
      const index = cursor;
      cursor += 1;
      const group = chunks[index];
      const payload = group.map((item) => protect(item.text)).join(SEP);
      let parts;
      try {
        const raw = await translateText(payload, target);
        parts = raw.split(/<<<\s*#\s*>>>/).map((part) => restore(part));
        if (parts.length !== group.length) throw new Error("split " + parts.length + "/" + group.length);
      } catch {
        parts = [];
        for (const item of group) {
          const raw = await translateText(protect(item.text), target);
          parts.push(restore(raw));
        }
      }
      group.forEach((item, itemIndex) => {
        let value = parts[itemIndex] || item.text;
        if (item.text.includes("{n}") && !value.includes("{n}")) value = item.text;
        translated.set(item.path.join("\0"), value);
      });
    }
  }
  await Promise.all(Array.from({ length: 4 }, () => worker()));
  return translated;
}

mkdirSync(outDir, { recursive: true });
const items = collect();
const targets = languages.filter((language) => language.code !== "en");

for (const language of targets) {
  const file = new URL(language.code + ".json", outDir);
  if (existsSync(file)) {
    try {
      const existing = JSON.parse(readFileSync(file, "utf8"));
      if (existing?.ui?.tagline && existing?.articles?.["route-66-weekends"]?.title) {
        console.log("skip", language.code);
        continue;
      }
    } catch {
      /* rewrite */
    }
  }
  console.log("translate", language.code);
  const translated = await translateItems(items, language.google);
  const pack = {};
  for (const item of items) {
    put(pack, item.path, translated.get(item.path.join("\0")) || item.text);
  }
  writeFileSync(file, JSON.stringify(pack));
  console.log("wrote", language.code);
}
