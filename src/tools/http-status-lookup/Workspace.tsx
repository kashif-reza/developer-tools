import { useState } from "react";

import { searchHttpStatusCodes } from "@/lib/release1-tools";



export function HttpStatusLookupWorkspace() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<"all" | "1xx" | "2xx" | "3xx" | "4xx" | "5xx">("all");
  const items = searchHttpStatusCodes(query, cat);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-muted/40 p-4">
        <input
          type="search"
          placeholder="Search by status code (e.g. 404, 502) or keyword..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full max-w-md rounded-xl border bg-card px-4 py-2 text-xs"
        />
        <div className="flex flex-wrap gap-1.5">
          {(["all", "1xx", "2xx", "3xx", "4xx", "5xx"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold ${
                cat === c ? "bg-primary text-primary-foreground" : "border bg-card"
              }`}
            >
              {c.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.code} className="rounded-2xl border bg-background p-4 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-lg font-extrabold text-foreground">
                {item.code} {item.phrase}
              </span>
              <span className="rounded-full bg-muted px-2.5 py-0.5 font-mono text-[11px] font-bold">
                {item.category}
              </span>
            </div>
            <p className="text-xs text-foreground">{item.description}</p>
            <p className="text-[11px] text-muted-foreground">
              <strong>Common cause/use:</strong> {item.commonUse}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}