import type { Metadata } from "next";
import { PingMemorial } from "./PingMemorial";

export const metadata: Metadata = {
  title: "Ping",
  description:
    "Entry #036-X: Ping (2010–2012), Apple's iTunes-bundled music social network — never integrated with Facebook, never found an audience.",
};

export default function PingPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <PingMemorial />
      </div>
    </section>
  );
}
