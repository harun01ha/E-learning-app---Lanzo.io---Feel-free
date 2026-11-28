"use client";

import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ListChecks,
  Plus,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";

import { lessonHref } from "@/lib/learn/route-math";
import { type TodoItem, todoItems, topTodos } from "@/lib/learn/todos";
import { cn } from "@/lib/utils";

import { feedback } from "./feedback";
import {
  addTodo,
  deleteTodo,
  type Progress,
  setTodoDone,
  setTodoSteps,
  updateTodo,
  useProgress,
} from "./progress";
import { Shark } from "./shark";
import { useT } from "@/components/app/i18n";

export function useTodos() {
  const progress = useProgress();
  if (!progress) return null;
  return itemsOf(progress);
}

function itemsOf(progress: Progress) {
  return todoItems({
    open: progress.open ?? {},
    built: progress.built,
    todos: progress.todos ?? {},
  });
}

const DONE_SHOWN = 10;

/** The To-do tab: add, tick, split into steps, Today or Later. */
export function TodoList() {
  const t = useT();
  const items = useTodos();
  const [showAllDone, setShowAllDone] = useState(false);
  if (!items)
    return <div className="bg-muted mt-6 h-48 animate-pulse rounded-3xl" />;

  const open = items.filter((i) => !i.done);
  const today = open.filter((i) => i.when === "today");
  const later = open.filter((i) => i.when === "later");
  const done = items.filter((i) => i.done);

  return (
    <>
      <AddTodo autoFocusHash />
      {!items.length ? (
        <div className="mt-8">
          <Shark
            moment="action"
            pose="go"
            line="Finish a lesson and its real action lands here. Add your own too."
            size="sm"
          />
          <ul className="text-muted-foreground mt-6 space-y-2 text-base leading-relaxed">
            <li>
              {t("· Every lesson ends with one real action: it comes here.")}
            </li>
            <li>{t("· Big task? Open it and split it into small steps.")}</li>
            <li>{t("· Not for today? Move it to Later.")}</li>
          </ul>
        </div>
      ) : (
        <>
          <Group title={t("Today")} items={today} empty="Nothing for today." />
          {later.length > 0 && <Group title={t("Later")} items={later} />}
          {done.length > 0 && (
            <section aria-labelledby="todo-done" className="mt-8">
              <h2
                id="todo-done"
                className="text-muted-foreground text-sm font-bold tracking-wide uppercase"
              >
                {t("Done · {n}", { n: done.length })}
              </h2>
              <ul className="mt-2 space-y-2">
                {(showAllDone ? done : done.slice(0, DONE_SHOWN)).map((i) => (
                  <li key={i.id}>
                    <TodoRow item={i} />
                  </li>
                ))}
              </ul>
              {done.length > DONE_SHOWN && !showAllDone && (
                <button
                  type="button"
                  onClick={() => setShowAllDone(true)}
                  className="text-primary-ink focus-visible:ring-ring/50 mt-2 inline-flex h-11 items-center rounded-full text-sm font-semibold outline-none focus-visible:ring-[3px]"
                >
                  {t("Show all {n}", { n: done.length })}
                </button>
              )}
            </section>
          )}
        </>
      )}
    </>
  );
}

function Group({
  title,
  items,
  empty,
}: {
  title: string;
  items: TodoItem[];
  empty?: string;
}) {
  const t = useT();
  const id = useId();
  return (
    <section aria-labelledby={id} className="mt-8">
      <h2
        id={id}
        className="text-muted-foreground text-sm font-bold tracking-wide uppercase"
      >
        {title} · {items.length}
      </h2>
      {items.length ? (
        <ul className="mt-2 space-y-2">
          {items.map((i) => (
            <li key={i.id}>
              <TodoRow item={i} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground mt-2 text-base">
          {empty && t(empty)}
        </p>
      )}
    </section>
  );
}

/** A box to add your own to-do. */
export function AddTodo({
  autoFocusHash = false,
  compact = false,
}: {
  autoFocusHash?: boolean;
  compact?: boolean;
}) {
  const t = useT();
  const [text, setText] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  useEffect(() => {
    if (autoFocusHash && window.location.hash === "#add")
      input.current?.focus();
  }, [autoFocusHash]);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text.slice(0, 200));
    feedback("select");
    setText("");
  };
  return (
    <form onSubmit={submit} className={cn("flex gap-2", !compact && "mt-6")}>
      <label htmlFor={id} className="sr-only">
        {t("New to-do")}
      </label>
      <input
        id={id}
        ref={input}
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={200}
        placeholder={t("Add your own to-do")}
        className="bg-card focus-visible:ring-ring/50 h-12 min-w-0 flex-1 rounded-full border px-4 text-base outline-none focus-visible:ring-[3px]"
      />
      <button
        type="submit"
        aria-label={t("Add")}
        className="bg-primary text-primary-foreground focus-visible:ring-ring/50 flex size-12 shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-[3px] disabled:opacity-50"
        disabled={!text.trim()}
      >
        <Plus className="size-5" aria-hidden="true" />
      </button>
    </form>
  );
}

function TickButton({ item, label }: { item: TodoItem; label: string }) {
  const done = Boolean(item.done);
  // A lesson action, once confirmed, is part of what you built: it stays done.
  const locked = done && item.kind === "lesson";
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={done}
      aria-label={label}
      disabled={locked}
      onClick={() => {
        setTodoDone(item.id, !done);
        if (!done) feedback("correct");
      }}
      className="focus-visible:ring-ring/50 -m-1.5 flex size-11 shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-[3px]"
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-7 items-center justify-center rounded-full border-2 transition-colors",
          done
            ? "bg-success border-success text-white"
            : "border-muted-foreground/50",
        )}
      >
        {done && <Check className="size-4" strokeWidth={3} />}
      </span>
    </button>
  );
}

