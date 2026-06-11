import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

export const metadata: Metadata = {
  title: "Developer Portal",
  description:
    "Programmatic access to the digital afterlife. Query the Graveyard API for archived platform data, timelines, and tributes.",
};

type HttpMethod = "GET" | "POST";

interface EndpointDefinition {
  readonly method: HttpMethod;
  readonly path: string;
  readonly description: string;
}

const ENDPOINTS: readonly EndpointDefinition[] = [
  {
    method: "GET",
    path: "/api/relics",
    description: "List every archived platform with pagination and category filters.",
  },
  {
    method: "GET",
    path: "/api/relics/{slug}",
    description: "Fetch a single relic's full memorial record, including epitaph and metadata.",
  },
  {
    method: "GET",
    path: "/api/timeline",
    description: "Retrieve the chronological extinction timeline as structured event data.",
  },
  {
    method: "POST",
    path: "/api/tributes",
    description: "Submit a soul vote or tribute message for a memorial entry.",
  },
];

const METHOD_STYLES: Record<HttpMethod, string> = {
  GET: "border-ghost-green/30 bg-ghost-green/10 text-ghost-green",
  POST: "border-dead-purple/30 bg-dead-purple/10 text-dead-purple-bright",
};

const QUICK_START_EXAMPLE = `# Authenticate and fetch a single relic
curl -X GET "https://api.internet-graveyard.dev/api/relics/orkut" \\
  -H "Authorization: Bearer gy_live_••••••••••••aF3k" \\
  -H "Accept: application/json"

# Response 200 OK
{
  "slug": "orkut",
  "name": "Orkut",
  "category": "SOCIAL",
  "status": "dead",
  "period": "2004 — 2014",
  "cause": "Acquired and discontinued by Google",
  "votes": 18204
}`;

/**
 * Developer Portal landing page: introduces the (fictional) Graveyard API
 * with a hero, an endpoint reference grid, and a quick-start curl example.
 */
export default function DevelopersPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        {/* Hero */}
        <span className="mb-4 block font-mono text-label-mono uppercase tracking-[0.4em] text-ghost-green/60">
          PROTOCOL: GRAVEYARD_API_V1
        </span>
        <h1
          data-text="BUILD_ON_THE_VOID"
          className="glitch-text mb-8 max-w-4xl font-display text-headline-lg uppercase leading-[0.95] tracking-tighter text-on-surface md:text-display-lg"
        >
          BUILD_ON_THE <em className="text-ghost-green-bright italic">_VOID</em>
        </h1>
        <p className="mb-16 max-w-2xl font-body text-body-lg text-on-surface-variant opacity-80">
          Query the resting places of the platforms the internet has lost. The Graveyard API
          exposes structured access to every memorial, epitaph, timeline event, and community
          tribute in the archive &mdash; so you can build your own monuments to digital decay.
        </p>

        {/* Endpoint grid */}
        <div className="mb-24">
          <h2 className="mb-8 font-mono text-label-caps uppercase tracking-widest text-on-surface-variant">
            Key Endpoints
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {ENDPOINTS.map((endpoint) => (
              <GlassCard key={`${endpoint.method}-${endpoint.path}`} className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`border px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${METHOD_STYLES[endpoint.method]}`}
                  >
                    {endpoint.method}
                  </span>
                  <code className="font-mono text-body-md text-on-surface">{endpoint.path}</code>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">{endpoint.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Quick start */}
        <div className="mb-24">
          <h2 className="mb-8 font-mono text-label-caps uppercase tracking-widest text-on-surface-variant">
            Quick Start
          </h2>
          <pre className="overflow-x-auto border-t border-ghost-green/20 bg-surface-lowest p-6 font-mono text-label-mono leading-relaxed text-on-surface-variant">
            <code>{QUICK_START_EXAMPLE}</code>
          </pre>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-start gap-6 border-t border-outline-variant pt-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="mb-2 font-display text-headline-md text-on-surface">Ready to authenticate?</h2>
            <p className="max-w-xl font-body text-body-md text-on-surface-variant">
              Generate, reveal, and revoke API keys from the Graveyard API Vault. Every key is
              scoped to your archive access tier.
            </p>
          </div>
          <Button href="/developers/api-vault">MANAGE_API_KEYS</Button>
        </div>

        <p className="mt-12 font-mono text-label-mono text-on-surface-variant opacity-50">
          Looking for the full reference?{" "}
          <Link href="/developers/api-vault" className="text-ghost-green hover:text-ghost-green-bright focus-ghost">
            Visit the API Vault
          </Link>{" "}
          to manage credentials.
        </p>
      </div>
    </section>
  );
}
