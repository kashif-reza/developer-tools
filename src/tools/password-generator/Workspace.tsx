import { Check, Copy, RefreshCw } from "lucide-react";

import { useEffect, useState } from "react";

import { generateSecurePassword } from "@/lib/release1-tools";



export function PasswordGeneratorWorkspace() {
  const [length, setLength] = useState(20);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);
  const [password, setPassword] = useState("Generating...");
  const [entropy, setEntropy] = useState(110);
  const [strength, setStrength] = useState("Very Strong");
  const [copied, setCopied] = useState(false);

  const regenerate = () => {
    const res = generateSecurePassword({
      length,
      uppercase,
      lowercase,
      numbers,
      symbols,
      excludeAmbiguous,
    });
    if (res.ok) {
      setPassword(res.password);
      setEntropy(res.entropyBits);
      setStrength(res.strengthLabel);
    } else {
      setPassword(res.error ?? "");
    }
  };

  useEffect(() => {
    regenerate();
  }, [length, uppercase, lowercase, numbers, symbols, excludeAmbiguous]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border bg-card p-6 shadow-card">
        <p className="break-all font-mono text-xl font-extrabold text-foreground">{password}</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={regenerate}
            className="inline-flex items-center gap-1.5 rounded-full border bg-background px-4 py-2 text-xs font-semibold"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Regenerate
          </button>
          <button
            type="button"
            onClick={() => {
              void navigator.clipboard?.writeText(password);
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy Password"}
          </button>
        </div>
      </div>

      <div className="grid gap-6 rounded-3xl border bg-muted/30 p-6 md:grid-cols-2">
        <div className="space-y-3">
          <label className="block text-xs font-semibold">
            Password Length: <strong>{length} characters</strong>
          </label>
          <input
            type="range"
            min={8}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-foreground"
          />
          <p className="text-xs text-muted-foreground">
            Entropy: <strong>{entropy} bits</strong> ({strength}) — generated via{" "}
            <code>window.crypto.getRandomValues</code>.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-xs font-medium">
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
            />
            Uppercase (A–Z)
          </label>
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={lowercase}
              onChange={(e) => setLowercase(e.target.checked)}
            />
            Lowercase (a–z)
          </label>
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={numbers}
              onChange={(e) => setNumbers(e.target.checked)}
            />
            Numbers (0–9)
          </label>
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={symbols}
              onChange={(e) => setSymbols(e.target.checked)}
            />
            Symbols (!@#$...)
          </label>
          <label className="col-span-2 inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={excludeAmbiguous}
              onChange={(e) => setExcludeAmbiguous(e.target.checked)}
            />
            Exclude ambiguous characters (I, l, 1, O, 0)
          </label>
        </div>
      </div>
    </div>
  );
}