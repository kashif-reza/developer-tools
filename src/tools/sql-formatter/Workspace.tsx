import { Check, Copy, Download, Sparkles } from "lucide-react";

import { useState } from "react";

import { downloadText } from "@/lib/file-utils";

import { formatSqlQuery } from "@/lib/release3-tools";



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
// 11. SQL FORMATTER
// ============================================================================

const SAMPLE_MESSY_SQL = `select u.id, u.email, count(o.id) as total_orders, sum(o.amount_usd) as lifetime_value from users u left join orders o on o.user_id = u.id where u.status = 'active' and o.created_at >= '2026-01-01' group by u.id, u.email having count(o.id) > 2 order by lifetime_value desc limit 25;`;

function SqlFormatterTool() {
  const [rawSql, setRawSql] = useState(SAMPLE_MESSY_SQL);
  const [keywordCase, setKeywordCase] = useState<"upper" | "lower" | "preserve">("upper");
  const [indentSize, setIndentSize] = useState<2 | 4>(2);
  const [compact, setCompact] = useState(false);

  const formatted = formatSqlQuery(rawSql, { keywordCase, indentSize, compact });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-muted/40 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 rounded-xl border bg-card px-3 py-1.5 text-xs font-semibold">
            <span>SQL Keywords:</span>
            <select
              aria-label="SQL keyword case"
              value={keywordCase}
              onChange={(e) => setKeywordCase(e.target.value as "upper" | "lower" | "preserve")}
              className="bg-transparent text-xs outline-none"
            >
              <option value="upper">UPPERCASE</option>
              <option value="lower">lowercase</option>
              <option value="preserve">Preserve Original</option>
            </select>
          </label>
          <label className="inline-flex items-center gap-2 rounded-xl border bg-card px-3 py-1.5 text-xs font-semibold">
            <span>Indent:</span>
            <select
              aria-label="SQL indentation"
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
              checked={compact}
              onChange={(e) => setCompact(e.target.checked)}
              className="h-4 w-4 accent-foreground"
            />
            Compact / Single-line
          </label>
        </div>

        <button
          type="button"
          onClick={() => setRawSql(SAMPLE_MESSY_SQL)}
          className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3.5 py-1.5 text-xs font-semibold hover:bg-muted"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden /> Sample SQL
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="sql-raw-input" className="text-sm font-semibold">
            Raw SQL Query
          </label>
          <textarea
            id="sql-raw-input"
            rows={12}
            value={rawSql}
            onChange={(e) => setRawSql(e.target.value)}
            className="w-full rounded-2xl border bg-background p-4 font-mono text-xs outline-none focus:border-foreground"
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="sql-formatted-output" className="text-sm font-semibold">
              Formatted SQL Output
            </label>
            <div className="flex items-center gap-2">
              <CopyButton text={formatted} />
              <button
                type="button"
                onClick={() => downloadText(formatted, "query.sql", "text/plain;charset=utf-8")}
                className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3.5 py-1.5 text-xs font-semibold text-background"
              >
                <Download className="h-3.5 w-3.5" aria-hidden /> .SQL
              </button>
            </div>
          </div>
          <textarea
            id="sql-formatted-output"
            readOnly
            rows={12}
            value={formatted}
            className="w-full rounded-2xl border bg-muted/30 p-4 font-mono text-xs outline-none"
          />
        </div>
      </div>
    </div>
  );
}

export function SqlFormatterWorkspace() {
  return <SqlFormatterTool />;
}
