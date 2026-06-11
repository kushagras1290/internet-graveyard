import type { Metadata } from "next";
import { ContactTransmission } from "./ContactTransmission";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a transmission to the archivists of The Internet Graveyard. Response ETA: 3-5 business days, or never.",
};

export default function ContactPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <ContactTransmission />
      </div>
    </section>
  );
}
