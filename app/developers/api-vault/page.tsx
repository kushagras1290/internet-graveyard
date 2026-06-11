import type { Metadata } from "next";
import { ApiVaultConsole } from "./ApiVaultConsole";

export const metadata: Metadata = {
  title: "API Vault",
  description:
    "Manage Graveyard API keys: generate, reveal, and revoke credentials, and monitor your monthly request quota.",
};

export default function ApiVaultPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <span className="mb-4 block font-mono text-label-mono uppercase tracking-[0.4em] text-ghost-green/60">
          PROTOCOL: GRAVEYARD_API_V1
        </span>
        <h1 className="mb-8 max-w-4xl font-display text-headline-lg uppercase leading-[0.95] tracking-tighter text-on-surface md:text-display-lg">
          API <em className="text-ghost-green-bright italic">Vault</em>
        </h1>
        <p className="mb-16 max-w-2xl font-body text-body-lg text-on-surface-variant opacity-80">
          Credentials granting access to the Void. Reveal a key only when necessary &mdash; once
          revoked, a key cannot be resurrected.
        </p>
        <ApiVaultConsole />
      </div>
    </section>
  );
}
