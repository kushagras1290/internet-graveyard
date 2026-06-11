"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { generateRelicId } from "@/lib/epitaph";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { TerminalTextarea } from "@/components/ui/TerminalTextarea";
import { CheckIcon, TerminalIcon } from "@/components/ui/icons";

const PLACEHOLDER_EULOGY =
  "Here lies a service that once promised to connect us all. It loaded fast, it logged everything, and then — one Tuesday — it simply stopped responding...";

type FormatKind = "bold" | "italic" | "quote";

type PublishState =
  | { readonly status: "idle" }
  | { readonly status: "saved"; readonly timestamp: string }
  | { readonly status: "published"; readonly entryId: string; readonly timestamp: string };

interface ToolbarButtonConfig {
  readonly kind: FormatKind;
  readonly label: string;
  readonly description: string;
}

const TOOLBAR_BUTTONS: readonly ToolbarButtonConfig[] = [
  { kind: "bold", label: "B", description: "Bold (wrap with **)" },
  { kind: "italic", label: "I", description: "Italic (wrap with _)" },
  { kind: "quote", label: '"', description: "Quote (prefix line with >)" },
];

const FORMAT_WRAPPERS: Record<Exclude<FormatKind, "quote">, string> = {
  bold: "**",
  italic: "_",
};

/**
 * Renders eulogy text with minimal markdown-ish styling for the live preview:
 * **bold**, _italic_, and lines beginning with "> " as block quotes.
 */
function renderPreviewLines(text: string): readonly { id: number; node: React.ReactNode }[] {
  const lines = text.length > 0 ? text.split("\n") : [];

  return lines.map((line, lineIndex) => {
    if (line.startsWith("> ")) {
      return {
        id: lineIndex,
        node: (
          <blockquote
            key={lineIndex}
            className="border-l-2 border-ghost-green/60 pl-4 italic text-on-surface-variant"
          >
            {renderInline(line.slice(2), lineIndex)}
          </blockquote>
        ),
      };
    }

    if (line.trim().length === 0) {
      return { id: lineIndex, node: <br key={lineIndex} /> };
    }

    return {
      id: lineIndex,
      node: (
        <p key={lineIndex} className="leading-relaxed">
          {renderInline(line, lineIndex)}
        </p>
      ),
    };
  });
}

