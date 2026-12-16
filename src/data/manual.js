/* The manual text, one chunk per locale, so a visitor only downloads their own.
   The router loads it before the manual page renders (see router.js). */

const loaders = {
  en: () => import("./manualEn.js"),
  de: () => import("./manualDe.js"),
  zht: () => import("./manualZht.js"),
}

const loaded = new Map()

export const loadedManual = (locale) => loaded.get(locale)

export const loadManual = async (locale) => {
  if (!loaded.has(locale)) loaded.set(locale, (await loaders[locale]()).default)
  return loaded.get(locale)
}
