import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { translations, type Dict, type Locale } from "./translations";

type Ctx = { locale: Locale; setLocale: (l: Locale) => void; t: Dict };
const LocaleCtx = createContext<Ctx | null>(null);

const STORAGE_KEY = "xr-locale";

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const stored = typeof window !== "undefined" ? (localStorage.getItem(STORAGE_KEY) as Locale | null) : null;
    if (stored === "en" || stored === "es") setLocaleState(stored);
  }, []);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, l);
  };

  return (
    <LocaleCtx.Provider value={{ locale, setLocale, t: translations[locale] }}>
      {children}
    </LocaleCtx.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleCtx);
  if (!ctx) throw new Error("useLocale must be used inside LocaleProvider");
  return ctx;
}
