import { Check, Copy, Database, Plus, Trash2 } from "lucide-react";

import { useState } from "react";

import { buildSqlQuery, type SqlWhereCondition } from "@/lib/release3-tools";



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
// 12. SQL QUERY BUILDER
// ============================================================================

function SqlQueryBuilderTool() {
  const [operation, setOperation] = useState<"SELECT" | "INSERT" | "UPDATE" | "DELETE">("SELECT");
  const [table, setTable] = useState("orders o");
  const [columnsInput, setColumnsInput] = useState(
    "o.id, o.customer_email, o.total_usd, c.country",
  );
  const [distinct, setDistinct] = useState(false);
  const [joinTable, setJoinTable] = useState("customers c");
  const [joinType, setJoinType] = useState<"INNER JOIN" | "LEFT JOIN" | "RIGHT JOIN">("LEFT JOIN");
  const [joinOn, setJoinOn] = useState("c.id = o.customer_id");
  const [where, setWhere] = useState<SqlWhereCondition[]>([
    { id: "w1", column: "o.status", operator: "=", value: "paid", conjunction: "AND" },
    { id: "w2", column: "o.total_usd", operator: ">=", value: "100", conjunction: "AND" },
  ]);
  const [groupBy, setGroupBy] = useState("");
  const [orderByColumn, setOrderByColumn] = useState("o.total_usd");
  const [orderByDirection, setOrderByDirection] = useState<"ASC" | "DESC">("DESC");
  const [limit, setLimit] = useState(50);

  const builtSql = buildSqlQuery({
    operation,
    table,
    columns: columnsInput.split(",").map((s) => s.trim()),
    distinct,
    joinTable,
    joinType,
    joinOn,
    where,
    groupBy,
    orderByColumn,
    orderByDirection,
    limit,
    insertOrUpdateValues: {
      customer_email: "ada@example.com",
      total_usd: "249.00",
      status: "paid",
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border bg-muted/40 p-4">
        {(["SELECT", "INSERT", "UPDATE", "DELETE"] as const).map((op) => (
          <button
            key={op}
            type="button"
            onClick={() => setOperation(op)}
            className={`rounded-full px-4 py-1.5 font-mono text-xs font-bold transition ${
              operation === op
                ? "bg-primary text-primary-foreground shadow-sm"
                : "border bg-card text-foreground"
            }`}
          >
            {op}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="sqlb-table" className="text-xs font-semibold">
                Target Table
              </label>
              <input
                id="sqlb-table"
                type="text"
                value={table}
                onChange={(e) => setTable(e.target.value)}
                className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
              />
            </div>
            {operation === "SELECT" && (
              <div>
                <label htmlFor="sqlb-cols" className="text-xs font-semibold">
                  Selected Columns (comma-separated)
                </label>
                <input
                  id="sqlb-cols"
                  type="text"
                  value={columnsInput}
                  onChange={(e) => setColumnsInput(e.target.value)}
                  className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
                />
              </div>
            )}
          </div>

          {operation === "SELECT" && (
            <div className="grid gap-3 rounded-2xl border bg-card p-4 sm:grid-cols-3">
              <div>
                <label htmlFor="sqlb-jointype" className="text-xs font-semibold">
                  Join Type
                </label>
                <select
                  id="sqlb-jointype"
                  value={joinType}
                  onChange={(e) =>
                    setJoinType(e.target.value as "INNER JOIN" | "LEFT JOIN" | "RIGHT JOIN")
                  }
                  className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
                >
                  <option value="LEFT JOIN">LEFT JOIN</option>
                  <option value="INNER JOIN">INNER JOIN</option>
                  <option value="RIGHT JOIN">RIGHT JOIN</option>
                </select>
              </div>
              <div>
                <label htmlFor="sqlb-jointable" className="text-xs font-semibold">
                  Join Table
                </label>
                <input
                  id="sqlb-jointable"
                  type="text"
                  value={joinTable}
                  onChange={(e) => setJoinTable(e.target.value)}
                  className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
                />
              </div>
              <div>
                <label htmlFor="sqlb-joinon" className="text-xs font-semibold">
                  ON Condition
                </label>
                <input
                  id="sqlb-joinon"
                  type="text"
                  value={joinOn}
                  onChange={(e) => setJoinOn(e.target.value)}
                  className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
                />
              </div>
            </div>
          )}

          <div className="rounded-2xl border bg-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                WHERE Filter Conditions
              </span>
              <button
                type="button"
                onClick={() =>
                  setWhere((prev) => [
                    ...prev,
                    {
                      id: `w-${Date.now()}`,
                      column: "created_at",
                      operator: ">=",
                      value: "2026-01-01",
                      conjunction: "AND",
                    },
                  ])
                }
                className="inline-flex items-center gap-1 rounded-full border bg-background px-3 py-1 text-xs font-semibold"
              >
                <Plus className="h-3.5 w-3.5" /> Add Filter
              </button>
            </div>
            {where.map((cond, idx) => (
              <div key={cond.id} className="grid grid-cols-12 gap-2">
                <input
                  type="text"
                  aria-label={`Where column ${idx + 1}`}
                  value={cond.column}
                  onChange={(e) =>
                    setWhere((prev) =>
                      prev.map((w, i) => (i === idx ? { ...w, column: e.target.value } : w)),
                    )
                  }
                  className="col-span-12 rounded-xl border bg-background px-2.5 py-1.5 font-mono text-xs sm:col-span-4"
                />
                <select
                  aria-label={`Where operator ${idx + 1}`}
                  value={cond.operator}
                  onChange={(e) =>
                    setWhere((prev) =>
                      prev.map((w, i) =>
                        i === idx
                          ? { ...w, operator: e.target.value as SqlWhereCondition["operator"] }
                          : w,
                      ),
                    )
                  }
                  className="col-span-4 rounded-xl border bg-background px-2 py-1.5 font-mono text-xs sm:col-span-3"
                >
                  <option value="=">=</option>
                  <option value="!=">!=</option>
                  <option value=">">&gt;</option>
                  <option value=">=">&gt;=</option>
                  <option value="<">&lt;</option>
                  <option value="<=">&lt;=</option>
                  <option value="LIKE">LIKE</option>
                  <option value="IN">IN</option>
                  <option value="IS NULL">IS NULL</option>
                </select>
                <input
                  type="text"
                  aria-label={`Where value ${idx + 1}`}
                  value={cond.value}
                  onChange={(e) =>
                    setWhere((prev) =>
                      prev.map((w, i) => (i === idx ? { ...w, value: e.target.value } : w)),
                    )
                  }
                  className="col-span-6 rounded-xl border bg-background px-2.5 py-1.5 font-mono text-xs sm:col-span-4"
                />
                <button
                  type="button"
                  aria-label={`Remove filter ${idx + 1}`}
                  onClick={() => setWhere((prev) => prev.filter((_, i) => i !== idx))}
                  className="col-span-2 grid place-items-center rounded-xl border text-muted-foreground hover:text-destructive sm:col-span-1"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          {operation === "SELECT" && (
            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label htmlFor="sqlb-orderby" className="text-xs font-semibold">
                  ORDER BY Column
                </label>
                <input
                  id="sqlb-orderby"
                  type="text"
                  value={orderByColumn}
                  onChange={(e) => setOrderByColumn(e.target.value)}
                  className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
                />
              </div>
              <div>
                <label htmlFor="sqlb-orderdir" className="text-xs font-semibold">
                  Sort Direction
                </label>
                <select
                  id="sqlb-orderdir"
                  value={orderByDirection}
                  onChange={(e) => setOrderByDirection(e.target.value as "ASC" | "DESC")}
                  className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
                >
                  <option value="DESC">DESC</option>
                  <option value="ASC">ASC</option>
                </select>
              </div>
              <div>
                <label htmlFor="sqlb-limit" className="text-xs font-semibold">
                  LIMIT Rows
                </label>
                <input
                  id="sqlb-limit"
                  type="number"
                  min={1}
                  value={limit}
                  onChange={(e) => setLimit(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
                />
              </div>
            </div>
          )}
        </div>

        <div className="min-w-0 space-y-3 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold">
              <Database className="h-4 w-4 shrink-0" aria-hidden /> Generated SQL Statement
            </span>
            <CopyButton text={builtSql} label="Copy SQL" />
          </div>
          <pre className="max-w-full overflow-x-auto rounded-3xl border bg-ink p-4 font-mono text-xs leading-relaxed text-primary sm:p-5">
            {builtSql}
          </pre>
        </div>
      </div>
    </div>
  );
}

export function SqlQueryBuilderWorkspace() {
  return <SqlQueryBuilderTool />;
}
