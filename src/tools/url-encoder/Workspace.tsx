import { AlertCircle, ArrowLeftRight, Check, Copy, Sparkles, Trash2 } from "lucide-react";

import { useState } from "react";

import { decodeUrlText, encodeUrlText, type UrlEncodeMode } from "@/lib/dev-tools";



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

function UrlEncoderTool() {
  const [direction, setDirection] = useState<"encode" | "decode">("encode");
  const [mode, setMode] = useState<UrlEncodeMode>("component");
  const [input, setInput] = useState("");

  const result =
    input.trim() === ""
      ? null
      : direction === "encode"
        ? encodeUrlText(input, mode)
        : decodeUrlText(input, mode);

  const sampleText =
    direction === "encode"
      ? "https://example.com/tools?search=Merge PDF & Clean CSV#results"
      : "https%3A%2F%2Fijm.dev%2Ftools%3Fsearch%3DMerge%20PDF%20%26%20Clean%20CSV%23results";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-muted/40 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="URL operation direction"
            className="inline-flex rounded-full border bg-card p-1"
          >
            <button
              type="button"
              onClick={() => setDirection("encode")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                direction === "encode"
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              Encode URL
            </button>
            <button
              type="button"
              onClick={() => setDirection("decode")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                direction === "decode"
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              Decode URL
            </button>
          </div>

          <label className="flex min-w-0 flex-wrap items-center gap-2 text-sm font-medium text-foreground">
            <span>Mode</span>
            <select
              aria-label="URL Encoding Mode"
              value={mode}
              onChange={(e) => setMode(e.target.value === "uri" ? "uri" : "component")}
              className="w-full min-w-0 max-w-full rounded-xl border bg-card px-3 py-1.5 text-xs font-medium sm:w-auto sm:text-sm"
            >
              <option value="component">URI Component (escapes :, /, ?, &, =)</option>
              <option value="uri">Full URI (preserves URL structure)</option>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!result?.ok}
            onClick={() => {
              if (result?.ok) {
                setInput(result.output);
                setDirection(direction === "encode" ? "decode" : "encode");
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted disabled:opacity-40"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden /> Swap
          </button>
          <button
            type="button"
            onClick={() => setInput(sampleText)}
            className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden /> Sample Input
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
          <span>{result.error}</span>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="url-input" className="block text-sm font-semibold text-foreground">
            {direction === "encode" ? "Raw String / URL" : "Percent-Encoded Input"}
          </label>
          <textarea
            id="url-input"
            rows={8}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              direction === "encode"
                ? "Enter query parameter or URL to percent-encode..."
                : "Enter percent-encoded string (e.g. hello%20world)..."
            }
            className="w-full rounded-2xl border bg-background p-4 font-mono text-sm text-foreground outline-none focus:border-foreground"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="url-output" className="text-sm font-semibold text-foreground">
              {direction === "encode" ? "Encoded Output" : "Decoded Output"}
            </label>
            <CopyButton text={result?.ok ? result.output : ""} />
          </div>
          <textarea
            id="url-output"
            rows={8}
            readOnly
            value={result?.ok ? result.output : ""}
            placeholder="Output will appear here..."
            className="w-full rounded-2xl border bg-muted/30 p-4 font-mono text-sm text-foreground outline-none"
          />
        </div>
      </div>
    </div>
  );
}

export function UrlEncoderWorkspace() {
  return <UrlEncoderTool />;
}
