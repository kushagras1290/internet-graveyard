"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { GlassCard } from "@/components/ui/GlassCard";
import { TerminalInput } from "@/components/ui/TerminalInput";
import { TerminalTextarea } from "@/components/ui/TerminalTextarea";
import { ActivityIcon, CheckIcon, CloseIcon } from "@/components/ui/icons";

type SubmissionStatus = "pending" | "approved" | "rejected";
type FilterId = SubmissionStatus | "logs";

interface Submission {
  readonly id: string;
  readonly acronym: string;
  readonly name: string;
  readonly meta: string;
  readonly classification: string;
  readonly sequenceId: string;
  readonly lore: string;
  readonly imageUrl: string;
}

interface SubmissionState extends Submission {
  status: SubmissionStatus;
  lore: string;
}

const VINE_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC27ancXYjSwgBw-3mxDQLobfa-vrwKBZLNMGKLCKQDickX7b5DqeQgY11zZ3113aGcSS9FXVObdFOEha5BuJi6LaYHrxXcFWd-2F_t6Ik-eQ2qAgHQjdo8qXWdsmaCnoZ88JNW8Agr8xzJ20cyChla4QgtCET8ObZkf1awPjffDhkIQOJfV-Q5-Yitg6NTKCOl36_C4McDfUekCZ9EzcJXgL2aZaLpIO9UMymnUqVc3f79vdYX9ieMYGOmh6w4qBo1nJH0w85NNs4n";

const SOCIALBOX_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBjKN-bef8nXA_An9xet65xqnzUev7GWRZX3t5SEnQikhFzBOfmyzm6glNQifb2ooqMMOVtaMVxDvoJGQd-XPFESl3-5SRFvsQTSNnpPZjJSzvQ9qvM3MOBeEpkNf-gfYlE6KuoJb9mXIEWn-4u2hOPrloaJdzIdZyRpvur47HILhGqpggdEuVghsqRxrQZW3S5l1yBJ_GI0Y6ZV2oKEmMPFFX_rv1Cj4WhkjRhgsbOLFMjEilk6xn1-ee91RFiCCVIAspGo6JV4QQC";

const PENDING_SUBMISSIONS: readonly Submission[] = [
  {
    id: "vine-2",
    acronym: "V2",
    name: "Vine 2.0",
    meta: "Submitted: 14:02 UTC-7",
    classification: "SOCIAL_LEGACY",
    sequenceId: "#0xDEAD_BEEF_01",
    lore: "A persistent ghost in the shell. Efforts to resurrect the 6-second loop failed due to structural decay in the short-form attention span protocols of 2017.",
    imageUrl: VINE_IMAGE_URL,
  },
  {
    id: "socialbox",
    acronym: "SB",
    name: "SocialBox",
    meta: "Submitted: 09:15 UTC-7",
    classification: "UTILITY_VOID",
    sequenceId: "#0xCAFE_BABE_99",
    lore: "Initial data suggests SocialBox was a containerized social platform that collapsed after a massive entropy leak in the trust-validation layer.",
    imageUrl: SOCIALBOX_IMAGE_URL,
  },
];

const VERIFIED_SUBMISSIONS: readonly Submission[] = [
  {
    id: "geopulse",
    acronym: "GP",
    name: "GeoPulse",
    meta: "Archived: 03.12.2023",
    classification: "MAP_DATA",
    sequenceId: "#0xBAAD_F00D_04",
    lore: "Map-data relic preserved in full fidelity after a clean migration to the static archive. No further action required.",
    imageUrl: VINE_IMAGE_URL,
  },
];

const VOIDED_SUBMISSIONS: readonly Submission[] = [
  {
    id: "cloudlayer",
    acronym: "CL",
    name: "CloudLayer",
    meta: "Rejected: 05.02.2024",
    classification: "SaaS_VOID",
    sequenceId: "#0xFEED_FACE_22",
    lore: "Submission failed verification: insufficient evidence of public deployment. Returned to sender for re-classification.",
    imageUrl: SOCIALBOX_IMAGE_URL,
  },
];

const ALL_SUBMISSIONS: readonly SubmissionState[] = [
  ...PENDING_SUBMISSIONS.map((submission) => ({ ...submission, status: "pending" as const })),
  ...VERIFIED_SUBMISSIONS.map((submission) => ({ ...submission, status: "approved" as const })),
  ...VOIDED_SUBMISSIONS.map((submission) => ({ ...submission, status: "rejected" as const })),
];

interface NavFilter {
  readonly id: FilterId;
  readonly label: string;
  readonly count: string;
}

