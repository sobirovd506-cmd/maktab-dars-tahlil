"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { AppData, Lang, UserSession } from "@/lib/types";
import { loadData, saveData, defaultData } from "@/lib/store";
import { loadSession, saveSession, validateSession } from "@/lib/auth";

interface AppContextValue {
  data: AppData;
  setData: (updater: AppData | ((prev: AppData) => AppData)) => void;
  session: UserSession | null;
  setSession: (s: UserSession | null) => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  hydrated: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

function readLang(): Lang {
  if (typeof window === "undefined") return "uz";
  const saved = localStorage.getItem("maktab_lang") as Lang | null;
  return saved && ["uz", "ru", "en"].includes(saved) ? saved : "uz";
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setDataState] = useState<AppData>(defaultData);
  const [session, setSessionState] = useState<UserSession | null>(null);
  const [lang, setLang] = useState<Lang>("uz");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadData();
    const validSession = validateSession(loadSession(), loaded);
    if (!validSession) saveSession(null);

    queueMicrotask(() => {
      setDataState(loaded);
      setSessionState(validSession);
      setLang(readLang());
      setHydrated(true);
    });
  }, []);

  const setData = useCallback(
    (updater: AppData | ((prev: AppData) => AppData)) => {
      setDataState((prev) => {
        const next = typeof updater === "function" ? updater(prev) : updater;
        saveData(next);
        return next;
      });
    },
    []
  );

  const setSession = useCallback((s: UserSession | null) => {
    setSessionState(s);
    saveSession(s);
  }, []);

  const handleSetLang = useCallback((l: Lang) => {
    setLang(l);
    localStorage.setItem("maktab_lang", l);
  }, []);

  return (
    <AppContext.Provider
      value={{
        data,
        setData,
        session,
        setSession,
        lang,
        setLang: handleSetLang,
        hydrated,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
