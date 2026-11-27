import { useState } from "react";

import { calculateUnixPermissions, type ChmodMatrix } from "@/lib/release1-tools";



export function ChmodCalculatorWorkspace() {
  const [matrix, setMatrix] = useState<ChmodMatrix>({
    owner: { read: true, write: true, execute: true },
    group: { read: true, write: false, execute: true },
    others: { read: true, write: false, execute: true },
  });

  const res = calculateUnixPermissions(matrix);

  const toggle = (role: keyof ChmodMatrix, perm: "read" | "write" | "execute") => {
    setMatrix((prev) => ({
      ...prev,
      [role]: { ...prev[role], [perm]: !prev[role][perm] },
    }));
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-3xl border bg-card p-6 shadow-card lg:col-span-7">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b text-muted-foreground">
              <th className="py-2">Scope</th>
              <th className="py-2">Read (4)</th>
              <th className="py-2">Write (2)</th>
              <th className="py-2">Execute (1)</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {(
              [
                ["owner", "Owner (u)"],
                ["group", "Group (g)"],
                ["others", "Public / Others (o)"],
              ] as const
            ).map(([role, label]) => (
              <tr key={role}>
                <td className="py-3 font-bold">{label}</td>
                {(["read", "write", "execute"] as const).map((perm) => (
                  <td key={perm} className="py-3">
                    <input
                      type="checkbox"
                      aria-label={`${label} ${perm}`}
                      checked={matrix[role][perm]}
                      onChange={() => toggle(role, perm)}
                      className="h-4 w-4 accent-foreground"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 rounded-3xl border bg-card p-6 shadow-card lg:col-span-5">
        <div className="rounded-2xl bg-primary p-4 text-primary-foreground">
          <p className="text-xs font-bold uppercase">Octal Notation</p>
          <p className="mt-1 font-mono text-3xl font-extrabold">{res.octal}</p>
        </div>
        <div className="rounded-2xl border bg-background p-4">
          <p className="text-xs font-semibold text-muted-foreground">Symbolic Representation</p>
          <p className="mt-1 font-mono text-lg font-bold">{res.symbolic}</p>
        </div>
        <div className="rounded-2xl border bg-background p-4">
          <p className="text-xs font-semibold text-muted-foreground">Shell Command</p>
          <p className="mt-1 font-mono text-sm font-bold">{res.chmodCommand}</p>
        </div>
      </div>
    </div>
  );
}