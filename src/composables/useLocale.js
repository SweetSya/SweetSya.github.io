import { ref } from "vue";
import { i18n } from "@/data/i18n.js";

const VALID_LOCALES = ["id", "en"];
const STORAGE_KEY = "lang";

function readInitialLocale() {
  try {
    const saved = globalThis?.localStorage?.getItem(STORAGE_KEY);
    if (VALID_LOCALES.includes(saved)) {
      return saved;
    }
  } catch {
    // Restricted storage environment — fall back safely to default 'id'
  }
  return "id";
}

function persistLocale(lang) {
  try {
    globalThis?.localStorage?.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage write errors in private/restricted browsers
  }
}

const locale = ref(readInitialLocale());

function syncDocumentLang(lang) {
  if (typeof document !== "undefined" && document.documentElement) {
    document.documentElement.lang = lang;
  }
}

syncDocumentLang(locale.value);

export function resetLocaleForTesting() {
  const next = readInitialLocale();
  locale.value = next;
  syncDocumentLang(next);
}

export function useLocale() {
  function setLocale(lang) {
    const normalized = VALID_LOCALES.includes(lang) ? lang : "id";
    locale.value = normalized;
    persistLocale(normalized);
    syncDocumentLang(normalized);
  }

  function toggleLocale() {
    setLocale(locale.value === "id" ? "en" : "id");
  }

  function t(path) {
    const keys = path.split(".");
    let current = i18n[locale.value];
    for (const key of keys) {
      if (current == null || typeof current !== "object") return path;
      current = current[key];
    }
    return current ?? path;
  }

  function pick(localized) {
    if (localized == null || typeof localized !== "object") return localized;
    return localized[locale.value] ?? localized.id ?? localized.en;
  }

  return {
    locale,
    setLocale,
    toggleLocale,
    t,
    pick,
  };
}
