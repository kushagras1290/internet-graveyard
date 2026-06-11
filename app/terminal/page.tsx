import type { Metadata } from "next";
import { TerminalConsole } from "./TerminalConsole";

export const metadata: Metadata = {
  title: "Terminal",
  description:
    "GRAVEYARD_OS terminal access. Issue commands to navigate the archive, summon memorials, or trigger chaos mode.",
};

export default function TerminalPage() {
  return (
    <section className="px-(--spacing-margin-mobile) md:px-(--spacing-margin-desktop)">
      <TerminalConsole />
    </section>
  );
}
