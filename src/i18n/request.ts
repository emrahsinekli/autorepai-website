import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

type Messages = { [key: string]: unknown };

/** Fill keys a translation does not have yet from English, so new copy never renders as a raw key. */
function withFallback(base: Messages, local: Messages): Messages {
  const out: Messages = { ...base };
  for (const [key, value] of Object.entries(local)) {
    const b = base[key];
    out[key] =
      value && typeof value === "object" && !Array.isArray(value) && b && typeof b === "object" && !Array.isArray(b)
        ? withFallback(b as Messages, value as Messages)
        : value;
  }
  return out;
}

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;
  if (!locale || !routing.locales.includes(locale as (typeof routing.locales)[number])) {
    locale = routing.defaultLocale;
  }
  const local = (await import(`../../messages/${locale}.json`)).default as Messages;
  if (locale === "en") {
    return { locale, messages: local };
  }
  const en = (await import("../../messages/en.json")).default as Messages;
  return { locale, messages: withFallback(en, local) };
});
