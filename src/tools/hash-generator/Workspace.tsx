import { Check, CheckCircle2, Copy, Hash } from "lucide-react";

import { useEffect, useState } from "react";

import { generateAllHashes, type HashDigestSuite } from "@/lib/release3-tools";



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
// 13. HASH GENERATOR
// ============================================================================

function HashGeneratorTool() {
  const [input, setInput] = useState("IJM — 100% Local Browser Processing");
  const [hmacKey, setHmacKey] = useState("");
  const [uppercase, setUppercase] = useState(false);
  const [compareHash, setCompareHash] = useState("");
  const [digests, setDigests] = useState<HashDigestSuite | null>(null);

  useEffect(() => {
    let active = true;
    generateAllHashes(input, { uppercase, hmacKey }).then((res) => {
      if (active) setDigests(res);
    });
    return () => {
      active = false;
    };
  }, [input, uppercase, hmacKey]);

  const cleanCompare = compareHash.trim().toLowerCase();
  const matchedAlgo =
    cleanCompare && digests
      ? (Object.entries(digests).find(([, val]) => val.toLowerCase() === cleanCompare)?.[0] ?? null)
      : null;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-7">
          <label htmlFor="hash-input-text" className="text-sm font-semibold">
            Input Text to Hash (UTF-8)
          </label>
          <textarea
            id="hash-input-text"
            rows={4}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full rounded-2xl border bg-background p-4 font-mono text-xs outline-none focus:border-foreground"
          />
        </div>
        <div className="space-y-3 lg:col-span-5">
          <div>
            <label htmlFor="hash-hmac-key" className="text-xs font-semibold">
              Optional HMAC Secret Key
            </label>
            <input
              id="hash-hmac-key"
              type="text"
              value={hmacKey}
              onChange={(e) => setHmacKey(e.target.value)}
              placeholder="Leave empty for standard digest..."
              className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
            />
          </div>
          <div>
            <label htmlFor="hash-verify-input" className="text-xs font-semibold">
              Verify / Compare Against Checksum
            </label>
            <input
              id="hash-verify-input"
              type="text"
              value={compareHash}
              onChange={(e) => setCompareHash(e.target.value)}
              placeholder="Paste expected MD5/SHA256 hex digest..."
              className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
            />
            {cleanCompare && (
              <p className="mt-1 text-xs font-semibold">
                {matchedAlgo ? (
                  <span className="inline-flex items-center gap-1 text-foreground">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Matches {matchedAlgo.toUpperCase()}!
                  </span>
                ) : (
                  <span className="text-destructive">No match with current input digests.</span>
                )}
              </p>
            )}
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
              className="h-4 w-4 accent-foreground"
            />
            UPPERCASE Hex Output
          </label>
        </div>
      </div>

      {digests && (
        <div className="space-y-3">
          {(
            [
              { key: "sha256", label: "SHA-256 (256-bit)" },
              { key: "sha512", label: "SHA-512 (512-bit)" },
              { key: "sha384", label: "SHA-384 (384-bit)" },
              { key: "sha1", label: "SHA-1 (160-bit)" },
              { key: "md5", label: "MD5 (128-bit)" },
            ] as const
          ).map(({ key, label }) => (
            <div
              key={key}
              className="flex flex-col gap-2 rounded-2xl border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <Hash className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
                  <span className="text-xs font-bold uppercase tracking-wider">{label}</span>
                </div>
                <p className="mt-1 break-all font-mono text-xs text-foreground">{digests[key]}</p>
              </div>
              <CopyButton text={digests[key]} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function HashGeneratorWorkspace() {
  return <HashGeneratorTool />;
}
