import { AlertCircle, Check, Copy, RefreshCw } from "lucide-react";

import { useEffect, useState } from "react";

import { dateInputToUnix, getLocalTimezoneLabel, parseUnixTimestamp, type TimestampUnit } from "@/lib/dev-tools";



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

function TimestampConverterTool() {
  const [rawTimestamp, setRawTimestamp] = useState("1793059200");
  const [unit, setUnit] = useState<TimestampUnit>("auto");
  const [dateInput, setDateInput] = useState("2026-10-27T00:00:00");
  const [zoneAssumption, setZoneAssumption] = useState<"utc" | "local">("utc");
  const [nowSec, setNowSec] = useState(1793059200);
  const [detectedTz, setDetectedTz] = useState("UTC");

  useEffect(() => {
    setNowSec(Math.floor(Date.now() / 1000));
    setDetectedTz(getLocalTimezoneLabel());
    const timer = setInterval(() => {
      setNowSec(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const tsResult = rawTimestamp.trim()
    ? parseUnixTimestamp(rawTimestamp, unit, nowSec * 1000)
    : null;
  const dateResult = dateInput.trim()
    ? dateInputToUnix(dateInput, zoneAssumption, nowSec * 1000)
    : null;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-ink p-5 text-ink-foreground">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-foreground/70">
            Current Unix Epoch (UTC)
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-primary md:text-3xl">
            {nowSec} <span className="text-sm font-normal text-ink-foreground/70">sec</span>
          </p>
          <p className="mt-1 text-xs text-ink-foreground/70">
            Detected browser timezone: <strong>{detectedTz}</strong>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const current = Math.floor(Date.now() / 1000);
              setRawTimestamp(String(current));
              setUnit("seconds");
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden /> Use Current Time
          </button>
          <CopyButton text={String(nowSec)} label="Copy Epoch" />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {/* Unix Timestamp -> Human Date */}
        <div className="min-w-0 space-y-4 rounded-3xl border bg-card p-4 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold tracking-tight sm:text-xl">
              1. Unix Timestamp → Human Date
            </h2>
            <button
              type="button"
              onClick={() => setRawTimestamp("")}
              disabled={!rawTimestamp}
              className="shrink-0 text-xs font-medium text-muted-foreground hover:text-foreground disabled:opacity-40"
            >
              Clear
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <div className="min-w-0">
              <label
                htmlFor="unix-input"
                className="block text-xs font-semibold text-muted-foreground"
              >
                Unix Timestamp
              </label>
              <input
                id="unix-input"
                type="text"
                value={rawTimestamp}
                onChange={(e) => setRawTimestamp(e.target.value)}
                placeholder="e.g. 1793059200 or 1793059200000"
                className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2.5 font-mono text-sm text-foreground outline-none focus:border-foreground"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="unix-unit"
                className="block text-xs font-semibold text-muted-foreground"
              >
                Input Unit
              </label>
              <select
                id="unix-unit"
                value={unit}
                onChange={(e) =>
                  setUnit(
                    e.target.value === "seconds"
                      ? "seconds"
                      : e.target.value === "milliseconds"
                        ? "milliseconds"
                        : "auto",
                  )
                }
                className="mt-1 w-full rounded-xl border bg-background px-3 py-2.5 text-sm font-medium text-foreground"
              >
                <option value="auto">Auto-detect (sec / ms)</option>
                <option value="seconds">Seconds (s)</option>
                <option value="milliseconds">Milliseconds (ms)</option>
              </select>
            </div>
          </div>

          {tsResult && !tsResult.ok && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <span>{tsResult.error}</span>
            </div>
          )}

          {tsResult && tsResult.ok && (
            <dl className="divide-y rounded-2xl border bg-muted/30 p-3.5 text-sm sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 py-2 first:pt-0">
                <dt className="text-xs font-medium text-muted-foreground">Interpreted Unit</dt>
                <dd className="font-mono text-xs font-semibold uppercase text-foreground">
                  {tsResult.detectedUnit}
                </dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-muted-foreground">ISO-8601 (UTC)</dt>
                  <dd className="break-all font-mono text-xs font-semibold text-foreground sm:text-sm">
                    {tsResult.iso8601}
                  </dd>
                </div>
                <CopyButton text={tsResult.iso8601 ?? ""} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-muted-foreground">UTC / GMT String</dt>
                  <dd className="break-words font-mono text-xs text-foreground sm:text-sm">
                    {tsResult.utcString}
                  </dd>
                </div>
                <CopyButton text={tsResult.utcString ?? ""} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-muted-foreground">
                    Local Time ({tsResult.localTimezone})
                  </dt>
                  <dd className="break-words text-xs font-medium text-foreground sm:text-sm">
                    {tsResult.localString}
                  </dd>
                </div>
                <CopyButton text={tsResult.localString ?? ""} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 py-2 last:pb-0">
                <dt className="text-xs font-medium text-muted-foreground">Relative</dt>
                <dd className="text-xs font-semibold text-foreground">{tsResult.relativeTime}</dd>
              </div>
            </dl>
          )}
        </div>

        {/* Human Date -> Unix Timestamp */}
        <div className="min-w-0 space-y-4 rounded-3xl border bg-card p-4 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold tracking-tight sm:text-xl">
              2. Date & Time → Unix Timestamp
            </h2>
            <button
              type="button"
              onClick={() => setDateInput("")}
              disabled={!dateInput}
              className="shrink-0 text-xs font-medium text-muted-foreground hover:text-foreground disabled:opacity-40"
            >
              Clear
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <div className="min-w-0">
              <label
                htmlFor="date-string-input"
                className="block text-xs font-semibold text-muted-foreground"
              >
                Date / ISO-8601 String
              </label>
              <input
                id="date-string-input"
                type="text"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
                placeholder="YYYY-MM-DDTHH:mm:ss"
                className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2.5 font-mono text-sm text-foreground outline-none focus:border-foreground"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="zone-assumption"
                className="block text-xs font-semibold text-muted-foreground"
              >
                Timezone Assumption
              </label>
              <select
                id="zone-assumption"
                value={zoneAssumption}
                onChange={(e) => setZoneAssumption(e.target.value === "local" ? "local" : "utc")}
                className="mt-1 w-full rounded-xl border bg-background px-3 py-2.5 text-sm font-medium text-foreground"
              >
                <option value="utc">Interpret as UTC (Z)</option>
                <option value="local">Interpret as Local Timezone</option>
              </select>
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            Timezone assumption applies when your input does not include an explicit offset (such as{" "}
            <code className="font-mono">Z</code> or <code className="font-mono">+02:00</code>).
          </p>

          {dateResult && !dateResult.ok && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <span>{dateResult.error}</span>
            </div>
          )}

          {dateResult && dateResult.ok && (
            <dl className="divide-y rounded-2xl border bg-muted/30 p-3.5 text-sm sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0">
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-muted-foreground">Unix Seconds (s)</dt>
                  <dd className="break-all font-mono text-base font-bold text-foreground sm:text-lg">
                    {dateResult.unixSeconds}
                  </dd>
                </div>
                <CopyButton text={String(dateResult.unixSeconds ?? "")} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-muted-foreground">
                    Unix Milliseconds (ms)
                  </dt>
                  <dd className="break-all font-mono text-base font-bold text-foreground sm:text-lg">
                    {dateResult.unixMilliseconds}
                  </dd>
                </div>
                <CopyButton text={String(dateResult.unixMilliseconds ?? "")} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 py-2.5 last:pb-0">
                <dt className="text-xs font-medium text-muted-foreground">Resolved ISO-8601</dt>
                <dd className="break-all font-mono text-xs text-foreground">
                  {dateResult.iso8601}
                </dd>
              </div>
            </dl>
          )}
        </div>
      </div>
    </div>
  );
}

export function TimestampConverterWorkspace() {
  return <TimestampConverterTool />;
}
