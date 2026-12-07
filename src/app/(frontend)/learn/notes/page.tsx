import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { type NoteLesson, NotesList } from "@/components/app/notes-list";
import { Screen } from "@/components/app/screen";
import { loadCatalog } from "@/lib/learn/catalog";
import { lessonHref, lessonsOf } from "@/lib/learn/route-math";

export const metadata = { title: "My notes" };

export default function NotesPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Gate next="/learn/notes">
        {async () => {
          // Titles and links for every lesson, in route order. The notes
          // themselves are only on this device, so the browser fills them in.
          const catalog = await loadCatalog();
          const lessons: Record<string, NoteLesson> = {};
          let order = 0;
          for (const route of [
            ...(catalog.setup ? [catalog.setup] : []),
            ...catalog.routes,
          ])
            for (const l of lessonsOf(route)) {
              // A shared lesson sits in several routes: the browser shows
              // it in the learner's own route.
              const at = {
                slug: route.slug,
                name: route.name,
                href: lessonHref(route.slug, l.slug),
              };
              const known = lessons[l.slug];
              if (known) known.routes.push(at);
              else
                lessons[l.slug] = {
                  title: l.title,
                  routes: [at],
                  order: order++,
                };
            }
          return (
            <Screen title="My notes" eyebrow="What you learned, in your words">
              <NotesList lessons={lessons} />
            </Screen>
          );
        }}
      </Gate>
    </Suspense>
  );
}
