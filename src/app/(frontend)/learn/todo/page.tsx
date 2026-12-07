import { NotebookPen } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { Screen } from "@/components/app/screen";
import { TodoList } from "@/components/app/todo-list";

export const metadata = { title: "To-do" };

export default function TodoPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Gate next="/learn/todo">
        {() => (
          <Screen title="To-do" eyebrow="What you'll actually do">
            <Link
              href="/learn/notes"
              className="bg-card focus-visible:ring-ring/50 mt-4 flex min-h-12 items-center gap-3 rounded-2xl border px-4 py-2 outline-none focus-visible:ring-[3px]"
            >
              <NotebookPen
                className="text-primary-ink size-5 shrink-0"
                aria-hidden="true"
              />
              <span className="flex-1 font-semibold">My notes</span>
              <span className="text-muted-foreground hidden text-sm sm:inline">
                What you learned in each lesson
              </span>
            </Link>
            <TodoList />
          </Screen>
        )}
      </Gate>
    </Suspense>
  );
}
