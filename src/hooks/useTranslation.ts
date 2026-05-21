"use client";

import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";

export function useTranslation() {
  const { lang } = useApp();
  return (key: string) => t(lang, key);
}
