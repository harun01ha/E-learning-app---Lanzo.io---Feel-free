/**
 * The learner's to-do list: every lesson action still to do, plus the
 * learner's own to-dos. Both can be split into small steps.
 *
 * Lesson actions come from progress (`open` and `built`); this only keeps
 * what the learner added on top: small steps, Today or Later, own to-dos.
 * Records are keyed `lesson:<slug>` for a lesson action and `own:<id>` for
 * the learner's own, and carry `updated` so two phones can be merged.
 */

export type TodoStep = { id: string; text: string; done: boolean };

export type TodoRecord = {
  /** Own to-dos only: what to do. */
  title?: string;
  when?: "today" | "later";
  steps?: TodoStep[];
  /** Own to-dos only: the day it was ticked off. */
  done?: string | null;
  /** The day it was added. */
  created: string;
  /** Milliseconds since 1970: the newest change wins when merging. */
  updated: number;
  /** Deleted: kept so the other phone deletes it too. */
  deleted?: boolean;
  /** Own to-dos added inside a lesson: that lesson's slug. */
  lesson?: string;
};

export type TodoItem = {
  id: string;
  kind: "lesson" | "own";
  title: string;
  /** Lesson actions: the lesson it comes from, to reread it. */
  lesson?: { slug: string; route: string; title: string };
  when: "today" | "later";
  steps: TodoStep[];
  /** The day it was done, or null while open. */
  done: string | null;
  /** The day it was added, for ordering. */
  day: string;
};

type OpenLike = { route: string; title: string; action: string; day: string };
type BuiltLike = { route: string; title: string; outcome: string; day: string };

export function lessonTodoId(slug: string) {
  return `lesson:${slug}`;
}

/**
 * All to-dos, open ones first (oldest first, so nothing is forgotten),
 * then done ones (newest first).
 */
export function todoItems(input: {
  open: Record<string, OpenLike>;
  built: Record<string, BuiltLike>;
  todos: Record<string, TodoRecord>;
}): TodoItem[] {
  const items: TodoItem[] = [];
  for (const [slug, a] of Object.entries(input.open)) {
    if (input.built[slug]) continue;
    const r = input.todos[lessonTodoId(slug)];
    items.push({
      id: lessonTodoId(slug),
      kind: "lesson",
      title: a.action,
      lesson: { slug, route: a.route, title: a.title },
      when: r?.when ?? "today",
      steps: r?.steps ?? [],
      done: null,
      day: a.day,
    });
  }
  // Lesson actions done, but only ones that were on the list (with a
  // record), so a lesson ticked inside the lesson doesn't flood it.
  for (const [slug, b] of Object.entries(input.built)) {
    const r = input.todos[lessonTodoId(slug)];
    if (!r || r.deleted) continue;
    items.push({
      id: lessonTodoId(slug),
      kind: "lesson",
      title: b.outcome || b.title,
      lesson: { slug, route: b.route, title: b.title },
      when: r.when ?? "today",
      steps: r.steps ?? [],
      done: b.day,
      day: r.created,
    });
  }
  for (const [id, r] of Object.entries(input.todos)) {
    if (!id.startsWith("own:") || r.deleted || !r.title) continue;
    items.push({
      id,
      kind: "own",
      title: r.title,
      when: r.when ?? "today",
      steps: r.steps ?? [],
      done: r.done ?? null,
      day: r.created,
    });
  }
  const open = items
    .filter((i) => !i.done)
    .sort((a, b) => a.day.localeCompare(b.day) || a.id.localeCompare(b.id));
  const done = items
    .filter((i) => i.done)
    .sort((a, b) => b.done!.localeCompare(a.done!));
  return [...open, ...done];
}

/** Open to-dos, Today first, for Home. */
export function topTodos(items: TodoItem[], count = 3) {
  const open = items.filter((i) => !i.done);
  return [
    ...open.filter((i) => i.when === "today"),
    ...open.filter((i) => i.when === "later"),
  ].slice(0, count);
}

/** Two phones' lists joined: for each to-do the newest change wins. */
export function mergeTodos(
  local: Record<string, TodoRecord> | undefined,
  remote: Record<string, TodoRecord> | undefined,
): Record<string, TodoRecord> | undefined {
  if (!local || !remote) return local ?? remote;
  const out = { ...remote };
  for (const [id, r] of Object.entries(local))
    if (!out[id] || r.updated >= out[id].updated) out[id] = r;
  return out;
}