const NAV_FILTERS: readonly NavFilter[] = [
  { id: "pending", label: "PENDING_SUBMISSIONS", count: "12" },
  { id: "approved", label: "VERIFIED_RELICS", count: "1,024" },
  { id: "rejected", label: "VOIDED_ENTRIES", count: "56" },
  { id: "logs", label: "SYSTEM_LOGS", count: "" },
];

const STATUS_STYLES: Record<SubmissionStatus, { dot: string; text: string; label: string }> = {
  pending: { dot: "bg-dead-purple-bright animate-pulse", text: "text-dead-purple-bright", label: "PENDING" },
  approved: { dot: "bg-ghost-green", text: "text-ghost-green", label: "APPROVED" },
  rejected: { dot: "bg-corrupted-red", text: "text-corrupted-red", label: "REJECTED" },
};

const SYSTEM_LOGS: readonly string[] = [
  "[0x001] AUTH :: archivist session 0x89AB authenticated.",
  "[0x002] QUEUE :: 124 relics awaiting classification.",
  "[0x003] SCAN :: void-depth probe returned 42.8km.",
  "[0x004] WARN :: entropy levels reached CRITICAL threshold.",
  "[0x005] SYNC :: verified relic index rebuilt (1,024 entries).",
  "[0x006] PURGE :: 56 entries moved to VOIDED_ENTRIES.",
  "[0x007] STANDBY :: awaiting archivist command...",
];

const ACCESS_DENIED_MESSAGE = "ACCESS_DENIED // ADMINISTRATIVE_PRIVILEGES_REQUIRED";
const COMMAND_FEEDBACK_DURATION_MS = 2200;
const TOTAL_PAGES = 24;

/**
 * Admin review console: a triage workspace for incoming relic submissions
 * with a filterable navigation rail, expandable detail rows for pending
 * entries, inline lore editing, and a locked-down command prompt.
 */
