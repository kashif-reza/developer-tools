import { AlertCircle, Check, Copy, Download, Sparkles, Trash2 } from "lucide-react";

import { useState } from "react";

import { formatJson } from "@/lib/dev-tools";

import { downloadText, formatBytes } from "@/lib/file-utils";



function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      disabled={!text}
      onClick={() => void handleCopy()}
      className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted disabled:opacity-40"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-foreground" aria-hidden />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden />
          {label}
        </>
      )}
    </button>
  );
}

const SAMPLE_JSON = `{
  "platform": "WebTools",
  "privacyFirst": true,
  "categories": ["file-tools", "data-tools", "business-tools", "developer-tools", "student-tools"],
  "limits": {
    "serverUploads": 0,
    "accountRequired": false
  }
}`;

function JsonFormatterTool() {
  const [input, setInput] = useState("");
  const [indent, setIndent] = useState<2 | 4 | "tab">(2);
  const [minify, setMinify] = useState(false);
  const [sortKeys, setSortKeys] = useState(false);

  const result = input.trim() ? formatJson(input, { indent, minify, sortKeys }) : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-muted/40 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            Indentation
            <select
              aria-label="Indentation"
              value={String(indent)}
              disabled={minify}
              onChange={(e) => {
                const v = e.target.value;
                setIndent(v === "tab" ? "tab" : v === "4" ? 4 : 2);
              }}
              className="rounded-xl border bg-card px-3 py-1.5 text-sm font-medium text-foreground"
            >
              <option value="2">2 Spaces</option>
              <option value="4">4 Spaces</option>
              <option value="tab">Tabs</option>
            </select>
          </label>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border bg-card px-3 py-1.5 text-sm font-medium">
            <input
              type="checkbox"
              checked={minify}
              onChange={(e) => setMinify(e.target.checked)}
              className="h-4 w-4 accent-foreground"
            />
            Minify output
          </label>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border bg-card px-3 py-1.5 text-sm font-medium">
            <input
              type="checkbox"
              checked={sortKeys}
              onChange={(e) => setSortKeys(e.target.checked)}
              className="h-4 w-4 accent-foreground"
            />
            Sort keys (A–Z)
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setInput(SAMPLE_JSON)}
            className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden /> Sample JSON
          </button>
          <button
            type="button"
            disabled={!input}
            onClick={() => setInput("")}
            className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground disabled:opacity-40"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden /> Clear
          </button>
        </div>
      </div>

      {result && !result.ok && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <div>
            <p className="font-semibold">Invalid JSON Syntax</p>
            <p className="mt-0.5">{result.error}</p>
            {(result.line !== undefined || result.column !== undefined) && (
              <p className="mt-1 text-xs font-medium">
                Detected near line {result.line ?? "?"}, column {result.column ?? "?"}.
              </p>
            )}
          </div>
        </div>
      )}

      {result && result.ok && (
        <div
          role="status"
          className="flex items-center justify-between rounded-2xl border bg-primary/25 px-4 py-2.5 text-sm font-medium text-foreground"
        >
          <span className="inline-flex items-center gap-2">
            <Check className="h-4 w-4" aria-hidden /> Valid JSON
          </span>
          {result.byteSize !== undefined && (
            <span className="text-xs text-muted-foreground">
              Formatted size: {formatBytes(result.byteSize)}
            </span>
          )}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col space-y-2">
          <div className="flex min-h-8 items-center justify-between">
            <label htmlFor="json-input" className="text-sm font-semibold text-foreground">
              Raw JSON Input
            </label>
            <span className="text-xs text-muted-foreground">{input.length} chars</span>
          </div>
          <textarea
            id="json-input"
            rows={14}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Paste or type JSON here (e.g. {"hello": "world"})...'
            className="w-full rounded-2xl border bg-background p-4 font-mono text-sm text-foreground outline-none focus:border-foreground"
          />
        </div>

        <div className="flex flex-col space-y-2">
          <div className="flex min-h-8 items-center justify-between">
            <label htmlFor="json-output" className="text-sm font-semibold text-foreground">
              Formatted Output
            </label>
            <div className="flex items-center gap-2">
              <CopyButton text={result?.ok ? result.output : ""} label="Copy JSON" />
              <button
                type="button"
                disabled={!result?.ok}
                onClick={() => {
                  if (result?.ok) {
                    downloadText(result.output, "formatted.json", "application/json;charset=utf-8");
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted disabled:opacity-40"
              >
                <Download className="h-3.5 w-3.5" aria-hidden /> Download
              </button>
            </div>
          </div>
          <textarea
            id="json-output"
            rows={14}
            readOnly
            value={result?.ok ? result.output : ""}
            placeholder="Formatted or minified JSON will appear here..."
            className="w-full rounded-2xl border bg-muted/30 p-4 font-mono text-sm text-foreground outline-none"
          />
        </div>
      </div>
    </div>
  );
}

export function JsonFormatterWorkspace() {
  return <JsonFormatterTool />;
}
