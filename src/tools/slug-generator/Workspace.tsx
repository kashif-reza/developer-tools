import { useState } from "react";

import { generateUrlSlug } from "@/lib/release1-tools";



export function SlugGeneratorWorkspace() {
  const [input, setInput] = useState(
    "10 Proven Ways to Speed Up Your React & TypeScript Build in 2026!",
  );
  const [separator, setSeparator] = useState<"-" | "_">("-");
  const [lowercase, setLowercase] = useState(true);
  const [removeStopWords, setRemoveStopWords] = useState(false);

  const slug = generateUrlSlug(input, {
    separator,
    lowercase,
    removeStopWords,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-4 rounded-2xl border bg-muted/40 p-4 text-xs font-medium">
        <label className="flex items-center gap-2">
          Separator:
          <select
            value={separator}
            onChange={(e) => setSeparator(e.target.value === "_" ? "_" : "-")}
            className="rounded-lg border bg-card px-2.5 py-1 font-mono"
          >
            <option value="-">Hyphen (-)</option>
            <option value="_">Underscore (_)</option>
          </select>
        </label>
        <label className="inline-flex items-center gap-1.5">
          <input
            type="checkbox"
            checked={lowercase}
            onChange={(e) => setLowercase(e.target.checked)}
          />
          Force lowercase
        </label>
        <label className="inline-flex items-center gap-1.5">
          <input
            type="checkbox"
            checked={removeStopWords}
            onChange={(e) => setRemoveStopWords(e.target.checked)}
          />
          Strip common English stop words
        </label>
      </div>

      <div>
        <label className="block text-xs font-semibold text-muted-foreground">
          Article or Page Title
        </label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="mt-1 w-full rounded-2xl border bg-background px-4 py-3 text-sm"
        />
      </div>

      <div className="rounded-2xl bg-primary p-5 text-primary-foreground">
        <p className="text-xs font-bold uppercase opacity-80">Generated URL Slug</p>
        <p className="mt-1 font-mono text-xl font-extrabold">/{slug}</p>
      </div>
    </div>
  );
}