export function AdminReviewConsole() {
  const [submissions, setSubmissions] = useState<readonly SubmissionState[]>(ALL_SUBMISSIONS);
  const [activeFilter, setActiveFilter] = useState<FilterId>("pending");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loreDraft, setLoreDraft] = useState("");
  const [command, setCommand] = useState("");
  const [commandFeedback, setCommandFeedback] = useState(false);
  const [page, setPage] = useState(1);

  const visibleSubmissions = submissions.filter((submission) => submission.status === activeFilter);

  const updateStatus = (id: string, status: SubmissionStatus) => {
    setSubmissions((prev) => prev.map((submission) => (submission.id === id ? { ...submission, status } : submission)));
    setExpandedId(null);
  };

  const startEditingLore = (submission: SubmissionState) => {
    setEditingId(submission.id);
    setLoreDraft(submission.lore);
  };

  const saveLore = (id: string) => {
    setSubmissions((prev) =>
      prev.map((submission) => (submission.id === id ? { ...submission, lore: loreDraft } : submission)),
    );
    setEditingId(null);
  };

  const handleCommandSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (command.trim().length === 0) return;
    setCommand("");
    setCommandFeedback(true);
    setTimeout(() => setCommandFeedback(false), COMMAND_FEEDBACK_DURATION_MS);
  };

  return (
    <div className="grid grid-cols-1 gap-(--spacing-gutter) lg:grid-cols-12 lg:items-start">
      {/* Sidebar */}
      <aside className="space-y-6 lg:col-span-3">
        <GlassCard className="p-6">
          <h3 className="mb-4 border-b border-outline-variant/20 pb-2 font-mono text-label-mono uppercase tracking-tighter text-on-surface-variant">
            Navigation
          </h3>
          <nav className="flex flex-col gap-2 font-mono text-sm">
            {NAV_FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter.id);
                    setExpandedId(null);
                  }}
                  className={cn(
                    "flex items-center justify-between px-3 py-2 transition-all",
                    active
                      ? "border-r-4 border-ghost-green bg-ghost-green/5 text-ghost-green"
                      : "text-on-surface-variant hover:bg-ghost-green/10 hover:text-ghost-green",
                  )}
                >
                  <span>{filter.label}</span>
                  {filter.id === "logs" ? (
                    <ActivityIcon className="h-4 w-4" />
                  ) : (
                    <span className="text-xs">{filter.count}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="mb-4 border-b border-outline-variant/20 pb-2 font-mono text-label-mono uppercase tracking-tighter text-on-surface-variant">
            Diagnostic
          </h3>
          <div className="space-y-4 font-mono text-xs text-on-surface-variant">
            <div className="flex justify-between">
              <span>CPU_LOAD</span>
              <span className="text-ghost-green">12%</span>
            </div>
            <div className="h-1 w-full bg-outline-variant/20">
              <div className="h-full w-[12%] bg-ghost-green" />
            </div>
            <div className="flex justify-between">
              <span>VOID_DEPTH</span>
              <span className="text-dead-purple-bright">42.8km</span>
            </div>
            <div className="flex justify-between">
              <span>ENTROPY</span>
              <span className="text-corrupted-red">CRITICAL</span>
            </div>
          </div>
        </GlassCard>
      </aside>

      {/* Main workspace */}
      <section className="space-y-(--spacing-gutter) lg:col-span-9">
        {activeFilter === "logs" ? (
          <GlassCard className="space-y-2 p-6 font-mono text-sm text-ghost-green/70">
            {SYSTEM_LOGS.map((line) => (
              <p key={line} className="whitespace-pre-wrap">
                {line}
              </p>
            ))}
            <p className="blink-cursor text-ghost-green">{">"}</p>
          </GlassCard>
        ) : (
          <div className="overflow-hidden border border-outline-variant/30 bg-surface-lowest shadow-2xl">
            {/* Table header */}
            <div className="grid grid-cols-12 gap-4 border-b border-outline-variant/50 bg-surface-high px-6 py-4 font-mono text-xs uppercase tracking-widest text-on-surface-variant">
              <div className="col-span-5">Entity_Name</div>
              <div className="col-span-2">Classification</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-3 text-right">Sequence_ID</div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-outline-variant/20">
              {visibleSubmissions.length === 0 && (
                <div className="px-6 py-12 text-center font-mono text-sm text-on-surface-variant/50">
                  NO_ENTRIES_IN_QUEUE
                </div>
              )}
              {visibleSubmissions.map((submission) => {
                const status = STATUS_STYLES[submission.status];
                const isPending = submission.status === "pending";
                const isExpanded = expandedId === submission.id;
                const isEditing = editingId === submission.id;

                return (
                  <div key={submission.id}>
                    <div
                      role={isPending ? "button" : undefined}
                      tabIndex={isPending ? 0 : undefined}
                      onClick={isPending ? () => setExpandedId(isExpanded ? null : submission.id) : undefined}
                      onKeyDown={
                        isPending
                          ? (event) => {
                              if (event.key === "Enter" || event.key === " ") {
                                event.preventDefault();
                                setExpandedId(isExpanded ? null : submission.id);
                              }
                            }
                          : undefined
                      }
                      className={cn(
                        "grid grid-cols-12 items-center gap-4 px-6 py-8 transition-colors",
                        isPending ? "cursor-pointer hover:bg-ghost-green/5 focus-ghost" : "opacity-60",
                      )}
                    >
                      <div className="col-span-5 flex items-center gap-4">
                        <div
                          className={cn(
                            "flex h-10 w-10 items-center justify-center border font-mono text-lg",
                            isPending
                              ? "border-ghost-green bg-ghost-green/10 text-ghost-green"
                              : submission.status === "rejected"
                                ? "border-corrupted-red/50 text-corrupted-red"
                                : "border-outline text-on-surface-variant",
                          )}
                        >
                          {submission.acronym}
                        </div>
                        <div>
                          <h4
                            className={cn(
                              "font-mono text-body-lg",
                              isPending ? "text-ghost-green" : submission.status === "rejected" ? "text-corrupted-red" : "text-on-surface",
                            )}
                          >
                            {submission.name}
                          </h4>
                          <p className="mt-1 font-mono text-xs text-on-surface-variant opacity-60">{submission.meta}</p>
                        </div>
                      </div>
                      <div className="col-span-2">
                        <span className="border border-outline-variant px-2 py-1 font-mono text-xs">
                          {submission.classification}
                        </span>
                      </div>
                      <div className="col-span-2">
                        <span className={cn("flex items-center gap-2 font-mono text-xs", status.text)}>
                          <span className={cn("h-2 w-2", status.dot)} />
                          {status.label}
                        </span>
                      </div>
                      <div className="col-span-3 text-right font-mono text-xs tracking-tighter text-outline">
                        {submission.sequenceId}
                      </div>
                    </div>

                    {/* Expandable detail */}
                    {isPending && isExpanded && (
                      <div className="col-span-12 border-t border-dashed border-outline-variant/40 p-6">
                        <div className="grid gap-8 md:grid-cols-2">
                          <div className="space-y-4">
                            <h5 className="border-b border-outline-variant/20 pb-1 font-mono text-label-caps uppercase tracking-widest text-on-surface-variant">
                              Submittal Lore
                            </h5>
                            {isEditing ? (
                              <div className="space-y-3">
                                <TerminalTextarea
                                  rows={4}
                                  value={loreDraft}
                                  onChange={(event) => setLoreDraft(event.target.value)}
                                />
                                <div className="flex gap-4">
                                  <button
                                    type="button"
                                    onClick={() => saveLore(submission.id)}
                                    className="bg-ghost-green px-4 py-2 font-mono text-xs font-bold uppercase text-void transition-all hover:bg-ghost-green-bright focus-ghost"
                                  >
                                    SAVE_LORE
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setEditingId(null)}
                                    className="border border-outline px-4 py-2 font-mono text-xs uppercase text-on-surface-variant transition-all hover:bg-surface-high focus-ghost"
                                  >
                                    CANCEL
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <p className="font-mono text-sm italic leading-relaxed text-on-surface">
                                &ldquo;{submission.lore}&rdquo;
                              </p>
                            )}
                            {!isEditing && (
                              <div className="flex flex-wrap gap-4">
                                <button
                                  type="button"
                                  onClick={() => updateStatus(submission.id, "approved")}
                                  className="flex items-center gap-2 bg-ghost-green px-4 py-2 font-mono text-xs font-bold uppercase text-void transition-all hover:bg-ghost-green-bright focus-ghost"
                                >
                                  <CheckIcon className="h-4 w-4" />
                                  APPROVE_ENTRY
                                </button>
                                <button
                                  type="button"
                                  onClick={() => updateStatus(submission.id, "rejected")}
                                  className="flex items-center gap-2 border border-corrupted-red px-4 py-2 font-mono text-xs font-bold uppercase text-corrupted-red transition-all hover:bg-corrupted-red/10 focus-ghost"
                                >
                                  <CloseIcon className="h-4 w-4" />
                                  REJECT_ENTRY
                                </button>
                                <button
                                  type="button"
                                  onClick={() => startEditingLore(submission)}
                                  className="border border-outline px-4 py-2 font-mono text-xs uppercase text-on-surface-variant transition-all hover:bg-surface-high focus-ghost"
                                >
                                  EDIT_LORE
                                </button>
                              </div>
                            )}
                          </div>
                          <div className="group/img relative aspect-video overflow-hidden border border-outline-variant">
                            <Image
                              src={submission.imageUrl}
                              alt=""
                              fill
                              sizes="(min-width: 768px) 50vw, 100vw"
                              className="object-cover grayscale opacity-50 transition-all duration-700 group-hover/img:opacity-100 group-hover/img:grayscale-0"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-ghost-green/10 mix-blend-overlay" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Pagination footer */}
            <div className="flex items-center justify-between border-t border-outline-variant/30 bg-surface-high px-6 py-4">
              <div className="font-mono text-xs text-on-surface-variant">
                PAGE [{String(page).padStart(2, "0")}] OF [{TOTAL_PAGES}]
              </div>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                  disabled={page === 1}
                  className="flex h-8 w-8 items-center justify-center border border-outline-variant font-mono text-xs transition-colors hover:bg-ghost-green hover:text-void disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-on-surface"
                >
                  &lt;
                </button>
                {[1, 2, 3].map((pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setPage(pageNumber)}
                    className={cn(
                      "flex h-8 w-8 items-center justify-center border font-mono text-xs transition-colors",
                      page === pageNumber
                        ? "border-ghost-green bg-ghost-green text-void"
                        : "border-outline-variant hover:bg-ghost-green hover:text-void",
                    )}
                  >
                    {pageNumber}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setPage((prev) => Math.min(3, prev + 1))}
                  disabled={page === 3}
                  className="flex h-8 w-8 items-center justify-center border border-outline-variant font-mono text-xs transition-colors hover:bg-ghost-green hover:text-void disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-on-surface"
                >
                  &gt;
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Command prompt */}
        <div className="border border-outline-variant/30 bg-surface-lowest p-4">
          <form onSubmit={handleCommandSubmit}>
            <TerminalInput
              value={command}
              onChange={(event) => setCommand(event.target.value)}
              placeholder="EXECUTE_COMMAND (e.g., ARCHIVE_ALL, PURGE_QUEUE)..."
              className="uppercase"
              containerClassName="border-t-0 pt-0"
            />
          </form>
          {commandFeedback && (
            <p className="mt-2 font-mono text-xs uppercase tracking-widest text-corrupted-red">
              {ACCESS_DENIED_MESSAGE}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
