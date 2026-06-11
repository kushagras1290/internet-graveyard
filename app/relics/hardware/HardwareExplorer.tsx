"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { Chip } from "@/components/ui/Chip";
import { HeartIcon, BoltIcon, SkullIcon, TerminalIcon, VolumeIcon } from "@/components/ui/icons";

type HardwareCategory = "AUDIO" | "MOBILE" | "WEARABLE" | "TABLET" | "EXPERIMENTAL";

type CategoryFilter = "ALL" | HardwareCategory;

interface HardwareRelic {
  readonly hexId: string;
  readonly name: string;
  readonly discontinued: string;
  readonly category: HardwareCategory;
  readonly causeOfDeath: string;
  readonly epitaph: string;
  readonly imageUrl?: string;
}

const CATEGORY_FILTERS: readonly CategoryFilter[] = [
  "ALL",
  "AUDIO",
  "MOBILE",
  "WEARABLE",
  "TABLET",
  "EXPERIMENTAL",
];

const CATEGORY_ICONS: Record<HardwareCategory, typeof BoltIcon> = {
  AUDIO: VolumeIcon,
  MOBILE: TerminalIcon,
  WEARABLE: BoltIcon,
  TABLET: TerminalIcon,
  EXPERIMENTAL: SkullIcon,
};

