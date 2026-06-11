export type TimelineAccent = "green" | "purple" | "red";

export interface TimelineTag {
  readonly label: string;
  readonly href?: string;
}

export interface TimelineEvent {
  readonly id: string;
  readonly year: string;
  readonly title: string;
  readonly description: string;
  readonly tags: readonly TimelineTag[];
  readonly accent: TimelineAccent;
  readonly status?: string;
}

/**
 * Reverse-chronological "Chronicle of Decay" — major extinction events in
 * internet history, newest first, ending at the dawn of the social web.
 */
export const TIMELINE_EVENTS: readonly TimelineEvent[] = [
  {
    id: "0x2020_QUIBI",
    year: "2020",
    title: "The Quick-Bite Failure",
    description:
      "$1.75 billion, A-list talent, and \"quick bites\" of premium video — all launched into a pandemic where nobody was quick about anything. Six months after launch, the servers went dark and the app icon became a tombstone overnight.",
    tags: [{ label: "Quibi", href: "/memorials/quibi" }],
    accent: "red",
    status: "TERMINATED_T-MINUS_6_MONTHS",
  },
  {
    id: "0x2019_GPLUS",
    year: "2019",
    title: "The Identity Collapse",
    description:
      "Circles, Hangouts, and a forced identity layer nobody asked for. A quietly disclosed API bug exposed profile data for hundreds of thousands of accounts, and Google finally admitted what everyone already knew: nobody was home.",
    tags: [{ label: "Google+", href: "/memorials/google-plus" }],
    accent: "purple",
    status: "DATA_BREACH_DETECTED",
  },
  {
    id: "0x2017_ANONYMITY",
    year: "2017",
    title: "The Anonymity Reckoning",
    description:
      "Two experiments in unfiltered, ephemeral self-expression met their end in the same year. One drowned in campus harassment scandals it could never moderate away; the other was starved of investment by the platform that bought it and let it rot.",
    tags: [
      { label: "Yik Yak", href: "/memorials/yik-yak" },
      { label: "Vine", href: "/memorials/vine" },
    ],
    accent: "green",
    status: "MODERATION_FAILURE",
  },
  {
    id: "0x2015_FLASHPOCALYPSE",
    year: "2015 — 2020",
    title: "The Flash-pocalypse",
    description:
      "The plug was pulled — slowly, then all at once. Millions of interactive artifacts, browser games, and animations turned into grey puzzle-piece icons. An entire generation of independent game design became unplayable overnight.",
    tags: [{ label: "Flash Games", href: "/memorials/flash-games" }],
    accent: "red",
    status: "PLUGIN_NOT_SUPPORTED",
  },
  {
    id: "0x2013_TURNTABLE",
    year: "2013",
    title: "The Audio Underground Falls Silent",
    description:
      "DJ avatars spun real tracks for crowded virtual rooms, and for a moment it felt like the future of social listening. Then the music-licensing invoices arrived, and a community that couldn't pay its way out was forced offline for good.",
    tags: [{ label: "Turntable.fm", href: "/memorials/turntable-fm" }],
    accent: "purple",
    status: "LICENSING_COSTS_EXCEEDED",
  },
  {
    id: "0x2011_EMPIRE",
    year: "2011",
    title: "The Empire Crumbles",
    description:
      "Once the most-visited site in America, sold for a fraction of its peak value and rebuilt from scratch — alienating the millions of profile pages, custom HTML, and autoplay anthems that made it home. Apple's quieter music-social experiment died the same year, never having found an audience.",
    tags: [
      { label: "MySpace", href: "/memorials/myspace" },
      { label: "Ping", href: "/memorials/ping" },
    ],
    accent: "green",
    status: "REDESIGN_TRAUMA",
  },
  {
    id: "0x2004_AWAKENING",
    year: "2004",
    title: "The Social Awakening",
    description:
      "Before the feeds, before the algorithms — two networks taught the world what a \"friend list\" was. One became a cultural phenomenon in Brazil and India that outlived its own parent company's interest. The other invented the social graph, then drowned in the traffic it created.",
    tags: [
      { label: "Orkut", href: "/memorials/orkut" },
      { label: "Friendster", href: "/memorials/friendster" },
    ],
    accent: "purple",
    status: "GENESIS_BLOCK",
  },
] as const;
