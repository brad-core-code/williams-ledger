export function readMinutes(parts: string[]) {
  const words = parts.join(" ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatLongDate(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Phoenix",
  }).format(new Date(iso));
}

export function formatShortDate(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    timeZone: "America/Phoenix",
  }).format(new Date(iso));
}

export function formatEventWhen(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/Phoenix",
  }).format(new Date(iso));
}

export function weatherKey(code: number) {
  if (code === 0) return "weatherClear";
  if (code <= 2) return "weatherMostlyClear";
  if (code === 3) return "weatherCloudy";
  if (code === 45 || code === 48) return "weatherFog";
  if (code >= 51 && code <= 57) return "weatherDrizzle";
  if (code >= 71 && code <= 77) return "weatherSnow";
  if (code >= 80 && code <= 82) return "weatherShowers";
  if (code >= 95) return "weatherStorm";
  if (code >= 61) return "weatherRain";
  return "weatherCloudy";
}

export function milesBetween(lat1: number, lng1: number, lat2: number, lng2: number) {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 3958.8 * 2 * Math.asin(Math.min(1, Math.sqrt(a)));
}
