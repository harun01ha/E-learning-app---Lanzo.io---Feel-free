import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { Screen } from "@/components/app/screen";
import { TodoList } from "@/components/app/todo-list";
import { Tr } from "@/components/app/i18n";

export const metadata = { title: "To-do" };

export default function TodoPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Gate next="/learn/todo">
        {() => (
          <Screen
            title={<Tr>To-do</Tr>}
            eyebrow={<Tr>What you&apos;ll actually do</Tr>}
          >
            <TodoList />
          </Screen>
        )}
      </Gate>
    </Suspense>
  );
}
