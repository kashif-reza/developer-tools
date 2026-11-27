import { Check, Copy } from "lucide-react";

import { useState } from "react";

import { formatBytes } from "@/lib/file-utils";

import { minifyCodeSource, type CodeMinifierLanguage } from "@/lib/release3-tools";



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

// ============================================================================
// 14 & 15. HTML/CSS/JS MINIFIER & CSS FORMATTER
// ============================================================================

const SAMPLE_CODE_BY_LANG: Record<CodeMinifierLanguage, string> = {
  html: `<!-- Main Hero Section -->\n<section class="hero-card">\n  <h1>   IJM Workspace   </h1>\n  <p>Fast, private, and 100% browser-based.</p>\n</section>`,
  css: `/* Primary Card Styles */\n.hero-card {\n  display: flex;\n  flex-direction: column;\n  padding: 24px;\n  background-color: #ffffff;\n  border-radius: 16px;\n}`,
  javascript: `// Compute discount total\nfunction calculateTotal(price, discountRate) {\n  const savings = price * discountRate;\n  return price - savings;\n}`,
};

function CodeMinifierTool() {
  const [language, setLanguage] = useState<CodeMinifierLanguage>("css");
  const [source, setSource] = useState(SAMPLE_CODE_BY_LANG.css);

  const res = minifyCodeSource(source, language);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-muted/40 p-4">
        <div className="flex items-center gap-2">
          {(["html", "css", "javascript"] as CodeMinifierLanguage[]).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => {
                setLanguage(lang);
                setSource(SAMPLE_CODE_BY_LANG[lang]);
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase ${
                language === lang
                  ? "bg-primary text-primary-foreground"
                  : "border bg-card text-foreground"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold">
          <span>Original: {formatBytes(res.originalBytes)}</span>
          <span>Minified: {formatBytes(res.minifiedBytes)}</span>
          <span className="rounded-full bg-primary px-3 py-1 text-primary-foreground">
            Saved {res.savingsPercent}% ({formatBytes(res.savedBytes)})
          </span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="minifier-input" className="text-sm font-semibold">
            Source {language.toUpperCase()} Code
          </label>
          <textarea
            id="minifier-input"
            rows={10}
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="w-full rounded-2xl border bg-background p-4 font-mono text-xs outline-none focus:border-foreground"
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="minifier-output" className="text-sm font-semibold">
              Minified Output
            </label>
            <CopyButton text={res.output} />
          </div>
          <textarea
            id="minifier-output"
            readOnly
            rows={10}
            value={res.output}
            className="w-full rounded-2xl border bg-muted/30 p-4 font-mono text-xs outline-none"
          />
        </div>
      </div>
    </div>
  );
}

export function CodeMinifierWorkspace() {
  return <CodeMinifierTool />;
}