function stepsLabel(item: TodoItem) {
  if (!item.steps.length) return null;
  const n = item.steps.filter((s) => s.done).length;
  return `${n} of ${item.steps.length} steps`;
}

/** One to-do: tick it, open it to split it into steps or move it. */
function TodoRow({ item }: { item: TodoItem }) {
  const t = useT();
  const [openDetails, setOpenDetails] = useState(false);
  const detailsId = useId();
  const steps = stepsLabel(item);
  return (
    <div
      className={cn(
        "bg-card rounded-2xl border px-3 py-2",
        item.done && "bg-muted/40",
      )}
    >
      <div className="flex items-start gap-2">
        <div className="pt-1">
          <TickButton item={item} label={item.title} />
        </div>
        <button
          type="button"
          aria-expanded={openDetails}
          aria-controls={detailsId}
          onClick={() => setOpenDetails(!openDetails)}
          className="focus-visible:ring-ring/50 flex min-h-11 min-w-0 flex-1 items-start gap-2 rounded-xl py-1.5 text-left outline-none focus-visible:ring-[3px]"
        >
          <span className="min-w-0 flex-1">
            <span
              className={cn(
                "block text-base leading-snug font-semibold [overflow-wrap:anywhere]",
                item.done && "text-muted-foreground line-through",
              )}
            >
              {item.title}
            </span>
            <span className="text-muted-foreground mt-0.5 flex flex-wrap gap-x-2 text-sm">
              {item.lesson && (
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="size-3.5" aria-hidden="true" />
                  {item.lesson.title}
                </span>
              )}
              {steps && <span>{steps}</span>}
            </span>
          </span>
          <ChevronDown
            className={cn(
              "text-muted-foreground mt-1 size-5 shrink-0 transition-transform",
              openDetails && "rotate-180",
            )}
            aria-hidden="true"
          />
          <span className="sr-only">
            {openDetails ? t("Hide details") : t("Show steps and options")}
          </span>
        </button>
      </div>
      {openDetails && (
        <div id={detailsId} className="pb-2 pl-11">
          <Steps item={item} />
          <div className="mt-3 flex flex-wrap gap-2">
            {item.lesson && (
              <Link
                href={lessonHref(item.lesson.route, item.lesson.slug)}
                className="focus-visible:ring-ring/50 inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold outline-none focus-visible:ring-[3px]"
              >
                <BookOpen className="size-4" aria-hidden="true" />
                {t("Open lesson")}
              </Link>
            )}
            {!item.done && (
              <button
                type="button"
                onClick={() =>
                  updateTodo(item.id, {
                    when: item.when === "today" ? "later" : "today",
                  })
                }
                className="focus-visible:ring-ring/50 inline-flex h-10 items-center rounded-full border px-4 text-sm font-semibold outline-none focus-visible:ring-[3px]"
              >
                {item.when === "today"
                  ? t("Move to Later")
                  : t("Move to Today")}
              </button>
            )}
            {item.kind === "own" && (
              <button
                type="button"
                onClick={() => deleteTodo(item.id)}
                className="text-muted-foreground focus-visible:ring-ring/50 inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold outline-none focus-visible:ring-[3px]"
              >
                <Trash2 className="size-4" aria-hidden="true" />
                {t("Delete")}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/** Small steps inside a to-do, with a box to add one. */
function Steps({ item }: { item: TodoItem }) {
  const t = useT();
  const [text, setText] = useState("");
  const id = useId();
  const save = (steps: TodoItem["steps"]) => setTodoSteps(item.id, steps);
  return (
    <div className="mt-1">
      {item.steps.length > 0 && (
        <ul className="space-y-0.5">
          {item.steps.map((s) => (
            <li key={s.id} className="flex items-center gap-1">
              <button
                type="button"
                role="checkbox"
                aria-checked={s.done}
                onClick={() => {
                  save(
                    item.steps.map((x) =>
                      x.id === s.id ? { ...x, done: !x.done } : x,
                    ),
                  );
                  if (!s.done) feedback("tick");
                }}
                className="focus-visible:ring-ring/50 flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-xl text-left outline-none focus-visible:ring-[3px]"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-5 shrink-0 items-center justify-center rounded-md border-2",
                    s.done
                      ? "bg-success border-success text-white"
                      : "border-muted-foreground/50",
                  )}
                >
                  {s.done && <Check className="size-3" strokeWidth={3} />}
                </span>
                <span
                  className={cn(
                    "text-base leading-snug",
                    s.done && "text-muted-foreground line-through",
                  )}
                >
                  {s.text}
                </span>
              </button>
              <button
                type="button"
                aria-label={t("Remove step: {step}", { step: s.text })}
                onClick={() => save(item.steps.filter((x) => x.id !== s.id))}
                className="text-muted-foreground focus-visible:ring-ring/50 flex size-11 shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-[3px]"
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {!item.done && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!text.trim()) return;
            save([
              ...item.steps,
              {
                id: Date.now().toString(36),
                text: text.trim().slice(0, 140),
                done: false,
              },
            ]);
            setText("");
          }}
          className="mt-1 flex gap-2"
        >
          <label htmlFor={id} className="sr-only">
            {t("Add a small step")}
          </label>
          <input
            id={id}
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={140}
            placeholder={
              item.steps.length
                ? t("Add another step")
                : t("Split it: add a small step")
            }
            className="bg-background focus-visible:ring-ring/50 h-11 min-w-0 flex-1 rounded-full border px-4 text-sm outline-none focus-visible:ring-[3px]"
          />
          <button
            type="submit"
            aria-label={t("Add step")}
            disabled={!text.trim()}
            className="focus-visible:ring-ring/50 flex size-11 shrink-0 items-center justify-center rounded-full border outline-none focus-visible:ring-[3px] disabled:opacity-50"
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </form>
      )}
    </div>
  );
}

/** Home: the top 3 open to-dos, ticked right there. */
export function TodayTodos({ className }: { className?: string }) {
  const t = useT();
  const items = useTodos();
  if (!items) return null;
  const top = topTodos(items);
  const open = items.filter((i) => !i.done).length;
  return (
    <section
      aria-labelledby="home-todos"
      className={cn("bg-card mt-4 rounded-3xl border p-5", className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-2">
        <h2
          id="home-todos"
          className="text-muted-foreground flex items-center gap-2 text-xs font-bold tracking-wide uppercase"
        >
          <span
            aria-hidden="true"
            className="flex size-7 items-center justify-center rounded-lg bg-rose-500 text-white"
          >
            <ListChecks className="size-4" />
          </span>
          {t("Your to-dos")}
          {open ? ` · ${open}` : ""}
        </h2>
        <Link
          href="/learn/todo"
          className="text-primary-ink focus-visible:ring-ring/50 -mr-2 inline-flex h-11 items-center gap-1 rounded-full px-2 text-sm font-semibold outline-none focus-visible:ring-[3px]"
        >
          {t("See all")}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      {top.length ? (
        <ul className="mt-1 space-y-1">
          {top.map((i) => (
            <li key={i.id} className="flex items-start gap-2">
              <div className="pt-0.5">
                <TickButton item={i} label={i.title} />
              </div>
              <Link
                href="/learn/todo"
                className="focus-visible:ring-ring/50 min-h-11 min-w-0 flex-1 rounded-xl py-1.5 outline-none focus-visible:ring-[3px]"
              >
                <span className="block leading-snug font-semibold [overflow-wrap:anywhere]">
                  {i.title}
                </span>
                <span className="text-muted-foreground block text-sm">
                  {[
                    i.lesson?.title,
                    stepsLabel(i),
                    i.when === "later" ? "Later" : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <>
          <p className="text-muted-foreground mt-2 text-base leading-snug">
            {t(
              "Nothing open. Each lesson's real action lands here, and you can add your own.",
            )}
          </p>
          <div className="mt-3">
            <AddTodo compact />
          </div>
        </>
      )}
    </section>
  );
}
