"use client";

import { useState, type FormEvent } from "react";
import { cn } from "@/lib/cn";
import { GlassCard } from "@/components/ui/GlassCard";
import { TerminalInput } from "@/components/ui/TerminalInput";
import { TerminalTextarea } from "@/components/ui/TerminalTextarea";
import { SoulButton } from "@/components/ui/SoulButton";
import { Button } from "@/components/ui/Button";

const DEFAULT_DISPLAY_NAME = "anonymous_archivist";
const NEW_TRIBUTE_TIMESTAMP = "just now";
const USERNAME_HEX_LENGTH = 4;
const HEX_CHARS = "0123456789ABCDEF";

interface Tribute {
  readonly id: string;
  readonly username: string;
  readonly message: string;
  readonly timestamp: string;
  readonly hearts: number;
}

/**
 * Generates a fabricated terminal-style username, e.g. "user_0x4F2A".
 */
function generateUsername(): string {
  let hex = "";
  for (let i = 0; i < USERNAME_HEX_LENGTH; i += 1) {
    hex += HEX_CHARS[Math.floor(Math.random() * HEX_CHARS.length)];
  }
  return `user_0x${hex}`;
}

const SEED_TRIBUTES: readonly Tribute[] = [
  {
    id: "seed-01",
    username: "user_0x91AC",
    message:
      "Orkut scraps were the first comment section I ever fought in. RIP to every \"depoimento\" I never got to write back.",
    timestamp: "3 days ago",
    hearts: 142,
  },
  {
    id: "seed-02",
    username: "user_0x2F7D",
    message:
      "Spent four hours picking a MySpace Top 8 once and ended a friendship over it. No regrets. The HTML glitter GIFs were art.",
    timestamp: "5 days ago",
    hearts: 318,
  },
  {
    id: "seed-03",
    username: "user_0xC410",
    message:
      "Friendster was the original. Everyone forgets it existed before it became a gaming site nobody asked for. We were there first.",
    timestamp: "1 week ago",
    hearts: 76,
  },
  {
    id: "seed-04",
    username: "user_0x5B8E",
    message:
      "Six seconds was exactly the right amount of time for a joke. Vine understood comedic timing better than most sitcoms ever did.",
    timestamp: "1 week ago",
    hearts: 894,
  },
  {
    id: "seed-05",
    username: "user_0xA02C",
    message:
      "Google+ Circles made me organize my entire social graph into folders nobody else could see. Then nobody used it. A perfect metaphor.",
    timestamp: "2 weeks ago",
    hearts: 53,
  },
  {
    id: "seed-06",
    username: "user_0x77F1",
    message:
      "Yik Yak during finals week was the most unhinged anonymous group chat a campus has ever produced. Equal parts chaos and comfort.",
    timestamp: "2 weeks ago",
    hearts: 201,
  },
  {
    id: "seed-07",
    username: "user_0x3D9A",
    message:
      "Meerkat had its main-stage SXSW moment and then evaporated within a year. Periscope ate its lunch before the plate was even served.",
    timestamp: "3 weeks ago",
    hearts: 39,
  },
  {
    id: "seed-08",
    username: "user_0xE65B",
    message:
      "Ping was Apple's attempt at a music social network and somehow nobody — not even Apple — remembered it existed a year later.",
    timestamp: "3 weeks ago",
    hearts: 22,
  },
  {
    id: "seed-09",
    username: "user_0x148F",
    message:
      "Quibi raised $1.75 billion to teach the world that nobody wanted ten-minute premium video on their phone. We salute the hubris.",
    timestamp: "1 month ago",
    hearts: 467,
  },
  {
    id: "seed-10",
    username: "user_0xB933",
    message:
      "Turntable.fm rooms were the closest the internet ever got to a real house party. DJ avatars bobbing to a track everyone could hear together.",
    timestamp: "1 month ago",
    hearts: 165,
  },
];

/**
 * Tribute wall: a submission form that prepends fabricated tribute cards to
 * a responsive grid of GlassCards, each with a username, message, relative
 * timestamp, and a soul (heart) counter. All state is client-side only.
 */
export function TributeWall() {
  const [tributes, setTributes] = useState<readonly Tribute[]>(SEED_TRIBUTES);
  const [message, setMessage] = useState("");
  const [displayName, setDisplayName] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedMessage = message.trim();
    if (trimmedMessage.length === 0) return;

    const trimmedName = displayName.trim();
    const username = trimmedName.length > 0 ? trimmedName : generateUsername();

    const newTribute: Tribute = {
      id: `tribute-${Date.now()}`,
      username,
      message: trimmedMessage,
      timestamp: NEW_TRIBUTE_TIMESTAMP,
      hearts: 0,
    };

    setTributes((prev) => [newTribute, ...prev]);
    setMessage("");
    setDisplayName("");
  };

  return (
    <div className="space-y-(--spacing-gutter)">
      {/* Submission form */}
      <GlassCard clipCorner>
        <form onSubmit={handleSubmit} className="space-y-6">
          <h3 className="font-mono text-label-mono uppercase tracking-[0.3em] text-ghost-green/60">
            Submit_Tribute
          </h3>
          <TerminalTextarea
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Write your tribute to a fallen platform..."
            required
          />
          <TerminalInput
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
            placeholder={`Display name (defaults to "${DEFAULT_DISPLAY_NAME}")...`}
          />
          <div className="flex justify-end">
            <Button type="submit" variant="primary">
              Post_Tribute
            </Button>
          </div>
        </form>
      </GlassCard>

      {/* Wall of tributes */}
      <div className="grid grid-cols-1 gap-(--spacing-gutter) md:grid-cols-2 lg:grid-cols-3">
        {tributes.map((tribute) => (
          <GlassCard key={tribute.id} className="flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <span className="block font-mono text-label-mono text-ghost-green-bright">
                {tribute.username}
              </span>
              <p className="font-body text-body-md leading-relaxed text-on-surface-variant">
                &ldquo;{tribute.message}&rdquo;
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-outline-variant/20 pt-4">
              <span
                className={cn(
                  "font-mono text-[10px] uppercase tracking-widest text-on-surface-variant/50",
                  tribute.timestamp === NEW_TRIBUTE_TIMESTAMP && "text-ghost-green",
                )}
              >
                {tribute.timestamp}
              </span>
              <SoulButton count={tribute.hearts} />
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
