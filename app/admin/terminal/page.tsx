import type { Metadata } from "next";
import { AdminTerminalConsole } from "./AdminTerminalConsole";

export const metadata: Metadata = {
  title: "Admin Terminal",
  description:
    "GRAVEYARD_OS root-level terminal access. Issue privileged diagnostics: status reports, cache purges, and archive reindexing.",
};

export default function AdminTerminalPage() {
  return (
    <section className="px-(--spacing-margin-mobile) md:px-(--spacing-margin-desktop)">
      <AdminTerminalConsole />
    </section>
  );
}
