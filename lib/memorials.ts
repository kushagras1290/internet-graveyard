import type { ChipStatus } from "@/components/ui/Chip";

export type MemorialCategory = "SOCIAL" | "VIDEO" | "AUDIO" | "GAMES" | "MOBILE" | "MESSAGING";

export interface Memorial {
  readonly slug: string;
  readonly href: string;
  readonly hexId: string;
  readonly name: string;
  readonly period: string;
  readonly category: MemorialCategory;
  readonly cause: string;
  readonly epitaph: string;
  readonly votes: number;
  readonly status: Extract<ChipStatus, "dead" | "stale" | "lost">;
}

/**
 * Canonical platform data shared across the Tombstone Archive, Timeline,
 * and individual memorial pages so dates, vote counts, and epitaphs stay
 * consistent site-wide.
 */
export const MEMORIALS: readonly Memorial[] = [
  {
    slug: "orkut",
    href: "/memorials/orkut",
    hexId: "0x004_ORKUT",
    name: "Orkut",
    period: "2004 — 2014",
    category: "SOCIAL",
    cause: "SHUTDOWN_BY_OWNER",
    epitaph:
      "Google's first social network, beloved in Brazil and India long after Silicon Valley moved on. Sunset to make room for Google+.",
    votes: 184_000,
    status: "dead",
  },
  {
    slug: "myspace",
    href: "/memorials/myspace",
    hexId: "0x008_MYSPC",
    name: "MySpace",
    period: "2003 — 2011",
    category: "SOCIAL",
    cause: "ACQUISITION_REDESIGN",
    epitaph:
      "Top 8 friends, autoplay anthems, and HTML profile pages gone feral. Sold, rebuilt, and quietly emptied of everyone who mattered.",
    votes: 512_000,
    status: "dead",
  },
  {
    slug: "friendster",
    href: "/memorials/friendster",
    hexId: "0x012_FRNDS",
    name: "Friendster",
    period: "2002 — 2015",
    category: "SOCIAL",
    cause: "PIVOT_FAILURE",
    epitaph:
      "The original social network. Outgrew its own servers, lost its users to MySpace, and spent its final years as a gaming site no one asked for.",
    votes: 97_000,
    status: "lost",
  },
  {
    slug: "vine",
    href: "/memorials/vine",
    hexId: "0x017_VINE6",
    name: "Vine",
    period: "2013 — 2017",
    category: "VIDEO",
    cause: "ACQUISITION_NEGLECT",
    epitaph:
      "Six-second loops that defined a generation of comedy. Bought by Twitter, starved of investment, and shuttered while its creators moved on.",
    votes: 731_000,
    status: "dead",
  },
  {
    slug: "google-plus",
    href: "/memorials/google-plus",
    hexId: "0x021_GPLUS",
    name: "Google+",
    period: "2011 — 2019",
    category: "SOCIAL",
    cause: "DATA_BREACH",
    epitaph:
      "Circles, Hangouts, and a forced identity layer nobody wanted. A 2018 API bug was the final push into the void.",
    votes: 64_000,
    status: "dead",
  },
  {
    slug: "yik-yak",
    href: "/memorials/yik-yak",
    hexId: "0x026_YIKYK",
    name: "Yik Yak",
    period: "2013 — 2017",
    category: "SOCIAL",
    cause: "TOXIC_ANONYMITY",
    epitaph:
      "Anonymous, hyperlocal, and chaotic. Campus-wide bullying scandals and a failed pivot to real names ended the experiment.",
    votes: 142_000,
    status: "dead",
  },
  {
    slug: "meerkat",
    href: "/memorials/meerkat",
    hexId: "0x031_MEERK",
    name: "Meerkat",
    period: "2015 — 2016",
    category: "VIDEO",
    cause: "PLATFORM_WAR",
    epitaph:
      "Won SXSW, invented mobile live-streaming hype, and lost the war to Twitter's Periscope within a single product cycle.",
    votes: 38_000,
    status: "lost",
  },
  {
    slug: "ping",
    href: "/memorials/ping",
    hexId: "0x036_APING",
    name: "Ping",
    period: "2010 — 2012",
    category: "SOCIAL",
    cause: "LOW_ADOPTION",
    epitaph:
      "Apple's attempt at a music social network, bundled into iTunes. Never integrated with Facebook, never found an audience.",
    votes: 21_000,
    status: "lost",
  },
  {
    slug: "quibi",
    href: "/memorials/quibi",
    hexId: "0x042_QUIBI",
    name: "Quibi",
    period: "2020 — 2020",
    category: "VIDEO",
    cause: "TIMING_AND_FUNDING",
    epitaph:
      "$1.75B, A-list talent, and \"quick bites\" of premium video — launched into a pandemic where nobody was quick about anything.",
    votes: 256_000,
    status: "dead",
  },
  {
    slug: "turntable-fm",
    href: "/memorials/turntable-fm",
    hexId: "0x047_TRNTB",
    name: "Turntable.fm",
    period: "2011 — 2013",
    category: "AUDIO",
    cause: "LICENSING_COSTS",
    epitaph:
      "DJ avatars spinning real tracks in shared rooms. Crushed under music-licensing fees before its community could sustain it.",
    votes: 89_000,
    status: "lost",
  },
  {
    slug: "flash-games",
    href: "/memorials/flash-games",
    hexId: "0x053_FLASH",
    name: "Flash Games",
    period: "1996 — 2020",
    category: "GAMES",
    cause: "TECH_DEPRECATION",
    epitaph:
      "An entire generation of browser games — and an entire genre of game design — went dark when Adobe pulled the plug on Flash Player.",
    votes: 1_900_000,
    status: "dead",
  },
  {
    slug: "mobile-web",
    href: "/memorials/mobile-web",
    hexId: "0x058_WAP01",
    name: "The Mobile Web (WAP Era)",
    period: "1999 — 2008",
    category: "MOBILE",
    cause: "OBSOLETE",
    epitaph:
      "Tiny monochrome screens, painfully slow WAP gateways, and ringtone download portals. Wiped out the moment the iPhone shipped a real browser.",
    votes: 47_000,
    status: "lost",
  },
] as const;

export function getMemorialBySlug(slug: string): Memorial | undefined {
  return MEMORIALS.find((memorial) => memorial.slug === slug);
}
