"use client";

import { useApp } from "@/context/AppContext";
import type { Lang } from "@/lib/types";

const langs: { code: Lang; flag: string }[] = [
  { code: "uz", flag: "🇺🇿" },
  { code: "ru", flag: "🇷🇺" },
  { code: "en", flag: "🇬🇧" },
];

export function LanguageSwitcher() {
  const { lang, setLang } = useApp();

  return (
    <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
      {langs.map(({ code, flag }) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          className={`rounded-md px-2 py-1 text-sm transition ${lang === code ? "bg-blue-100 text-blue-700 font-medium" : "hover:bg-slate-50"}`}
          title={code.toUpperCase()}
        >
          {flag}
        </button>
      ))}
    </div>
  );
}
