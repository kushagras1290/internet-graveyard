import type { Metadata } from "next";
import { ChaosCore } from "./ChaosCore";

export const metadata: Metadata = {
  title: "Chaos Mode",
  description:
    "CHAOS_MODE // ACTIVE. Stability protocols disengaged — corrupted relics are surfacing from the void.",
};

export default function ChaosPage() {
  return <ChaosCore />;
}
