export const EPITAPH_TONES = [
  "Dramatic",
  "Corporate",
  "Sarcastic",
  "Poetic",
  "Cyberpunk",
  "Brutally Honest",
] as const;

export type EpitaphTone = (typeof EPITAPH_TONES)[number];

interface EpitaphInput {
  readonly name: string;
  readonly cause: string;
  readonly tone: EpitaphTone;
}

const EPITAPH_TEMPLATES: Record<EpitaphTone, (input: Omit<EpitaphInput, "tone">) => string> = {
  Dramatic: ({ name, cause }) =>
    `In the cold void of technological progress, ${name} stands as a silent sentinel. A ghost in the machine, silenced by ${cause}.`,
  Corporate: ({ name, cause }) =>
    `Strategic realignment necessitates the sunsetting of ${name}. Following careful review of market factors including ${cause}, we have pivoted to legacy support.`,
  Sarcastic: ({ name, cause }) =>
    `Well, that happened. ${name} tried its best, but apparently ${cause} was the final nail in a very expensive coffin. RIP, we guess.`,
  Poetic: ({ name, cause }) =>
    `A digital petal fallen in the autumn of innovation. ${name} drifted through our streams until ${cause} drew the final curtain of silence.`,
  Cyberpunk: ({ name, cause }) =>
    `Corpse-code on the wire. ${name} flatlined. Cause: ${cause}. The street has no memory for failed hardware.`,
  "Brutally Honest": ({ name, cause }) => `${name} died because of ${cause}. It's gone. Don't look back.`,
};

/** Generates a tone-appropriate epitaph for a defunct product. */
export function generateEpitaph({ name, cause, tone }: EpitaphInput): string {
  const trimmedName = name.trim().toUpperCase();
  const trimmedCause = cause.trim().replace(/\.$/, "");
  return EPITAPH_TEMPLATES[tone]({ name: trimmedName, cause: trimmedCause });
}

/** Generates a short hex-style relic ID, e.g. "#A7-992-K". */
export function generateRelicId(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let id = "";
  for (let i = 0; i < 6; i++) {
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return `#${id.slice(0, 2)}-${id.slice(2, 5)}-${id.slice(5)}`;
}
