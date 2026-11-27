import { Download } from "lucide-react";

import { useEffect, useState } from "react";

import { downloadBlob, downloadText } from "@/lib/file-utils";

import { generateQrCodeAssets } from "@/lib/release1-tools";



export function QrCodeGeneratorWorkspace() {
  const [text, setText] = useState("https://ijm.example");
  const [size, setSize] = useState(280);
  const [ecc, setEcc] = useState<"L" | "M" | "Q" | "H">("M");
  const [svgString, setSvgString] = useState("");
  const [pngUrl, setPngUrl] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    generateQrCodeAssets(text, { width: size, errorCorrectionLevel: ecc })
      .then((res) => {
        if (!active) return;
        if (res.ok) {
          setSvgString(res.svgString);
          setPngUrl(res.pngDataUrl);
          setError(null);
        } else {
          setError(res.error ?? "Invalid QR input");
        }
      })
      .catch(() => {
        if (active) setError("Could not generate QR code.");
      });
    return () => {
      active = false;
    };
  }, [text, size, ecc]);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-4 rounded-3xl border bg-card p-6 shadow-card lg:col-span-7">
        <div>
          <label className="block text-xs font-semibold text-muted-foreground">
            URL or Text Content
          </label>
          <textarea
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="mt-1 w-full rounded-2xl border bg-background p-3.5 font-mono text-xs"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground">Size (px)</label>
            <input
              type="number"
              min={128}
              max={1024}
              step={32}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground">
              Error Correction Level
            </label>
            <select
              value={ecc}
              onChange={(e) => setEcc(e.target.value as "L" | "M" | "Q" | "H")}
              className="mt-1 w-full rounded-xl border bg-background px-3 py-2 text-xs font-semibold"
            >
              <option value="L">Low (7%)</option>
              <option value="M">Medium (15%)</option>
              <option value="Q">Quartile (25%)</option>
              <option value="H">High (30%)</option>
            </select>
          </div>
        </div>
        {error && <p className="text-xs text-destructive">{error}</p>}
      </div>

      <div className="flex flex-col items-center justify-center rounded-3xl border bg-card p-6 shadow-card space-y-4 lg:col-span-5">
        {pngUrl ? (
          <img
            src={pngUrl}
            alt="Generated QR code"
            className="h-52 w-52 rounded-2xl border bg-white p-2"
          />
        ) : (
          <div className="grid h-52 w-52 place-items-center rounded-2xl border bg-muted text-xs text-muted-foreground">
            QR Preview
          </div>
        )}
        <div className="flex gap-2">
          <button
            type="button"
            disabled={!pngUrl}
            onClick={async () => {
              const resp = await fetch(pngUrl);
              const blob = await resp.blob();
              downloadBlob(blob, "qrcode.png");
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" /> Download PNG
          </button>
          <button
            type="button"
            disabled={!svgString}
            onClick={() => downloadText(svgString, "qrcode.svg", "image/svg+xml;charset=utf-8")}
            className="inline-flex items-center gap-1.5 rounded-full border bg-background px-4 py-2 text-xs font-semibold disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" /> Download SVG
          </button>
        </div>
      </div>
    </div>
  );
}