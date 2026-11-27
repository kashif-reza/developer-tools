import { useState } from "react";

import { buildUtmUrl } from "@/lib/release1-tools";



export function UtmBuilderWorkspace() {
  const [baseUrl, setBaseUrl] = useState("https://ijm.example/tools");
  const [utmSource, setUtmSource] = useState("newsletter");
  const [utmMedium, setUtmMedium] = useState("email");
  const [utmCampaign, setUtmCampaign] = useState("spring_launch");
  const [utmTerm, setUtmTerm] = useState("");
  const [utmContent, setUtmContent] = useState("hero_cta");

  const res = buildUtmUrl({
    baseUrl,
    utmSource,
    utmMedium,
    utmCampaign,
    utmTerm,
    utmContent,
  });

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="sm:col-span-2 lg:col-span-3">
          <label className="block text-xs font-semibold text-muted-foreground">Website URL</label>
          <input
            type="url"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2 font-mono text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted-foreground">
            utm_source (e.g. google, newsletter)
          </label>
          <input
            type="text"
            value={utmSource}
            onChange={(e) => setUtmSource(e.target.value)}
            className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted-foreground">
            utm_medium (e.g. cpc, email, social)
          </label>
          <input
            type="text"
            value={utmMedium}
            onChange={(e) => setUtmMedium(e.target.value)}
            className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted-foreground">
            utm_campaign (e.g. product_launch)
          </label>
          <input
            type="text"
            value={utmCampaign}
            onChange={(e) => setUtmCampaign(e.target.value)}
            className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted-foreground">
            utm_term (optional)
          </label>
          <input
            type="text"
            value={utmTerm}
            onChange={(e) => setUtmTerm(e.target.value)}
            className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted-foreground">
            utm_content (optional)
          </label>
          <input
            type="text"
            value={utmContent}
            onChange={(e) => setUtmContent(e.target.value)}
            className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
          />
        </div>
      </div>

      {!res.ok ? (
        <p className="text-xs text-destructive">{res.error}</p>
      ) : (
        <div className="rounded-2xl border bg-muted/40 p-4 space-y-2">
          <p className="text-xs font-bold">Trackable Campaign URL</p>
          <p className="break-all font-mono text-xs text-foreground">{res.url}</p>
        </div>
      )}
    </div>
  );
}