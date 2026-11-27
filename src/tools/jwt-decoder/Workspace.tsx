import { ShieldAlert } from "lucide-react";

import { useState } from "react";

import { decodeJwtToken } from "@/lib/release1-tools";



export function JwtDecoderWorkspace() {
  const [token, setToken] = useState(
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzEwNDIiLCJuYW1lIjoiQWRhIExvdmVsYWNlIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzYwMDAwMDAwLCJleHAiOjE5MjAwMDAwMDB9.sample_signature_not_verified",
  );
  const res = decodeJwtToken(token);

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-2.5 rounded-2xl border bg-muted/50 p-4 text-xs text-muted-foreground">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />
        <p>
          <strong>Security Notice:</strong> This tool decodes Base64URL JWT headers and payloads
          locally in your browser. It <strong>does not verify cryptographic signatures</strong> —
          never trust unverified tokens in production authentication flows.
        </p>
      </div>

      <div>
        <label className="block text-xs font-semibold text-muted-foreground">
          Encoded JWT Token (Bearer or raw header.payload.signature)
        </label>
        <textarea
          rows={3}
          value={token}
          onChange={(e) => setToken(e.target.value)}
          className="mt-1 w-full rounded-2xl border bg-background p-3.5 font-mono text-xs"
        />
      </div>

      {!res.ok ? (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/40 bg-destructive/10 p-3.5 text-xs text-destructive"
        >
          {res.error}
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <p className="mb-1.5 text-xs font-bold">Decoded Header (Algorithm & Type)</p>
            <pre className="overflow-auto rounded-2xl border bg-muted/30 p-4 font-mono text-xs">
              {res.headerJson}
            </pre>
          </div>
          <div>
            <p className="mb-1.5 text-xs font-bold">
              Decoded Payload Claims {res.claims.expIso ? `(Expires: ${res.claims.expIso})` : ""}
            </p>
            <pre className="overflow-auto rounded-2xl border bg-muted/30 p-4 font-mono text-xs">
              {res.payloadJson}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}