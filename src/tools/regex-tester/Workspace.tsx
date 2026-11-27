import { useState } from "react";

import { testRegularExpression } from "@/lib/release1-tools";



// ============================================================================
// Group 1D: Developer, Security, SEO & Image Quick Wins
// ============================================================================

export function RegexTesterWorkspace() {
  const [pattern, setPattern] = useState("([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})");
  const [flags, setFlags] = useState("gi");
  const [testString, setTestString] = useState(
    "Contact support@example.com or engineering@example.com for assistance.",
  );

  const res = testRegularExpression(pattern, flags, testString);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 rounded-2xl border bg-muted/40 p-4 sm:grid-cols-12">
        <div className="sm:col-span-9">
          <label className="block text-xs font-semibold text-muted-foreground">
            Regular Expression Pattern
          </label>
          <input
            type="text"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            className="mt-1 w-full rounded-xl border bg-card px-3.5 py-2 font-mono text-xs"
          />
        </div>
        <div className="sm:col-span-3">
          <label className="block text-xs font-semibold text-muted-foreground">
            Flags (g, i, m, s, u)
          </label>
          <input
            type="text"
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
            className="mt-1 w-full rounded-xl border bg-card px-3.5 py-2 font-mono text-xs"
          />
        </div>
      </div>

      {!res.ok && (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/40 bg-destructive/10 p-3.5 text-xs text-destructive"
        >
          {res.error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-muted-foreground">Test String</label>
          <textarea
            rows={8}
            value={testString}
            onChange={(e) => setTestString(e.target.value)}
            className="mt-1 w-full rounded-2xl border bg-background p-4 font-mono text-xs"
          />
        </div>

        <div className="rounded-2xl border bg-background p-4 space-y-3">
          <p className="text-xs font-bold">Matches Found ({res.matches.length})</p>
          {res.matches.length === 0 ? (
            <p className="text-xs text-muted-foreground">No matches found.</p>
          ) : (
            <div className="max-h-56 space-y-2 overflow-auto">
              {res.matches.map((m, idx) => (
                <div key={idx} className="rounded-xl border bg-muted/30 p-2.5 font-mono text-xs">
                  <p className="font-bold text-foreground">
                    Match #{idx + 1} (index {m.index}): &ldquo;{m.fullMatch}&rdquo;
                  </p>
                  {m.groups.length > 0 && (
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      Capture groups: {m.groups.map((g, gi) => `$${gi + 1}="${g}"`).join(", ")}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}