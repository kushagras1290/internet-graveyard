import type { Metadata } from "next";
import { EulogyEditor } from "./EulogyEditor";

export const metadata: Metadata = {
  title: "Eulogy Editor",
  description:
    "A focused, full-page terminal for drafting the final words of a dead platform — formatting tools, live preview, and archival publishing.",
};

export default function EulogyEditorPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <EulogyEditor />
      </div>
    </section>
  );
}
