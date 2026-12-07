"use client";

import {
  Check,
  ExternalLink,
  Link2,
  ListChecks,
  NotebookPen,
  Plus,
  X,
} from "lucide-react";
import Link from "next/link";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";

import { NoteBox } from "@/components/learn/note-box";
import type { LessonLink } from "@/lib/learn/platform-links";
import { cn } from "@/lib/utils";

import { feedback } from "./feedback";
import { addTodo, deleteTodo, setTodoDone, useProgress } from "./progress";

export type SideStep = { title: string; kind: string };

/**
 * Laptop: the lesson's checklist. Every step (tap to jump), the lesson's
 * action, and the learner's own tasks for this lesson, which also appear on
 * the To-do tab.
 */
export function ChecklistPanel({
  steps,
  current,
  reached,
  onGo,
  action,
  lesson,
}: {
  steps: SideStep[];
  current: number;
  reached: number;
  onGo: (i: number) => void;
  action: {
    title: string;
    done: boolean;
    onToggle: (on: boolean) => void;
  } | null;
  lesson: string;
}) {
  const headingId = useId();
  const done = Math.min(reached, steps.length);
  return (
    <section aria-labelledby={headingId} className="space-y-4">
      <div>
        <h2
          id={headingId}
          className="flex items-center gap-2 text-sm font-bold tracking-wide uppercase"
        >
          <ListChecks className="text-primary-ink size-4" aria-hidden="true" />
          Lesson checklist
        </h2>
        <p className="text-muted-foreground mt-0.5 text-xs">
          {done} of {steps.length} steps done
        </p>
      </div>
      <ol className="space-y-0.5">
        {steps.map((s, i) => {
          const isDone = i < reached && i !== current;
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => onGo(i)}
                aria-current={i === current ? "step" : undefined}
                className={cn(
                  "focus-visible:ring-ring/50 flex min-h-10 w-full items-start gap-2.5 rounded-xl px-2 py-2 text-left text-sm leading-snug outline-none focus-visible:ring-[3px]",
                  i === current
                    ? "bg-primary-soft font-semibold"
                    : "hover:bg-muted",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-px flex size-5 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-bold",
                    isDone
                      ? "border-success bg-success text-success-foreground"
                      : i === current
                        ? "border-primary text-primary-ink"
                        : "border-muted-foreground/40 text-muted-foreground",
                  )}
                >
                  {isDone ? (
                    <Check className="size-3" strokeWidth={3} />
                  ) : (
                    i + 1
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  {i === 0 ? "What you'll do" : s.title}
                  {isDone && <span className="sr-only"> (done)</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      {action && (
        <Tick
          label={action.title}
          eyebrow="Your action"
          checked={action.done}
          onChange={action.onToggle}
        />
      )}
      <OwnTasks lesson={lesson} />
    </section>
  );
}

function Tick({
  label,
  eyebrow,
  checked,
  onChange,
  after,
}: {
  label: string;
  eyebrow?: string;
  checked: boolean;
  onChange: (on: boolean) => void;
  after?: ReactNode;
}) {
  const id = useId();
  return (
    <div
      className={cn(
        "flex items-start gap-2.5 rounded-xl border px-2.5 py-2",
        checked ? "border-success bg-success-soft" : "bg-card",
      )}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={() => onChange(!checked)}
        className="accent-success mt-0.5 size-5 shrink-0 cursor-pointer"
      />
      <label htmlFor={id} className="min-w-0 flex-1 cursor-pointer text-sm">
        {eyebrow && (
          <span className="text-reward-ink block text-[11px] font-bold tracking-wide uppercase">
            {eyebrow}
          </span>
        )}
        <span
          className={cn("leading-snug", checked && "line-through opacity-70")}
        >
          {label}
        </span>
      </label>
      {after}
    </div>
  );
}

/** The learner's own tasks, added while reading this lesson. */
function OwnTasks({ lesson }: { lesson: string }) {
  const progress = useProgress();
  const [text, setText] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const mine = Object.entries(progress?.todos ?? {})
    .filter(
      ([key, r]) =>
        key.startsWith("own:") && r.lesson === lesson && !r.deleted && r.title,
    )
    .sort(
      (a, b) =>
        a[1].created.localeCompare(b[1].created) || a[0].localeCompare(b[0]),
    );

  const add = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text, "today", lesson);
    feedback("select");
    setText("");
    input.current?.focus();
  };

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold">My tasks for this lesson</h3>
      {mine.length > 0 && (
        <ul className="space-y-1.5">
          {mine.map(([key, r]) => (
            <li key={key}>
              <Tick
                label={r.title!}
                checked={Boolean(r.done)}
                onChange={(on) => {
                  setTodoDone(key, on);
                  if (on) feedback("tick");
                }}
                after={
                  <button
                    type="button"
                    onClick={() => deleteTodo(key)}
                    aria-label={`Delete "${r.title}"`}
                    className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 -my-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-[3px]"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                }
              />
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={add} className="flex gap-2">
        <label htmlFor={id} className="sr-only">
          Add a task
        </label>
        <input
          id={id}
          ref={input}
          value={text}
          maxLength={140}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task…"
          className="bg-background placeholder:text-muted-foreground focus-visible:ring-ring/50 h-10 min-w-0 flex-1 rounded-xl border px-3 text-sm outline-none focus-visible:ring-[3px]"
        />
        <button
          type="submit"
          aria-label="Add task"
          disabled={!text.trim()}
          className="bg-primary text-primary-foreground focus-visible:ring-ring/50 inline-flex size-10 shrink-0 items-center justify-center rounded-xl outline-none focus-visible:ring-[3px] disabled:opacity-40"
        >
          <Plus className="size-4" aria-hidden="true" />
        </button>
      </form>
      <p className="text-muted-foreground text-xs">
        Also on your{" "}
        <Link
          href="/learn/todo"
          className="text-primary-ink font-semibold underline-offset-2 hover:underline"
        >
          To-do list
        </Link>
        .
      </p>
    </div>
  );
}

/** "My notes" for this lesson: the learner's own summary, kept private. */
export function NotesPanel({
  value,
  onSave,
  rows = 10,
}: {
  value: string;
  onSave: (text: string) => boolean;
  rows?: number;
}) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className="space-y-3">
      <h2
        id={headingId}
        className="flex items-center gap-2 text-sm font-bold tracking-wide uppercase"
      >
        <NotebookPen className="text-primary-ink size-4" aria-hidden="true" />
        My notes
      </h2>
      <NoteBox
        label="What I learned, in my own words"
        hint="Kept on this device. Only you can see it."
        placeholder={"The 3 things I want to remember…\nWhat I'll do next…"}
        value={value}
        onSave={onSave}
        max={3000}
        rows={rows}
        savedText="Saved"
      />
      <Link
        href="/learn/notes"
        className="text-primary-ink inline-flex min-h-10 items-center text-sm font-semibold underline-offset-2 hover:underline"
      >
        All my notes
      </Link>
    </section>
  );
}

/** The official websites of the platforms the lesson names, one tap away. */
export function LinksPanel({ links }: { links: LessonLink[] }) {
  const headingId = useId();
  if (!links.length) return null;
  return (
    <section aria-labelledby={headingId} className="space-y-2">
      <h2
        id={headingId}
        className="flex items-center gap-2 text-sm font-bold tracking-wide uppercase"
      >
        <Link2 className="text-primary-ink size-4" aria-hidden="true" />
        Links in this lesson
      </h2>
      <ul className="space-y-1">
        {links.map((l) => (
          <li key={l.url}>
            <a
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:bg-muted focus-visible:ring-ring/50 flex min-h-10 items-center gap-2 rounded-xl px-2 py-1.5 text-sm outline-none focus-visible:ring-[3px]"
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">{l.name}</span>
                <span className="text-muted-foreground block truncate text-xs">
                  {hostOf(l.url)}
                </span>
              </span>
              <ExternalLink
                className="text-muted-foreground size-4 shrink-0"
                aria-hidden="true"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function hostOf(url: string) {
  try {
    const u = new URL(url);
    return (u.hostname + u.pathname).replace(/^www\./, "").replace(/\/$/, "");
  } catch {
    return url;
  }
}

/**
 * Phone and tablet: the same notes, tasks and links in a sheet that opens
 * from the lesson header.
 */
export function SideSheet({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => {
    dialog.current?.close();
  };
  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
        aria-label="My notes and tasks"
        className="focus-visible:ring-ring/50 inline-flex size-11 shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-[3px] lg:hidden"
      >
        <NotebookPen className="size-5" aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        aria-label="My notes and tasks"
        className="bg-background text-foreground m-0 mt-auto max-h-[88dvh] w-full max-w-none rounded-t-3xl border-t p-0 backdrop:bg-black/40 sm:mx-auto sm:max-w-xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-inherit px-4 py-2">
          <p className="font-semibold">My notes and tasks</p>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="focus-visible:ring-ring/50 inline-flex size-11 items-center justify-center rounded-full outline-none focus-visible:ring-[3px]"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="space-y-8 px-4 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          {open && children}
        </div>
      </dialog>
    </>
  );
}