/** Splits a single line on **bold** and _italic_ markers and wraps the matched segments. */
function renderInline(line: string, lineKey: number): React.ReactNode[] {
  const tokens = line.split(/(\*\*[^*]+\*\*|_[^_]+_)/g).filter((token) => token.length > 0);

  return tokens.map((token, index) => {
    const key = `${lineKey}-${index}`;
    if (token.startsWith("**") && token.endsWith("**") && token.length >= 4) {
      return (
        <strong key={key} className="font-bold text-on-surface">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("_") && token.endsWith("_") && token.length >= 2) {
      return (
        <em key={key} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    }
    return <span key={key}>{token}</span>;
  });
}

function getTimestamp(): string {
  return new Date().toISOString().replace("T", " ").slice(0, 19);
}

/**
 * Full-page eulogy editor: a terminal-styled textarea with a formatting
 * toolbar, live word/character count, a rendered live preview pane, and
 * draft-save / archive-publish actions (client state only).
 */
export function EulogyEditor() {
  const [eulogy, setEulogy] = useState("");
  const [publishState, setPublishState] = useState<PublishState>({ status: "idle" });
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const wordCount = useMemo(() => {
    const trimmed = eulogy.trim();
    return trimmed.length === 0 ? 0 : trimmed.split(/\s+/).length;
  }, [eulogy]);

  const charCount = eulogy.length;

  const previewLines = useMemo(() => renderPreviewLines(eulogy), [eulogy]);

  const applyFormat = (kind: FormatKind) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const { selectionStart, selectionEnd, value } = textarea;
    const selectedText = value.slice(selectionStart, selectionEnd);

    let nextValue: string;
    let nextSelectionStart: number;
    let nextSelectionEnd: number;

    if (kind === "quote") {
      const lineStart = value.lastIndexOf("\n", selectionStart - 1) + 1;
      nextValue = `${value.slice(0, lineStart)}> ${value.slice(lineStart)}`;
      nextSelectionStart = selectionStart + 2;
      nextSelectionEnd = selectionEnd + 2;
    } else {
      const wrapper = FORMAT_WRAPPERS[kind];
      const replacement = `${wrapper}${selectedText || "text"}${wrapper}`;
      nextValue = value.slice(0, selectionStart) + replacement + value.slice(selectionEnd);
      nextSelectionStart = selectionStart + wrapper.length;
      nextSelectionEnd = nextSelectionStart + (selectedText || "text").length;
    }

    setEulogy(nextValue);
    setPublishState({ status: "idle" });

    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(nextSelectionStart, nextSelectionEnd);
    });
  };

  const handleSaveDraft = () => {
    setPublishState({ status: "saved", timestamp: getTimestamp() });
  };

  const handlePublish = () => {
    setPublishState({
      status: "published",
      entryId: `0x${generateRelicId().replace(/[^A-Z0-9]/g, "")}`,
      timestamp: getTimestamp(),
    });
  };

  return (
    <div>
      <div className="mb-12">
        <Link
          href="/obituary-generator"
          className="font-mono text-label-mono text-ghost-green/70 transition-colors hover:text-ghost-green focus-ghost"
        >
          &larr; BACK_TO_OBITUARY_GENERATOR
        </Link>
        <h1 className="mt-6 flicker-text font-display text-headline-lg uppercase tracking-tight text-on-surface md:text-display-lg">
          EULOGY_EDITOR
        </h1>
        <p className="mt-4 max-w-2xl font-mono text-label-mono text-on-surface-variant">
          Draft the final words. Format with the toolbar, watch the live render below, then commit
          the record to the archive.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-(--spacing-gutter) lg:grid-cols-2 lg:items-start">
        {/* Editor column */}
        <GlassCard className="space-y-6 p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant pb-4">
            <h2 className="flex items-center gap-2 font-mono text-label-caps uppercase tracking-widest text-ghost-green">
              <TerminalIcon className="h-4 w-4" />
              EULOGY.TXT
            </h2>
            <div className="flex gap-2">
              {TOOLBAR_BUTTONS.map((button) => (
                <button
                  key={button.kind}
                  type="button"
                  onClick={() => applyFormat(button.kind)}
                  title={button.description}
                  aria-label={button.description}
                  className="flex h-8 w-8 items-center justify-center border border-outline-variant font-display text-sm font-bold text-on-surface-variant transition-colors hover:border-ghost-green hover:text-ghost-green focus-ghost"
                >
                  {button.label}
                </button>
              ))}
            </div>
          </div>

          <TerminalTextarea
            ref={textareaRef}
            value={eulogy}
            onChange={(event) => {
              setEulogy(event.target.value);
              setPublishState({ status: "idle" });
            }}
            placeholder={PLACEHOLDER_EULOGY}
            rows={16}
            className="min-h-[320px] text-body-md"
            containerClassName="items-start"
          />

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant pt-4 font-mono text-[11px] uppercase tracking-widest text-on-surface-variant">
            <span>
              WORDS: <span className="text-ghost-green">{wordCount}</span>
            </span>
            <span>
              CHARS: <span className="text-ghost-green">{charCount}</span>
            </span>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button type="button" variant="ghost" onClick={handleSaveDraft} className="w-full sm:w-auto">
              SAVE_DRAFT
            </Button>
            <Button type="button" onClick={handlePublish} className="w-full sm:w-auto">
              PUBLISH_TO_ARCHIVE
            </Button>
          </div>

          {publishState.status === "saved" && (
            <div className="flex items-center gap-3 border border-dead-purple/30 bg-dead-purple/5 p-4 font-mono text-label-mono text-dead-purple-bright">
              <CheckIcon className="h-4 w-4 flex-shrink-0" />
              <span>DRAFT_SAVED // LOCAL_BUFFER @ {publishState.timestamp}</span>
            </div>
          )}

          {publishState.status === "published" && (
            <div className="flex items-center gap-3 border border-ghost-green/30 bg-ghost-green/5 p-4 font-mono text-label-mono text-ghost-green">
              <CheckIcon className="h-4 w-4 flex-shrink-0" />
              <span>
                {"EULOGY_ARCHIVED // ENTRY #"}
                {publishState.entryId}
                {" // "}
                {publishState.timestamp}
              </span>
            </div>
          )}
        </GlassCard>

        {/* Preview column */}
        <GlassCard className="space-y-6 p-6 md:p-8">
          <h2 className="border-b border-outline-variant pb-4 font-mono text-label-caps uppercase tracking-widest text-on-surface-variant">
            LIVE_PREVIEW
          </h2>
          <div className="min-h-[320px] space-y-3 font-body text-body-md text-on-surface">
            {eulogy.length === 0 ? (
              <p className="font-mono text-label-mono italic text-on-surface-variant/40">
                {PLACEHOLDER_EULOGY}
              </p>
            ) : (
              previewLines.map((line) => <span key={line.id}>{line.node}</span>)
            )}
            <p className="blink-cursor pt-2 font-mono text-ghost-green">EOF</p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
