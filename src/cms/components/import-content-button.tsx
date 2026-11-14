"use client";

import { useState } from "react";

type Report = {
  created: string[];
  updated: string[];
  warnings: string[];
  error?: string;
};

// Dashboard card: loads lessons written in the repo into the CMS, as drafts
// or published so they show in the app.
export function ImportContentButton() {
  const [state, setState] = useState<"idle" | "drafts" | "publish" | "done">(
    "idle",
  );
  const [report, setReport] = useState<Report | null>(null);
  const running = state === "drafts" || state === "publish";

  async function run(publish: boolean) {
    setState(publish ? "publish" : "drafts");
    setReport(null);
    try {
      const res = await fetch(
        `/api/import-content${publish ? "?publish=1" : ""}`,
        {
          method: "POST",
          credentials: "include",
        },
      );
      setReport((await res.json()) as Report);
    } catch {
      setReport({
        created: [],
        updated: [],
        warnings: [],
        error: "Network error",
      });
    }
    setState("done");
  }

  return (
    <div
      style={{
        marginTop: "2rem",
        padding: "1rem",
        border: "1px solid var(--theme-elevation-150)",
        borderRadius: 4,
      }}
    >
      <h3 style={{ margin: 0 }}>Import lessons</h3>
      <p style={{ margin: "0.5rem 0 1rem" }}>
        <strong>Import drafts</strong> loads the lessons Claude wrote in the
        repository as drafts to preview: the app doesn&apos;t change.{" "}
        <strong>Import and publish</strong> also publishes the routes, phases
        and lessons, so learners see them in the app within a minute. The
        repository version replaces edits made here to those lessons. Nothing is
        deleted.
      </p>
      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <button
          type="button"
          className="btn btn--style-secondary btn--size-medium"
          onClick={() => run(false)}
          disabled={running}
        >
          {state === "drafts" ? "Importing…" : "Import drafts"}
        </button>
        <button
          type="button"
          className="btn btn--style-primary btn--size-medium"
          onClick={() => run(true)}
          disabled={running}
        >
          {state === "publish" ? "Publishing…" : "Import and publish"}
        </button>
      </div>
      {report && (
        <div style={{ marginTop: "1rem" }}>
          {report.error ? (
            <p style={{ color: "var(--theme-error-500)" }}>{report.error}</p>
          ) : (
            <p>
              Created {report.created.length}, updated {report.updated.length}.
            </p>
          )}
          {report.warnings.length > 0 && (
            <ul>
              {report.warnings.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
