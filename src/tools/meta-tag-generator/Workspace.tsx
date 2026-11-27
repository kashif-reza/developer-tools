import { useState } from "react";

import { generateMetaTagsHtml } from "@/lib/release1-tools";



export function MetaTagGeneratorWorkspace() {
  const [title, setTitle] = useState("IJM — Privacy-First Online Tools");
  const [description, setDescription] = useState(
    "Convert PDFs, clean CSV spreadsheets, generate invoices, and format code locally in your browser with zero file uploads.",
  );
  const [canonicalUrl, setCanonicalUrl] = useState("https://ijm.example/");
  const [siteName, setSiteName] = useState("IJM");
  const [ogType, setOgType] = useState<"website" | "article" | "product">("website");
  const [ogImageUrl, setOgImageUrl] = useState("");
  const [robotsIndex, setRobotsIndex] = useState(true);
  const [robotsFollow, setRobotsFollow] = useState(true);

  const html = generateMetaTagsHtml({
    title,
    description,
    canonicalUrl,
    ogType,
    ogImageUrl,
    siteName,
    robotsIndex,
    robotsFollow,
  });

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-4 rounded-3xl border bg-card p-6 shadow-card lg:col-span-6">
        <div>
          <label className="block text-xs font-semibold text-muted-foreground">
            Page Title ({title.length} / 60 chars recommended)
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2 text-xs font-semibold"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted-foreground">
            Meta Description ({description.length} / 160 chars recommended)
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 w-full rounded-xl border bg-background p-3 text-xs"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground">
              Canonical URL
            </label>
            <input
              type="url"
              value={canonicalUrl}
              onChange={(e) => setCanonicalUrl(e.target.value)}
              className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground">Site Name</label>
            <input
              type="text"
              value={siteName}
              onChange={(e) => setSiteName(e.target.value)}
              className="mt-1 w-full rounded-xl border bg-background px-3 py-2 text-xs"
            />
          </div>
        </div>
        <div className="flex gap-4 text-xs font-medium">
          <label className="inline-flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={robotsIndex}
              onChange={(e) => setRobotsIndex(e.target.checked)}
            />
            Allow indexing (index)
          </label>
          <label className="inline-flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={robotsFollow}
              onChange={(e) => setRobotsFollow(e.target.checked)}
            />
            Allow following links (follow)
          </label>
        </div>
      </div>

      <div className="space-y-4 lg:col-span-6">
        <div className="rounded-2xl border bg-white p-4 text-slate-900 shadow-sm">
          <p className="text-[11px] text-slate-500">{canonicalUrl}</p>
          <p className="mt-0.5 text-base font-semibold text-blue-700 hover:underline">
            {title || "Untitled Page"}
          </p>
          <p className="mt-1 text-xs text-slate-600 line-clamp-2">{description}</p>
        </div>
        <textarea
          rows={10}
          readOnly
          aria-label="Generated HTML Meta Tags"
          value={html}
          className="w-full rounded-2xl border bg-muted/30 p-4 font-mono text-xs"
        />
      </div>
    </div>
  );
}