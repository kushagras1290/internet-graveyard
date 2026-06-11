import type { Metadata } from "next";
import { FriendsterMemorial } from "./FriendsterMemorial";

export const metadata: Metadata = {
  title: "Friendster",
  description:
    "Entry #012-X: Friendster (2002–2015), the original social network — outgrew its own servers, lost its users to MySpace, and ended its days as an unloved gaming site.",
};

export default function FriendsterPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <FriendsterMemorial />
      </div>
    </section>
  );
}
