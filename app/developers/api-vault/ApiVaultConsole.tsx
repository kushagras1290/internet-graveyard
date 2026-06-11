"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Chip, type ChipStatus } from "@/components/ui/Chip";
import { GlassCard } from "@/components/ui/GlassCard";
import { BoltIcon } from "@/components/ui/icons";

interface ApiKeyRecord {
  readonly id: string;
  readonly name: string;
  readonly fullKey: string;
  readonly createdLabel: string;
  status: ChipStatus;
  revealed: boolean;
}

const HEX_CHARS = "0123456789abcdef";
const KEY_SEED_LENGTH = 32;
const KEY_SUFFIX_VISIBLE = 4;
const KEY_PREFIX = "gy_live_";

const USAGE_CURRENT_REQUESTS = 12_402;
const USAGE_LIMIT_REQUESTS = 50_000;
const USAGE_PERCENT = Math.round((USAGE_CURRENT_REQUESTS / USAGE_LIMIT_REQUESTS) * 100);

/**
 * Deterministically derives a hex-looking string from a numeric seed so the
 * same key index always renders the same fabricated secret (no Math.random
 * dependency for SSR-safe, stable display values).
 */
function deriveHexString(seed: number, length: number): string {
  let state = seed * 2654435761 + 0x9e3779b9;
  let result = "";
  for (let i = 0; i < length; i += 1) {
    state = (state ^ (state << 13)) >>> 0;
    state = (state ^ (state >>> 17)) >>> 0;
    state = (state ^ (state << 5)) >>> 0;
    result += HEX_CHARS[state % HEX_CHARS.length];
  }
  return result;
}

function buildFullKey(seed: number): string {
  return `${KEY_PREFIX}${deriveHexString(seed, KEY_SEED_LENGTH)}`;
}

function maskKey(fullKey: string): string {
  const visibleSuffix = fullKey.slice(-KEY_SUFFIX_VISIBLE);
  return `${KEY_PREFIX}${"•".repeat(12)}${visibleSuffix}`;
}

const INITIAL_KEYS: readonly ApiKeyRecord[] = [
  {
    id: "key-production",
    name: "production",
    fullKey: buildFullKey(1),
    createdLabel: "2024-01-08",
    status: "active",
    revealed: false,
  },
  {
    id: "key-staging",
    name: "staging",
    fullKey: buildFullKey(2),
    createdLabel: "2024-03-22",
    status: "active",
    revealed: false,
  },
  {
    id: "key-ci",
    name: "ci_pipeline",
    fullKey: buildFullKey(3),
    createdLabel: "2024-07-15",
    status: "stale",
    revealed: false,
  },
];

let keySeedCounter = INITIAL_KEYS.length + 1;
let keyIdCounter = INITIAL_KEYS.length + 1;

/**
 * Interactive API key vault: lists fabricated keys with reveal/revoke
 * controls, a "generate new key" action, and a usage/rate-limit summary.
 */
export function ApiVaultConsole() {
  const [keys, setKeys] = useState<readonly ApiKeyRecord[]>(INITIAL_KEYS);

  const toggleReveal = (id: string) => {
    setKeys((prev) =>
      prev.map((key) => (key.id === id ? { ...key, revealed: !key.revealed } : key)),
    );
  };

  const revokeKey = (id: string) => {
    setKeys((prev) =>
      prev.map((key) => (key.id === id ? { ...key, status: "dead", revealed: false } : key)),
    );
  };

  const generateKey = () => {
    const seed = keySeedCounter++;
    const newKey: ApiKeyRecord = {
      id: `key-${keyIdCounter++}`,
      name: `new_key_${seed}`,
      fullKey: buildFullKey(seed),
      createdLabel: new Date().toISOString().slice(0, 10),
      status: "active",
      revealed: true,
    };
    setKeys((prev) => [...prev, newKey]);
  };

  return (
    <div className="space-y-12">
      {/* Key list */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-label-caps uppercase tracking-widest text-on-surface-variant">
            Active Credentials
          </h2>
          <Button type="button" onClick={generateKey}>
            GENERATE_NEW_KEY
          </Button>
        </div>

        {keys.map((key) => (
          <GlassCard key={key.id} className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-3">
                <h3 className="font-display text-headline-md text-on-surface">{key.name}</h3>
                <Chip status={key.status} />
              </div>
              <code className="block break-all font-mono text-label-mono text-ghost-green">
                {key.revealed ? key.fullKey : maskKey(key.fullKey)}
              </code>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-on-surface-variant/50">
                Created: {key.createdLabel}
              </p>
            </div>
            <div className="flex shrink-0 gap-3">
              <Button
                type="button"
                variant="ghost"
                onClick={() => toggleReveal(key.id)}
                disabled={key.status === "dead"}
                aria-pressed={key.revealed ? "true" : "false"}
              >
                {key.revealed ? "HIDE" : "REVEAL"}
              </Button>
              <Button
                type="button"
                variant="danger"
                onClick={() => revokeKey(key.id)}
                disabled={key.status === "dead"}
              >
                REVOKE
              </Button>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Usage & rate limits */}
      <GlassCard className="space-y-6">
        <div className="flex items-center gap-3">
          <BoltIcon className="h-5 w-5 text-ghost-green" />
          <h2 className="font-mono text-label-caps uppercase tracking-widest text-on-surface-variant">
            Usage &amp; Rate Limits
          </h2>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-label-mono text-on-surface">
            <span>
              {USAGE_CURRENT_REQUESTS.toLocaleString("en-US")} / {USAGE_LIMIT_REQUESTS.toLocaleString("en-US")}{" "}
              requests this month
            </span>
            <span className="text-ghost-green">{USAGE_PERCENT}%</span>
          </div>
          <div className="h-1 w-full bg-outline-variant/20">
            <div className="h-full bg-ghost-green" style={{ width: `${USAGE_PERCENT}%` }} />
          </div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-on-surface-variant/50">
            Quota resets at the start of each cycle. Rate limit: 60 requests / minute per key.
          </p>
        </div>
      </GlassCard>
    </div>
  );
}
