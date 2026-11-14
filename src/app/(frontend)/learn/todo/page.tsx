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
            <TodoList />
          </Screen>
        )}
      </Gate>
    </Suspense>
  );
}