const HARDWARE_RELICS: readonly HardwareRelic[] = [
  {
    hexId: "0x2001_IPOD",
    name: "iPod Classic",
    discontinued: "Discontinued: 2014",
    category: "AUDIO",
    causeOfDeath: "Cloud Service Shutdown",
    epitaph:
      "A click wheel, a spinning hard drive, and 10,000 songs in your pocket. iTunes sync still half-works; the Music Store that justified buying it does not.",
  },
  {
    hexId: "0x2003_BBRY",
    name: "BlackBerry Bold",
    discontinued: "Discontinued: 2016",
    category: "MOBILE",
    causeOfDeath: "BBM Server Decommission",
    epitaph:
      "The keyboard executives wept for. BlackBerry Messenger kept the corpse twitching for years after the hardware stopped shipping, until the servers finally went dark too.",
  },
  {
    hexId: "0x1996_PALM",
    name: "Palm Pilot",
    discontinued: "Discontinued: 2011",
    category: "MOBILE",
    causeOfDeath: "Sync Service Sunset",
    epitaph:
      "HotSync cradle, stylus, and a calendar that never left the device. Outlasted three corporate owners before Palm's cloud sync was finally switched off for good.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAkYs8FU9R6Uz20k9ww-B47hxUJbbfqcV3MzqcRnQgdGfa7O-xVMHJFbX0vvI9VKPKMCa2o07nWNGqTQdyx3CmgZX_F7uoVhcVyZ05GillkcjDL4_7pCCZyqchuhDtO2pd_YzK9vnVNBwsqwN_cYfipWSwZbixs2b05AXauAXNrNG-qfJHy-6-HPkxrROJdGIZMh1bLDf5xwWwTjSJbth3Rqr_MinZwkp1P4vrsf789UAsxZao29btH022ETG2TbSdTbS7cQ6uKVwPT",
  },
  {
    hexId: "0x2003_NGAGE",
    name: "Nokia N-Gage",
    discontinued: "Discontinued: 2005",
    category: "MOBILE",
    causeOfDeath: "Multiplayer Service Closure",
    epitaph:
      "A phone shaped like a taco that you held sideways to talk on. Its online multiplayer service, N-Gage Arena, was quietly shuttered, leaving every cartridge a single-player relic.",
  },
  {
    hexId: "0x2006_ZUNE",
    name: "Zune HD",
    discontinued: "Discontinued: 2011",
    category: "AUDIO",
    causeOfDeath: "Marketplace Shutdown",
    epitaph:
      "Brown, beautiful, and arguably better than the iPod it was chasing. The Zune Marketplace closed in 2012, turning every device into a very nice paperweight with a Wi-Fi chip.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBU0fuLwgmpBLDlYtTi7sSugSBcwOC_cZ5NVNImxWlAd6A3XId6XifEe4bwZOqjMk2eURwuVCGlXd2nDw4ElyPqJzC89Q0VfdlZPHtUwVbygMxKDs4F7YkPK74ZfLdteTKc135VUyfx8WXT-0KbnYs-bZV_mOfhbxUKc-YC_12mtn9qNQx6a-Hgbp9viUe-oJA4seaweDXOOxXy0-KNAAY5Vvd7SNAInH8pW3LQBzwpv9rlnxG-2gFwfn9daiJI4cEbP_DlOsDrcgPD",
  },
  {
    hexId: "0x2006_FLIP",
    name: "Flip Camera",
    discontinued: "Discontinued: 2011",
    category: "EXPERIMENTAL",
    causeOfDeath: "Manufacturer Discontinuation",
    epitaph:
      "A camcorder that did exactly one thing perfectly: record video and plug into USB. Cisco bought the company, killed it within a year, and smartphones did the rest.",
  },
  {
    hexId: "0x2012_NEXQ",
    name: "Google Nexus Q",
    discontinued: "Discontinued: 2012",
    category: "EXPERIMENTAL",
    causeOfDeath: "Cancelled Before Launch",
    epitaph:
      "A $300 glowing orb that streamed media from your phone. Pulled from sale before it ever shipped; the few units that escaped became the rarest paperweights in tech.",
  },
  {
    hexId: "0x2014_FIRE",
    name: "Amazon Fire Phone",
    discontinued: "Discontinued: 2015",
    category: "MOBILE",
    causeOfDeath: "App Ecosystem Collapse",
    epitaph:
      "Dynamic Perspective 3D effects and a dedicated 'Firefly' button for scanning products to buy on Amazon. The Appstore behind it withered, and so did every unit still in a drawer.",
  },
  {
    hexId: "0x2013_GLAS",
    name: "Google Glass (Explorer Ed.)",
    discontinued: "Discontinued: 2015",
    category: "WEARABLE",
    causeOfDeath: "Social Rejection / API Sunset",
    epitaph:
      "Titanium frame, a prism display, and a permanently-on camera that turned its wearers into social pariahs. The Explorer Program ended, and the companion services followed it into the ground.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB2oK43nxl4sdeOEz9Y9hWUEPspBfR7pLgGqWPuvF_m41Vs1pcsJyea45lY7Egm42ycu5-f3nSzo_ciPMXC8bbQKJQsCH7V8xp5J87PGcFMuY05i1K8UfJkzLZdPa-LfYD5WrtZW1576i_rfDaaoi0Z9UBYYT5Hs-jVlRzy3cobB3MhJVAvkKdJSerJBG011tkDXVmwtFHthmcNL7JjKVp6WAd0qZgOLQjhlUtZfBPbfulk3e-KFPJrgQME26VyG-qflPxptAyFznR6",
  },
  {
    hexId: "0x2012_PEBL",
    name: "Pebble Smartwatch",
    discontinued: "Discontinued: 2016",
    category: "WEARABLE",
    causeOfDeath: "Acquisition & App Store Closure",
    epitaph:
      "Seven-day battery life and an open API beloved by developers. Fitbit acquired the assets, killed the hardware, and shut the app store — bricking every watch's third-party future.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAkYs8FU9R6Uz20k9ww-B47hxUJbbfqcV3MzqcRnQgdGfa7O-xVMHJFbX0vvI9VKPKMCa2o07nWNGqTQdyx3CmgZX_F7uoVhcVyZ05GillkcjDL4_7pCCZyqchuhDtO2pd_YzK9vnVNBwsqwN_cYfipWSwZbixs2b05AXauAXNrNG-qfJHy-6-HPkxrROJdGIZMh1bLDf5xwWwTjSJbth3Rqr_MinZwkp1P4vrsf789UAsxZao29btH022ETG2TbSdTbS7cQ6uKVwPT",
  },
  {
    hexId: "0x2011_TPAD",
    name: "HP TouchPad",
    discontinued: "Discontinued: 2011",
    category: "TABLET",
    causeOfDeath: "49-Day Fire Sale",
    epitaph:
      "WebOS in a slab. HP discontinued it 49 days after launch, then fire-sold the remaining stock for $99 — turning a flagship tablet into landfill before the cloud services even finished syncing.",
  },
] as const;

