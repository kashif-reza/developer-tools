import { AlertCircle, Check, Copy, Download, RefreshCw } from "lucide-react";

import { useEffect, useState } from "react";

import { generateUuids } from "@/lib/dev-tools";

import { downloadText } from "@/lib/file-utils";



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

function UuidGeneratorTool() {
  const [countInput, setCountInput] = useState("5");
  const [uppercase, setUppercase] = useState(false);
  const [hyphens, setHyphens] = useState(true);
  const [braces, setBraces] = useState(false);
  const [quotes, setQuotes] = useState(false);
  const [seedCounter, setSeedCounter] = useState(0);
  const [result, setResult] = useState<{
    ok: boolean;
    uuids: string[];
    error?: string;
  }>({ ok: true, uuids: [] });

  useEffect(() => {
    const parsedCount = Number.parseInt(countInput, 10);
    setResult(
      generateUuids(parsedCount, {
        uppercase,
        hyphens,
        braces,
        quotes,
      }),
    );
  }, [countInput, uppercase, hyphens, braces, quotes, seedCounter]);

  const outputText = result.ok ? result.uuids.join("\n") : "";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-muted/40 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            Quantity (1–500)
            <input
              type="number"
              min={1}
              max={500}
              aria-label="UUID Quantity"
              value={countInput}
              onChange={(e) => setCountInput(e.target.value)}
              className="w-24 rounded-xl border bg-card px-3 py-1.5 font-mono text-sm text-foreground"
            />
          </label>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border bg-card px-3 py-1.5 text-sm font-medium">
            <input
              type="checkbox"
              checked={hyphens}
              onChange={(e) => setHyphens(e.target.checked)}
              className="h-4 w-4 accent-foreground"
            />
            Hyphens
          </label>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border bg-card px-3 py-1.5 text-sm font-medium">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
              className="h-4 w-4 accent-foreground"
            />
            UPPERCASE
          </label>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border bg-card px-3 py-1.5 text-sm font-medium">
            <input
              type="checkbox"
              checked={braces}
              onChange={(e) => setBraces(e.target.checked)}
              className="h-4 w-4 accent-foreground"
            />
            {"{Braces}"}
          </label>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border bg-card px-3 py-1.5 text-sm font-medium">
            <input
              type="checkbox"
              checked={quotes}
              onChange={(e) => setQuotes(e.target.checked)}
              className="h-4 w-4 accent-foreground"
            />
            "Quotes"
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSeedCounter((c) => c + 1)}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden /> Regenerate UUIDs
          </button>
          <CopyButton text={outputText} label="Copy All" />
          <button
            type="button"
            disabled={!result.ok}
            onClick={() => downloadText(outputText, "uuids.txt")}
            className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" aria-hidden /> Download .txt
          </button>
        </div>
      </div>

      {!result.ok && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <span>{result.error}</span>
        </div>
      )}

      {result.ok && (
        <div className="rounded-2xl border bg-card p-4">
          <div className="flex items-center justify-between border-b pb-3 text-xs text-muted-foreground">
            <span>
              Generated {result.uuids.length} cryptographic v4{" "}
              {result.uuids.length === 1 ? "UUID" : "UUIDs"} via Web Crypto API
            </span>
          </div>
          <ul className="mt-3 max-h-96 divide-y overflow-y-auto font-mono text-sm">
            {result.uuids.map((id, idx) => (
              <li
                key={`${id}-${idx}`}
                className="flex items-center justify-between py-2 first:pt-0 last:pb-0"
              >
                <span className="truncate text-foreground">{id}</span>
                <CopyButton text={id} label="Copy" />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function UuidGeneratorWorkspace() {
  return <UuidGeneratorTool />;
}
