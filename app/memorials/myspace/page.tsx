import type { Metadata } from "next";
import { MySpaceMemorial } from "./MySpaceMemorial";

export const metadata: Metadata = {
  title: "MySpace",
  description:
    "Entry #008-X: MySpace (2003–2011), the Top 8 and the autoplay anthem — sold, redesigned, and quietly emptied of everyone who mattered.",
};

export default function MySpacePage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <MySpaceMemorial />
      </div>
    </section>
  );
}