/**
 * Filterable grid of dead hardware whose backing software/cloud services
 * shut down. Mirrors the Dot-Com Archive's category-filter pattern; entries
 * with a recovered product photo render via next/image, others render a
 * styled placeholder using the shared icon set.
 */
export function HardwareExplorer() {
  const [category, setCategory] = useState<CategoryFilter>("ALL");

  const filtered = useMemo(() => {
    if (category === "ALL") return HARDWARE_RELICS;
    return HARDWARE_RELICS.filter((relic) => relic.category === category);
  }, [category]);

  return (
    <section className="mx-auto max-w-(--container-max) px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      {/* Category filters */}
      <div className="mb-16 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {CATEGORY_FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setCategory(filter)}
            aria-pressed={category === filter ? "true" : "false"}
            className={cn(
              "border px-4 py-2 font-mono text-label-mono uppercase tracking-widest transition-all duration-300 focus-ghost",
              category === filter
                ? "border-ghost-green bg-ghost-green text-void"
                : "border-outline-variant text-on-surface-variant hover:border-ghost-green/40 hover:text-ghost-green",
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Result count */}
      <p className="mb-8 font-mono text-label-mono uppercase tracking-widest text-on-surface-variant opacity-60">
        {filtered.length === 0
          ? "NO_RELICS_FOUND"
          : `SHOWING ${filtered.length} / ${HARDWARE_RELICS.length} RELICS`}
      </p>

      {/* Relic grid */}
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((relic) => {
          const CategoryIcon = CATEGORY_ICONS[relic.category];
          return (
            <article
              key={relic.hexId}
              className="group relative flex flex-col border border-ghost-green/10 bg-surface/40 backdrop-blur-2xl transition-colors duration-500 hover:border-ghost-green/40"
            >
              <div className="absolute right-4 top-4 z-10 font-mono text-[10px] text-ghost-green/40">
                ID: {relic.hexId}
              </div>

              {/* Visual */}
              {relic.imageUrl ? (
                <div className="relative h-48 w-full overflow-hidden border-b border-outline-variant">
                  <Image
                    src={relic.imageUrl}
                    alt={`${relic.name} product photo`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void/80 to-transparent" />
                </div>
              ) : (
                <div className="flex h-48 w-full items-center justify-center border-b border-outline-variant bg-surface-low">
                  <CategoryIcon className="h-16 w-16 text-ghost-green/20" />
                </div>
              )}

              <div className="flex flex-1 flex-col p-8">
                <div className="mb-12">
                  <span className="font-mono text-label-mono text-ghost-green/60">
                    {relic.discontinued}
                  </span>
                  <h3 className="mt-2 font-display text-headline-md text-ghost-green-bright">
                    {relic.name}
                  </h3>
                </div>
                <p className="mb-12 flex-1 font-body text-body-md text-on-surface-variant">
                  {relic.epitaph}
                </p>
                <div className="flex items-center justify-between">
                  <span className="border border-ghost-green/20 bg-ghost-green/10 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-ghost-green">
                    {relic.category}
                  </span>
                  <Chip status="dead" />
                </div>
                <div className="mt-6 flex items-center gap-2 border-t border-outline-variant pt-4 text-corrupted-red">
                  <HeartIcon className="h-4 w-4 fill-corrupted-red/20" />
                  <span className="font-mono text-[10px] uppercase tracking-wider">
                    Cause of Death: {relic.causeOfDeath}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="border border-outline-variant bg-surface/40 p-12 text-center">
          <p className="font-mono text-label-mono uppercase tracking-widest text-on-surface-variant opacity-60">
            NO_MATCHING_RELICS — adjust your category filter.
          </p>
        </div>
      )}

      {/* View all CTA */}
      <div className="mt-24 flex justify-center">
        <a
          href="/archive"
          className="group relative overflow-hidden border border-ghost-green px-12 py-4 font-mono text-label-mono uppercase tracking-widest text-ghost-green transition-colors duration-500 focus-ghost"
        >
          <span className="relative z-10 transition-colors duration-500 group-hover:text-void">
            VIEW_FULL_ARCHIVE
          </span>
          <span className="absolute inset-0 -translate-x-full bg-ghost-green transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0" />
        </a>
      </div>
    </section>
  );
}
