export type Locale = "en" | "id" | "ja";

const STORAGE_KEY = "mikinoshibi-lang";

class LangState {
  current = $state<Locale>("en");

  init() {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "id" || saved === "ja") {
      this.current = saved;
    }
    document.documentElement.lang = this.current;
  }

  set(locale: Locale) {
    this.current = locale;
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, locale);
      document.documentElement.lang = locale;
    }
  }
}

export const lang = new LangState();
