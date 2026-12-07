export type Language = {
  code: string;
  google: string;
  native: string;
  name: string;
  dir: "ltr" | "rtl";
  intl: string;
};

export const languages: Language[] = [
  { code: "en", google: "en", native: "English", name: "English", dir: "ltr", intl: "en-US" },
  { code: "es", google: "es", native: "Español", name: "Spanish", dir: "ltr", intl: "es" },
  { code: "fr", google: "fr", native: "Français", name: "French", dir: "ltr", intl: "fr" },
  { code: "de", google: "de", native: "Deutsch", name: "German", dir: "ltr", intl: "de" },
  { code: "it", google: "it", native: "Italiano", name: "Italian", dir: "ltr", intl: "it" },
  { code: "pt", google: "pt", native: "Português", name: "Portuguese", dir: "ltr", intl: "pt" },
  { code: "nl", google: "nl", native: "Nederlands", name: "Dutch", dir: "ltr", intl: "nl" },
  { code: "pl", google: "pl", native: "Polski", name: "Polish", dir: "ltr", intl: "pl" },
  { code: "sv", google: "sv", native: "Svenska", name: "Swedish", dir: "ltr", intl: "sv" },
  { code: "da", google: "da", native: "Dansk", name: "Danish", dir: "ltr", intl: "da" },
  { code: "no", google: "no", native: "Norsk", name: "Norwegian", dir: "ltr", intl: "nb" },
  { code: "fi", google: "fi", native: "Suomi", name: "Finnish", dir: "ltr", intl: "fi" },
  { code: "cs", google: "cs", native: "Čeština", name: "Czech", dir: "ltr", intl: "cs" },
  { code: "el", google: "el", native: "Ελληνικά", name: "Greek", dir: "ltr", intl: "el" },
  { code: "ro", google: "ro", native: "Română", name: "Romanian", dir: "ltr", intl: "ro" },
  { code: "tr", google: "tr", native: "Türkçe", name: "Turkish", dir: "ltr", intl: "tr" },
  { code: "ru", google: "ru", native: "Русский", name: "Russian", dir: "ltr", intl: "ru" },
  { code: "uk", google: "uk", native: "Українська", name: "Ukrainian", dir: "ltr", intl: "uk" },
  { code: "ar", google: "ar", native: "العربية", name: "Arabic", dir: "rtl", intl: "ar" },
  { code: "he", google: "he", native: "עברית", name: "Hebrew", dir: "rtl", intl: "he" },
  { code: "hi", google: "hi", native: "हिन्दी", name: "Hindi", dir: "ltr", intl: "hi" },
  { code: "zh", google: "zh-CN", native: "简体中文", name: "Chinese, Simplified", dir: "ltr", intl: "zh-CN" },
  { code: "zh-Hant", google: "zh-TW", native: "繁體中文", name: "Chinese, Traditional", dir: "ltr", intl: "zh-TW" },
  { code: "ja", google: "ja", native: "日本語", name: "Japanese", dir: "ltr", intl: "ja" },
  { code: "ko", google: "ko", native: "한국어", name: "Korean", dir: "ltr", intl: "ko" },
  { code: "vi", google: "vi", native: "Tiếng Việt", name: "Vietnamese", dir: "ltr", intl: "vi" },
  { code: "th", google: "th", native: "ไทย", name: "Thai", dir: "ltr", intl: "th" },
  { code: "id", google: "id", native: "Bahasa Indonesia", name: "Indonesian", dir: "ltr", intl: "id" },
];

export const languageByCode = Object.fromEntries(languages.map((language) => [language.code, language]));
