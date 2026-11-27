import { AlertCircle, ArrowLeftRight, Check, Copy, Sparkles, Trash2 } from "lucide-react";

import { useState } from "react";

import { decodeBase64Text, encodeBase64Text } from "@/lib/dev-tools";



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

function Base64CodecTool() {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [urlSafe, setUrlSafe] = useState(false);
  const [input, setInput] = useState("");

  const result =
    input.trim() === ""
      ? null
      : mode === "encode"
        ? encodeBase64Text(input, urlSafe)
        : decodeBase64Text(input);

  const sampleValue =
    mode === "encode"
      ? "IJM — Private browser-side utilities (100% local UTF-8 ✓)"
      : "SUpNIOKAlCBQcml2YXRlIGJyb3dzZXItc2lkZSB1dGlsaXRpZXMgKDEwMCUgbG9jYWwgVVRGLTgg4pyTKQ==";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-muted/40 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Base64 operation mode"
            className="inline-flex rounded-full border bg-card p-1"
          >
            <button
              type="button"
              onClick={() => setMode("encode")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                mode === "encode"
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              Encode to Base64
            </button>
            <button
              type="button"
              onClick={() => setMode("decode")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                mode === "decode"
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              Decode from Base64
            </button>
          </div>

          {mode === "encode" && (
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border bg-card px-3 py-1.5 text-sm font-medium">
              <input
                type="checkbox"
                checked={urlSafe}
                onChange={(e) => setUrlSafe(e.target.checked)}
                className="h-4 w-4 accent-foreground"
              />
              URL-safe Base64 (- and _ without =)
            </label>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!result?.ok}
            onClick={() => {
              if (result?.ok) {
                setInput(result.output);
                setMode(mode === "encode" ? "decode" : "encode");
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted disabled:opacity-40"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden /> Swap Input & Output
          </button>
          <button
            type="button"
            onClick={() => setInput(sampleValue)}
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
          <div className="flex min-h-8 items-center justify-between">
            <label htmlFor="b64-input" className="block text-sm font-semibold text-foreground">
              {mode === "encode" ? "Plain Text (UTF-8)" : "Base64 String"}
            </label>
          </div>
          <textarea
            id="b64-input"
            rows={10}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              mode === "encode"
                ? "Enter plain text to encode into Base64..."
                : "Paste Base64 string to decode back into UTF-8 text..."
            }
            className="w-full rounded-2xl border bg-background p-4 font-mono text-sm text-foreground outline-none focus:border-foreground"
          />
        </div>

        <div className="space-y-2">
          <div className="flex min-h-8 items-center justify-between">
            <label htmlFor="b64-output" className="text-sm font-semibold text-foreground">
              {mode === "encode" ? "Base64 Output" : "Decoded Plain Text"}
            </label>
            <CopyButton text={result?.ok ? result.output : ""} />
          </div>
          <textarea
            id="b64-output"
            rows={10}
            readOnly
            value={result?.ok ? result.output : ""}
            placeholder="Result will appear here automatically..."
            className="w-full rounded-2xl border bg-muted/30 p-4 font-mono text-sm text-foreground outline-none"
          />
        </div>
      </div>
    </div>
  );
}

export function Base64CodecWorkspace() {
  return <Base64CodecTool />;
}
