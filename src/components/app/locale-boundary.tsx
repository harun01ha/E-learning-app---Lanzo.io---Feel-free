import type { ReactNode } from "react";

import { getLocale } from "@/lib/i18n/server";

import { I18nProvider } from "./i18n";

/**
 * Reads the visitor's language and hands it to the client components
 * inside. Reads the request, so it sits inside a <Suspense> boundary.
 */
export async function LocaleBoundary({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  return (
    <I18nProvider locale={locale}>
      {children}
    </I18nProvider>
  );
}
