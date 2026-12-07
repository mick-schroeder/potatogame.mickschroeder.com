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
  about: "About",
  features: [
    { title: "999 free levels", body: "With level packs to buy for more." },
    { title: "99 emojis", body: "Collect them with perfect wins." },
    { title: "Open source", body: "The game’s code is MIT licensed." },
  ],
  help: "Help",
  helpDescription: "Help with Potato Game, and how to contact us.",
  helpIntro: "Find an answer below, or email us.",
  answers: [
    {
      title: "My level packs are missing",
      body: "Open the Level Pack Store in the game and choose Restore Purchases, signed in with the Apple Account that bought them.",
    },
    {
      title: "How do I tilt on a Mac?",
      body: "Hold an arrow key, or W, A, S or D.",
    },
    {
      title: "Does my progress sync?",
      body: "If you use iCloud, some of it does, such as your emoji collection and potato count. The rest stays on your device.",
    },
    {
      title: "Can I get a refund?",
      body: "Apple handles purchases and refunds. Ask at reportaproblem.apple.com.",
    },
  ],
  gameCode: "Game source code",
  privacy: "Privacy policy",
  terms: "Terms of use",
  siteCode: "Source code",
  code: "Code",
  content: "Content",
  network: "Mick Schroeder's sites",
  navigation: "Main navigation",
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
  about: "Eolas",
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
  help: "Cabhair",
  helpDescription:
    "Cabhair le Potato Game, agus conas teagmháil a dhéanamh linn.",
  helpIntro: "Faigh freagra thíos, nó seol ríomhphost chugainn.",
  answers: [
    {
      title: "Tá mo phacáistí leibhéal ar iarraidh",
      body: "Oscail an Level Pack Store sa chluiche agus roghnaigh Restore Purchases, agus tú sínithe isteach leis an gcuntas Apple a cheannaigh iad.",
    },
    {
      title: "Conas a chlaonaim ar Mac?",
      body: "Coinnigh saigheadeochair síos, nó W, A, S nó D.",
    },
    {
      title: "An sioncrónaítear mo dhul chun cinn?",
      body: "Má úsáideann tú iCloud, sioncrónaítear cuid de, mar shampla do bhailiúchán emoji agus líon do phrátaí. Fanann an chuid eile ar do ghléas.",
    },
    {
      title: "An féidir liom aisíocaíocht a fháil?",
      body: "Is é Apple a láimhseálann ceannacháin agus aisíocaíochtaí. Iarr ceann ag reportaproblem.apple.com.",
    },
  ],
  gameCode: "Cód foinse an chluiche",
  privacy: "Polasaí Príobháideachais",
  terms: "Téarmaí Úsáide",
  siteCode: "Cód foinse",
  code: "Cód",
  content: "Ábhar",
  network: "Suíomhanna mick schroeder",
  navigation: "Príomh-nascleanúint",
  language: "Roghnaigh teanga",
  skip: "Scipeáil go dtí an príomhábhar",
}

/** The page's language and its strings, from Astro.currentLocale */
export function getStrings(locale: string | undefined) {
  const lang: Language = locale === "ga" ? "ga" : defaultLanguage
  return { lang, t: lang === "ga" ? ga : en }
}
