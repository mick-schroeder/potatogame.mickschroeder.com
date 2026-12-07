// Keep in step with i18n.locales in astro.config.ts and the folders in
// src/pages (one per language other than English)
export const languages = ["en", "ga"] as const
export type Language = (typeof languages)[number]
export const defaultLanguage: Language = "en"

const en = {
  owner: "Mick Schroeder’s",
  tagline: "An emoji merging puzzle",
  description: "A gravity-based emoji merging puzzle for iPhone, iPad and Mac.",
  appStore: "Download on the App Store",
  macAppStore: "Download on the Mac App Store",
  screenshots: "Screenshots",
  screenshotAlts: [
    "The home screen, with the chain of emojis from clover to potato",
    "A level filled with clovers, bananas, peaches, chillies and whales",
    "The list of levels",
    "The emoji collection",
  ],
  howToPlay: "How to play",
  steps: [
    {
      title: "Tilt",
      body: "Tilt your device and gravity moves the emojis.",
    },
    {
      title: "Tap",
      body: "When two or more matching emojis touch, tap to merge them into a bigger one.",
    },
    {
      title: "Potato",
      body: "Keep merging until you make a potato. Leave no emoji behind for a perfect win.",
    },
  ],
  inside: "What’s inside",
  features: [
    { title: "999 free levels", body: "With level packs to buy for more." },
    { title: "99 emojis", body: "Collect them with perfect wins." },
    { title: "Open source", body: "The game’s code is MIT licensed." },
  ],
  gameCode: "Game source code",
  privacy: "Privacy policy",
  terms: "Terms of use",
  siteCode: "Source code",
  code: "Code",
  content: "Content",
  network: "Mick Schroeder's sites",
  language: "Choose language",
  skip: "Skip to content",
}

export type Strings = typeof en

const ga: Strings = {
  owner: "Le Mick Schroeder",
  tagline: "Puzal cumaisc emoji",
  description:
    "Puzal cumaisc emoji bunaithe ar dhomhantarraingt do iPhone, iPad agus Mac.",
  appStore: "Íoslódáil ar an App Store",
  macAppStore: "Íoslódáil ar an Mac App Store",
  screenshots: "Seatanna scáileáin",
  screenshotAlts: [
    "An scáileán baile, leis an slabhra emoji ón tseamróg go dtí an práta",
    "Leibhéal lán le seamróga, bananaí, péitseoga, cillí agus míolta móra",
    "Liosta na leibhéal",
    "An bailiúchán emoji",
  ],
  howToPlay: "Conas imirt",
  steps: [
    {
      title: "Claon",
      body: "Claon do ghléas agus bogann an domhantarraingt na emoji.",
    },
    {
      title: "Tapáil",
      body: "Nuair a theagmhaíonn dhá emoji chomhoiriúnacha nó níos mó lena chéile, tapáil iad chun ceann níos mó a dhéanamh.",
    },
    {
      title: "Práta",
      body: "Lean ort ag cumasc go dtí go ndéanann tú práta. Ná fág emoji ar bith i do dhiaidh chun bua foirfe a fháil.",
    },
  ],
  inside: "Cad atá istigh",
  features: [
    {
      title: "999 leibhéal saor in aisce",
      body: "Agus pacáistí leibhéal le ceannach.",
    },
    { title: "99 emoji", body: "Bailigh iad le buanna foirfe." },
    {
      title: "Foinse oscailte",
      body: "Tá cód an chluiche faoi cheadúnas MIT.",
    },
  ],
  gameCode: "Cód foinse an chluiche",
  privacy: "Polasaí Príobháideachais",
  terms: "Téarmaí Úsáide",
  siteCode: "Cód foinse",
  code: "Cód",
  content: "Ábhar",
  network: "Suíomhanna mick schroeder",
  language: "Roghnaigh teanga",
  skip: "Scipeáil go dtí an príomhábhar",
}

/** The page's language and its strings, from Astro.currentLocale */
export function getStrings(locale: string | undefined) {
  const lang: Language = locale === "ga" ? "ga" : defaultLanguage
  return { lang, t: lang === "ga" ? ga : en }
}
