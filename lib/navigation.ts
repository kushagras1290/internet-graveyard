export interface NavLink {
  readonly label: string;
  readonly href: string;
  readonly description?: string;
}

export interface NavGroup {
  readonly title: string;
  readonly links: readonly NavLink[];
}

/**
 * Primary navigation, organized as a mega-menu. Every route in the site
 * (40 pages) is reachable from here or from the footer site index.
 */
export const NAV_GROUPS: readonly NavGroup[] = [
  {
    title: "Archives",
    links: [
      { label: "Tombstone Archive", href: "/archive", description: "Browse every buried platform" },
      { label: "Timeline", href: "/timeline", description: "A history of digital extinction" },
      { label: "Fragment Index", href: "/archive/fragments", description: "Recovered code & asset fragments" },
      { label: "Dot-Com Archive", href: "/archive/dot-com", description: "Relics of the 1995-2001 boom" },
      { label: "Web 2.0 Archive", href: "/archive/web2", description: "The social media era, preserved" },
      { label: "Hardware Relics", href: "/relics/hardware", description: "Devices that died with their software" },
      { label: "Lost Media Hunt", href: "/lost-media", description: "Help recover what's still missing" },
      { label: "Salvage Map", href: "/salvage-map", description: "A map of recoverable digital ruins" },
    ],
  },
  {
    title: "Memorials",
    links: [
      { label: "Orkut", href: "/memorials/orkut" },
      { label: "MySpace", href: "/memorials/myspace" },
      { label: "Friendster", href: "/memorials/friendster" },
      { label: "Vine", href: "/memorials/vine" },
      { label: "Google+", href: "/memorials/google-plus" },
      { label: "Yik Yak", href: "/memorials/yik-yak" },
      { label: "Meerkat", href: "/memorials/meerkat" },
      { label: "Ping", href: "/memorials/ping" },
      { label: "Quibi", href: "/memorials/quibi" },
      { label: "Turntable.fm", href: "/memorials/turntable-fm" },
      { label: "Flash Games", href: "/memorials/flash-games" },
      { label: "Mobile Web", href: "/memorials/mobile-web" },
    ],
  },
  {
    title: "Rituals",
    links: [
      { label: "Obituary Generator", href: "/obituary-generator", description: "Write a eulogy for a dead app" },
      { label: "Eulogy Editor", href: "/obituary-generator/editor" },
      { label: "Obituary Ritual", href: "/rituals/obituary" },
      { label: "GhostMail", href: "/ghostmail", description: "Letters from the deceased" },
      { label: "Chamber of Shadows", href: "/chambers/shadows" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Community Tributes", href: "/community/tributes" },
      { label: "Submission Guide", href: "/submit", description: "Bury your own platform" },
      { label: "Relic Report", href: "/relics/report" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "System",
    links: [
      { label: "Admin Review", href: "/admin/review" },
      { label: "Admin Terminal", href: "/admin/terminal" },
      { label: "System Health", href: "/system/health" },
      { label: "System Logs", href: "/system/logs" },
      { label: "Developer Portal", href: "/developers" },
      { label: "API Vault", href: "/developers/api-vault" },
      { label: "Settings", href: "/settings" },
      { label: "Legal Archive", href: "/legal" },
      { label: "Chaos Mode", href: "/chaos", description: "??? do not click ???" },
    ],
  },
];

export const TERMINAL_ENTRANCE_HREF = "/terminal";

export const FOOTER_LINKS: readonly NavLink[] = [
  { label: "ARCHIVE", href: "/archive" },
  { label: "TIMELINE", href: "/timeline" },
  { label: "SUBMIT", href: "/submit" },
  { label: "CONTACT", href: "/contact" },
  { label: "LEGAL", href: "/legal" },
];
