import { useState } from "react";

import { explainAndPreviewCron } from "@/lib/release1-tools";



export function CronBuilderWorkspace() {
  const [expression, setExpression] = useState("*/15 9-17 * * 1-5");
  const res = explainAndPreviewCron(expression);

  const presets: [string, string][] = [
    ["*/5 * * * *", "Every 5 minutes"],
    ["0 * * * *", "Top of every hour"],
    ["0 9 * * 1-5", "Weekdays at 09:00 UTC"],
    ["0 0 * * 0", "Weekly on Sunday midnight"],
    ["0 0 1 * *", "Monthly on the 1st"],
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {presets.map(([expr, label]) => (
          <button
            key={expr}
            type="button"
            onClick={() => setExpression(expr)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
              expression === expr ? "bg-primary text-primary-foreground" : "bg-card hover:bg-muted"
            }`}
          >
            {label} ({expr})
          </button>
        ))}
      </div>

      <div>
        <label className="block text-xs font-semibold text-muted-foreground">
          5-Field Cron Expression (minute hour day-of-month month day-of-week)
        </label>
        <input
          type="text"
          value={expression}
          onChange={(e) => setExpression(e.target.value)}
          className="mt-1 w-full rounded-2xl border bg-background px-4 py-3 font-mono text-base font-bold"
        />
      </div>

      {!res.ok ? (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/40 bg-destructive/10 p-3.5 text-xs text-destructive"
        >
          {res.error}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-primary p-5 text-primary-foreground">
            <p className="text-xs font-bold uppercase">Schedule Explanation</p>
            <p className="mt-2 text-base font-bold">{res.summary}</p>
          </div>
          <div className="rounded-2xl border bg-background p-5">
            <p className="text-xs font-bold uppercase text-muted-foreground">
              Next Scheduled Runs (UTC)
            </p>
            <ul className="mt-2 space-y-1 font-mono text-xs">
              {res.nextRunsUtc.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}