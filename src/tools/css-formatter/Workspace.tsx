import { Check, Copy, Download } from "lucide-react";

import { useState } from "react";

import { downloadText } from "@/lib/file-utils";

import { formatCssStylesheet } from "@/lib/release3-tools";



function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      disabled={!text}
      onClick={() => {
        if (!text) return;
        void navigator.clipboard?.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }}
      className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted disabled:opacity-40"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5" aria-hidden /> Copied
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden /> {label}
        </>
      )}
    </button>
  );
}

function CssFormatterTool() {
  const [rawCss, setRawCss] = useState(
    `:root{--brand:#d6f538;--ink:#111113}.card{padding:24px;background:#fff;border-radius:16px;display:flex;align-items:center}`,
  );
  const [indentSize, setIndentSize] = useState<2 | 4>(2);
  const [sortProperties, setSortProperties] = useState(true);

  const formatted = formatCssStylesheet(rawCss, { indentSize, sortProperties });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-muted/40 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 rounded-xl border bg-card px-3 py-1.5 text-xs font-semibold">
            <span>Indent:</span>
            <select
              aria-label="CSS indent spaces"
              value={indentSize}
              onChange={(e) => setIndentSize(Number(e.target.value) as 2 | 4)}
              className="bg-transparent text-xs outline-none"
            >
              <option value={2}>2 Spaces</option>
              <option value={4}>4 Spaces</option>
            </select>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border bg-card px-3 py-1.5 text-xs font-semibold">
            <input
              type="checkbox"
              checked={sortProperties}
              onChange={(e) => setSortProperties(e.target.checked)}
              className="h-4 w-4 accent-foreground"
            />
            Sort CSS declarations alphabetically
          </label>
        </div>

        <span className="text-xs font-semibold text-muted-foreground">
          {formatted.ruleCount} rules • {formatted.customPropCount} CSS variables
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="css-fmt-input" className="text-sm font-semibold">
            Minified or Unformatted CSS
          </label>
          <textarea
            id="css-fmt-input"
            rows={12}
            value={rawCss}
            onChange={(e) => setRawCss(e.target.value)}
            className="w-full rounded-2xl border bg-background p-4 font-mono text-xs outline-none focus:border-foreground"
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="css-fmt-output" className="text-sm font-semibold">
              Beautified CSS Output
            </label>
            <div className="flex items-center gap-2">
              <CopyButton text={formatted.output} />
              <button
                type="button"
                onClick={() =>
                  downloadText(formatted.output, "styles.css", "text/css;charset=utf-8")
                }
                className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3.5 py-1.5 text-xs font-semibold text-background"
              >
                <Download className="h-3.5 w-3.5" aria-hidden /> .CSS
              </button>
            </div>
          </div>
          <textarea
            id="css-fmt-output"
            readOnly
            rows={12}
            value={formatted.output}
            className="w-full rounded-2xl border bg-muted/30 p-4 font-mono text-xs outline-none"
          />
        </div>
      </div>
    </div>
  );
}

export function CssFormatterWorkspace() {
  return <CssFormatterTool />;
}
