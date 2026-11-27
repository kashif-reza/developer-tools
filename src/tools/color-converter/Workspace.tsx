import { useState } from "react";

import { convertColorValue } from "@/lib/release1-tools";



export function ColorConverterWorkspace() {
  const [input, setInput] = useState("#D6F538");
  const res = convertColorValue(input);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-4 rounded-3xl border bg-card p-6 shadow-card lg:col-span-6">
        <label className="block text-xs font-semibold text-muted-foreground">
          Enter HEX, RGB, or HSL Color
        </label>
        <div className="flex gap-3">
          <input
            type="color"
            aria-label="Color picker"
            value={res.ok ? res.hex : "#000000"}
            onChange={(e) => setInput(e.target.value)}
            className="h-11 w-14 cursor-pointer rounded-xl border bg-background p-1"
          />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full rounded-xl border bg-background px-4 py-2 font-mono text-sm font-bold"
          />
        </div>
        {!res.ok && <p className="text-xs text-destructive">{res.error}</p>}
        <div
          className="h-28 w-full rounded-2xl border shadow-inner"
          style={{ backgroundColor: res.ok ? res.hex : "#000000" }}
        />
      </div>

      <div className="space-y-3 rounded-3xl border bg-card p-6 shadow-card lg:col-span-6">
        <h3 className="text-base font-bold">Converted Color Formats & Contrast</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["HEX", res.hex],
            ["RGB", res.rgbString],
            ["HSL", res.hslString],
          ].map(([label, val]) => (
            <div key={label} className="rounded-2xl border bg-background p-3.5">
              <p className="text-[11px] font-semibold text-muted-foreground">{label}</p>
              <p className="mt-1 font-mono text-xs font-bold">{val}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-2xl border bg-background p-3.5">
            <p className="text-muted-foreground">Contrast vs. White (#FFF)</p>
            <p className="mt-1 font-mono text-base font-bold">{res.contrastWithWhite}:1</p>
          </div>
          <div className="rounded-2xl border bg-background p-3.5">
            <p className="text-muted-foreground">Contrast vs. Black (#000)</p>
            <p className="mt-1 font-mono text-base font-bold">{res.contrastWithBlack}:1</p>
          </div>
        </div>
      </div>
    </div>
  );
}