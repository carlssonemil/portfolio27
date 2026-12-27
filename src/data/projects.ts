import type { ImageMetadata } from 'astro'
import benchwarm from '../assets/icons/benchwarm.svg?url'
import blabber from '../assets/icons/blabber.svg?url'
import interstellar from '../assets/icons/interstellar.webp?url'
import jsonViewer from '../assets/icons/json-viewer.svg?url'
import nebula from '../assets/icons/nebula.webp?url'
import orion from '../assets/icons/orion.webp?url'
import quotes from '../assets/icons/quotes.svg?url'

/** Screenshots live in src/assets/screens as <name>-light.png and <name>-dark.png */
const files = import.meta.glob<ImageMetadata>('../assets/screens/*.png', {
  eager: true,
  import: 'default',
})

export type Screen = { light: ImageMetadata; dark: ImageMetadata }

const screen = (name: string): Screen => {
  const light = files[`../assets/screens/${name}-light.png`]
  const dark = files[`../assets/screens/${name}-dark.png`]
  if (!light || !dark) throw new Error(`Missing light or dark screenshot for "${name}"`)
  return { light, dark }
}

/** The first app gets the full width. The other two share the row below, where the last one gets two
 * thirds on big screens. An app has phone screenshots, or a window for one that is best on a big screen. */
export const highlighted: {
  name: string
  description: string
  url: string
  /** The text is white, unless the light colour needs another */
  color: { light: string; dark: string; lightText?: string }
  screens?: Screen[]
  window?: { full: Screen; closeUp: Screen }
}[] = [
  {
    name: 'Kvitt',
    description: 'Split bills and track shared expenses with friends.',
    url: 'https://kvitt.emca.app/',
    color: { light: '#0b6b45', dark: '#0f3b2a' },
    screens: [screen('kvitt-stats'), screen('kvitt-group')],
  },
  {
    name: 'Stark',
    description: 'Workout tracker for logging sets and beating your bests.',
    url: 'https://stark.emca.app/',
    color: { light: '#c81e2e', dark: '#45151c' },
    screens: [screen('stark-progress')],
  },
  {
    name: 'Ledig',
    description: 'Plan your vacation and see how many days you have left.',
    url: 'https://ledig.emca.app/',
    color: { light: '#ffce2b', dark: '#3b2f08', lightText: '#2e2600' },
    window: { full: screen('ledig-calendar'), closeUp: screen('ledig-closeup') },
  },
]

/** Newest first. The year is when the project was started, usually its first commit.
 * Descriptions over about 38 characters need a short version, to fit one line on phones. */
export const others: {
  name: string
  description: string
  short?: string
  url: string
  icon: string
  year: number
}[] = [
  {
    name: 'Benchwarm',
    description: 'Weighted spin-the-wheel lineup picker for game teams.',
    short: 'Lineup picker for game teams.',
    url: 'https://benchwarm.emca.app/',
    icon: benchwarm,
    year: 2026,
  },
  {
    name: 'JSON Viewer',
    description: 'Formats JSON into a readable tree.',
    url: 'https://json.emca.app/',
    icon: jsonViewer,
    year: 2025,
  },
  {
    name: 'Nebula',
    description: 'Camo tracker for Call of Duty: Black Ops 6.',
    short: 'Camo tracker for Black Ops 6.',
    url: 'https://nebula.emca.app/',
    icon: nebula,
    year: 2024,
  },
  {
    name: 'Interstellar',
    description: 'Camo tracker for Call of Duty: Modern Warfare 3.',
    short: 'Camo tracker for Modern Warfare 3.',
    url: 'https://interstellar.emca.app/',
    icon: interstellar,
    year: 2023,
  },
  {
    name: 'Orion',
    description: 'Camo tracker for Call of Duty: Modern Warfare 2.',
    short: 'Camo tracker for Modern Warfare 2.',
    url: 'https://orion.emca.app/',
    icon: orion,
    year: 2022,
  },
  {
    name: 'Blabber',
    description: 'Anonymous real-time chat.',
    url: 'https://blabber.vercel.app/',
    icon: blabber,
    year: 2020,
  },
  {
    name: 'Quotes API',
    description: 'A free API for inspirational quotes.',
    url: 'https://quotesnewtab.com/api/docs',
    icon: quotes,
    year: 2019,
  },
  {
    name: 'Quotes New Tab',
    description: 'A quote in every new Chrome tab.',
    url: 'https://quotesnewtab.com/',
    icon: quotes,
    // Older than its repo, which is from 2019
    year: 2015,
  },
]
