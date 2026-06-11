import type { Metadata } from "next";
import { ArchivistSettings } from "./ArchivistSettings";

export const metadata: Metadata = {
  title: "Archivist Settings",
  description:
    "Configure display preferences, your archivist profile, and session controls for The Internet Graveyard.",
};

export default function SettingsPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <div className="mb-12 border-l-4 border-ghost-green py-2 pl-6">
          <h1 className="font-mono text-label-mono uppercase tracking-widest text-ghost-green">
            ARCHIVIST_SETTINGS // SESSION_0x4F2A
          </h1>
          <p className="mt-2 max-w-2xl font-mono text-on-surface-variant">
            &gt; Configure how the void is rendered for you. Changes apply to this session only — nothing
            is transmitted to the archive.
          </p>
        </div>
        <div className="max-w-3xl">
          <ArchivistSettings />
        </div>
      </div>
    </section>
  );
}
