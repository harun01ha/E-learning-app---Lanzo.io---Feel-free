"use client";

import { useState } from "react";

type Report = {
  created: string[];
  updated: string[];
  warnings: string[];
  error?: string;
};

// Dashboard card: loads lesson drafts written in the repo into the CMS.
export function ImportContentButton() {
  const [state, setState] = useState<"idle" | "running" | "done">("idle");
  const [report, setReport] = useState<Report | null>(null);

  async function run() {
    setState("running");
    setReport(null);
    try {
      const res = await fetch("/api/import-content", {
        method: "POST",
        credentials: "include",
      });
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
      <h3 style={{ margin: 0 }}>Import lesson drafts</h3>
      <p style={{ margin: "0.5rem 0 1rem" }}>
        Loads the lessons Claude wrote in the repository as drafts. Published
        lessons are never changed and nothing is deleted.
      </p>
      <button
        type="button"
        className="btn btn--style-primary btn--size-medium"
        onClick={run}
        disabled={state === "running"}
      >
        {state === "running" ? "Importing…" : "Import drafts"}
      </button>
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
