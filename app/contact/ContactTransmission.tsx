"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { TerminalInput } from "@/components/ui/TerminalInput";
import { TerminalTextarea } from "@/components/ui/TerminalTextarea";
import { LinkIcon, MailIcon, TerminalIcon } from "@/components/ui/icons";

interface TransmissionForm {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}

const EMPTY_FORM: TransmissionForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

interface AlternateChannel {
  readonly label: string;
  readonly value: string;
  readonly href: string;
  readonly icon: typeof MailIcon;
}

const ALTERNATE_CHANNELS: readonly AlternateChannel[] = [
  {
    label: "SIGNAL_RELAY",
    value: "archives@graveyard.sys",
    href: "mailto:archives@graveyard.sys",
    icon: MailIcon,
  },
  {
    label: "DEAD_DROP",
    value: "/dev/null",
    href: "#",
    icon: LinkIcon,
  },
  {
    label: "ECHO_CHAMBER",
    value: "#chambers/shadows",
    href: "/chambers/shadows",
    icon: TerminalIcon,
  },
  {
    label: "BACKUP_FREQUENCY",
    value: "static.archive.graveyard.sys:4040",
    href: "#",
    icon: LinkIcon,
  },
];

/**
 * Contact page: a "transmission to the archivists" form. Submitting (no
 * backend, client state only) replaces the form with a dry-humor terminal
 * confirmation block. The right column lists fabricated alternate channels.
 */
export function ContactTransmission() {
  const [form, setForm] = useState<TransmissionForm>(EMPTY_FORM);
  const [transmitted, setTransmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTransmitted(true);
  };

  const handleChange =
    (field: keyof TransmissionForm) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target;
      setForm((prev) => ({ ...prev, [field]: value }));
    };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setTransmitted(false);
  };

  return (
    <>
      <SectionHeading
        eyebrow="Outbound // Frequency Open"
        title="Transmit to the Archivists"
        className="mb-16"
      />

      <div className="grid grid-cols-1 gap-(--spacing-gutter) lg:grid-cols-12 lg:items-start">
        {/* Left column: form or confirmation */}
        <div className="lg:col-span-7">
          <GlassCard className="p-8">
            {transmitted ? (
              <div className="space-y-4 font-mono text-label-mono text-on-surface-variant">
                <p className="text-ghost-green">&gt; SENDING TRANSMISSION...</p>
                <p className="text-ghost-green">&gt; CONNECTION ESTABLISHED.</p>
                <div className="border-l-2 border-ghost-green bg-surface-high/30 p-4">
                  <p className="font-display text-headline-md uppercase tracking-tight text-on-surface">
                    TRANSMISSION_RECEIVED
                  </p>
                  <p className="mt-2">
                    RESPONSE_ETA: <span className="text-ghost-green">3-5 BUSINESS_DAYS</span>{" "}
                    (OR NEVER)
                  </p>
                </div>
                <p>
                  Your message has been logged, timestamped, and filed alongside several thousand
                  others awaiting an archivist who may or may not still have access credentials.
                </p>
                <p className="blink-cursor text-ghost-green">EOF</p>
                <div className="pt-4">
                  <Button type="button" variant="ghost" onClick={resetForm}>
                    SEND_ANOTHER
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <TerminalInput
                  required
                  type="text"
                  name="name"
                  placeholder="NAME"
                  value={form.name}
                  onChange={handleChange("name")}
                />
                <TerminalInput
                  required
                  type="email"
                  name="email"
                  placeholder="EMAIL"
                  value={form.email}
                  onChange={handleChange("email")}
                />
                <TerminalInput
                  required
                  type="text"
                  name="subject"
                  placeholder="SUBJECT"
                  value={form.subject}
                  onChange={handleChange("subject")}
                />
                <TerminalTextarea
                  required
                  rows={6}
                  name="message"
                  placeholder="MESSAGE"
                  value={form.message}
                  onChange={handleChange("message")}
                />
                <div className="pt-2">
                  <Button type="submit">TRANSMIT</Button>
                </div>
              </form>
            )}
          </GlassCard>
        </div>

        {/* Right column: alternate channels */}
        <div className="lg:col-span-5">
          <GlassCard className="p-8">
            <h3 className="mb-6 border-b border-outline-variant pb-4 font-mono text-label-caps uppercase tracking-widest text-on-surface-variant">
              ALTERNATE_CHANNELS
            </h3>
            <div className="space-y-5">
              {ALTERNATE_CHANNELS.map((channel) => {
                const Icon = channel.icon;
                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    className="group flex items-center gap-4 border border-transparent p-2 transition-colors duration-300 hover:border-ghost-green/20 hover:bg-ghost-green/5 focus-ghost"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-ghost-green" />
                    <span className="flex flex-col gap-0.5 overflow-hidden font-mono text-label-mono">
                      <span className="text-[10px] uppercase tracking-widest text-on-surface-variant/50">
                        {channel.label}
                      </span>
                      <span className="truncate text-on-surface transition-colors group-hover:text-ghost-green">
                        {channel.value}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>
            <p className="mt-8 border-t border-outline-variant pt-6 font-mono text-[11px] leading-relaxed text-on-surface-variant/60">
              All channels are monitored by automated systems with varying degrees of self-awareness.
              Human review is best-effort and not guaranteed within any finite timeframe.
            </p>
          </GlassCard>
        </div>
      </div>
    </>
  );
}
