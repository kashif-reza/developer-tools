import { ArrowLeftRight, Check, Copy, Sparkles, Trash2 } from "lucide-react";

import { useState } from "react";

import { computeLineDiff } from "@/lib/dev-tools";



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

const SAMPLE_DIFF_OLD = `function calculateTotal(items) {
  let subtotal = 0;
  for (const item of items) {
    subtotal += item.price * item.qty;
  }
  return subtotal;
}`;

const SAMPLE_DIFF_NEW = `function calculateTotal(items, taxRate = 0.15) {
  let subtotal = 0;
  for (const item of items) {
    subtotal += item.unitPrice * item.quantity;
  }
  const tax = subtotal * taxRate;
  return subtotal + tax;
}`;

function DiffCheckerTool() {
  const [original, setOriginal] = useState("");
  const [modified, setModified] = useState("");
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(false);
  const [ignoreCase, setIgnoreCase] = useState(false);

  const hasContent = original !== "" || modified !== "";
  const diff = hasContent
    ? computeLineDiff(original, modified, { ignoreWhitespace, ignoreCase })
    : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-muted/40 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border bg-card px-3 py-1.5 text-sm font-medium">
            <input
              type="checkbox"
              checked={ignoreWhitespace}
              onChange={(e) => setIgnoreWhitespace(e.target.checked)}
              className="h-4 w-4 accent-foreground"
            />
            Ignore extra whitespace
          </label>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border bg-card px-3 py-1.5 text-sm font-medium">
            <input
              type="checkbox"
              checked={ignoreCase}
              onChange={(e) => setIgnoreCase(e.target.checked)}
              className="h-4 w-4 accent-foreground"
            />
            Ignore case
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!hasContent}
            onClick={() => {
              const temp = original;
              setOriginal(modified);
              setModified(temp);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted disabled:opacity-40"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden /> Swap Texts
          </button>
          <button
            type="button"
            onClick={() => {
              setOriginal(SAMPLE_DIFF_OLD);
              setModified(SAMPLE_DIFF_NEW);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden /> Load Sample
          </button>
          <button
            type="button"
            disabled={!hasContent}
            onClick={() => {
              setOriginal("");
              setModified("");
            }}
            className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground disabled:opacity-40"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden /> Clear
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="diff-original" className="block text-sm font-semibold text-foreground">
            Original Text
          </label>
          <textarea
            id="diff-original"
            rows={10}
            value={original}
            onChange={(e) => setOriginal(e.target.value)}
            placeholder="Paste original text here..."
            className="w-full rounded-2xl border bg-background p-4 font-mono text-sm text-foreground outline-none focus:border-foreground"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="diff-modified" className="block text-sm font-semibold text-foreground">
            Modified Text
          </label>
          <textarea
            id="diff-modified"
            rows={10}
            value={modified}
            onChange={(e) => setModified(e.target.value)}
            placeholder="Paste modified text here..."
            className="w-full rounded-2xl border bg-background p-4 font-mono text-sm text-foreground outline-none focus:border-foreground"
          />
        </div>
      </div>

      {diff && (
        <div className="rounded-3xl border bg-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="rounded-full bg-primary/40 px-3 py-1 text-foreground">
                +{diff.added} added
              </span>
              <span className="rounded-full bg-destructive/15 px-3 py-1 text-destructive">
                -{diff.removed} removed
              </span>
              <span className="rounded-full bg-muted px-3 py-1 text-muted-foreground">
                {diff.unchanged} unchanged
              </span>
            </div>
            <CopyButton text={diff.unifiedPatch} label="Copy Unified Diff" />
          </div>

          <div className="mt-4 overflow-x-auto rounded-2xl border bg-background font-mono text-xs">
            {diff.lines.map((line, idx) => {
              const rowStyle =
                line.type === "added"
                  ? "bg-primary/25 text-foreground"
                  : line.type === "removed"
                    ? "bg-destructive/15 text-destructive"
                    : "text-foreground/80";
              const prefix = line.type === "added" ? "+" : line.type === "removed" ? "-" : " ";
              return (
                <div
                  key={idx}
                  className={`grid grid-cols-[3rem_3rem_1.5rem_1fr] items-baseline border-b px-3 py-1 last:border-b-0 ${rowStyle}`}
                >
                  <span className="select-none text-right pr-2 text-muted-foreground">
                    {line.oldLineNumber ?? ""}
                  </span>
                  <span className="select-none text-right pr-2 text-muted-foreground">
                    {line.newLineNumber ?? ""}
                  </span>
                  <span className="select-none font-bold">{prefix}</span>
                  <span className="whitespace-pre-wrap break-all">{line.text || " "}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function DiffCheckerWorkspace() {
  return <DiffCheckerTool />;
}
