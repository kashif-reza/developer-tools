import { Hash, Home, Lock, Menu, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { HashRouter, Link, Route, Routes, useParams } from "react-router-dom";
import { JsonFormatterWorkspace } from "./tools/json-formatter/Workspace";
import { Base64CodecWorkspace } from "./tools/base64-codec/Workspace";
import { UrlEncoderWorkspace } from "./tools/url-encoder/Workspace";
import { TimestampConverterWorkspace } from "./tools/timestamp-converter/Workspace";
import { UuidGeneratorWorkspace } from "./tools/uuid-generator/Workspace";
import { DiffCheckerWorkspace } from "./tools/diff-checker/Workspace";
import { RegexTesterWorkspace } from "./tools/regex-tester/Workspace";
import { JwtDecoderWorkspace } from "./tools/jwt-decoder/Workspace";
import { CronBuilderWorkspace } from "./tools/cron-builder/Workspace";
import { ColorConverterWorkspace } from "./tools/color-converter/Workspace";
import { ChmodCalculatorWorkspace } from "./tools/chmod-calculator/Workspace";
import { HttpStatusLookupWorkspace } from "./tools/http-status-lookup/Workspace";
import { PasswordGeneratorWorkspace } from "./tools/password-generator/Workspace";
import { SqlFormatterWorkspace } from "./tools/sql-formatter/Workspace";
import { SqlQueryBuilderWorkspace } from "./tools/sql-query-builder/Workspace";
import { HashGeneratorWorkspace } from "./tools/hash-generator/Workspace";
import { CodeMinifierWorkspace } from "./tools/code-minifier/Workspace";
import { CssFormatterWorkspace } from "./tools/css-formatter/Workspace";
import { MetaTagGeneratorWorkspace } from "./tools/meta-tag-generator/Workspace";
import { SlugGeneratorWorkspace } from "./tools/slug-generator/Workspace";
import { UtmBuilderWorkspace } from "./tools/utm-builder/Workspace";
import { QrCodeGeneratorWorkspace } from "./tools/qr-code-generator/Workspace";

interface ToolDef {
  path: string;
  name: string;
  desc: string;
  icon: string;
  component: () => JSX.Element;
}

const TOOLS: ToolDef[] = [
  { path: "json-formatter", name: "JSON Formatter", desc: "Pretty-print, minify, and validate JSON with syntax error reporting.", icon: "Braces", component: JsonFormatterWorkspace },
  { path: "base64-codec", name: "Base64 Encode / Decode", desc: "Encode and decode UTF-8 text to and from Base64 safely.", icon: "Binary", component: Base64CodecWorkspace },
  { path: "url-encoder", name: "URL Encoder / Decoder", desc: "Encode and decode URI components and query parameters cleanly.", icon: "Link2", component: UrlEncoderWorkspace },
  { path: "timestamp-converter", name: "Timestamp Converter", desc: "Convert Unix epoch seconds and milliseconds to UTC and local dates.", icon: "Clock", component: TimestampConverterWorkspace },
  { path: "uuid-generator", name: "UUID Generator", desc: "Generate cryptographically random v4 UUIDs in bulk.", icon: "Fingerprint", component: UuidGeneratorWorkspace },
  { path: "diff-checker", name: "Diff Checker", desc: "Compare two blocks of text or code line-by-line to spot additions and removals.", icon: "GitCompare", component: DiffCheckerWorkspace },
  { path: "regex-tester", name: "Regex Tester", desc: "Test regular expressions against sample text with live match highlighting and capture groups.", icon: "Regex", component: RegexTesterWorkspace },
  { path: "jwt-decoder", name: "JWT Decoder", desc: "Decode JSON Web Token headers and payloads locally and inspect expiration claims.", icon: "KeyRound", component: JwtDecoderWorkspace },
  { path: "cron-builder", name: "Cron Expression Builder", desc: "Build and explain 5-field cron schedules with next execution time previews.", icon: "CalendarClock", component: CronBuilderWorkspace },
  { path: "color-converter", name: "Color Converter", desc: "Convert colors between HEX, RGB, and HSL with live swatches and WCAG contrast checks.", icon: "Palette", component: ColorConverterWorkspace },
  { path: "chmod-calculator", name: "Unix Permissions Calculator", desc: "Calculate octal (0755) and symbolic (-rwxr-xr-x) chmod permissions interactively.", icon: "Hash", component: ChmodCalculatorWorkspace },
  { path: "http-status-lookup", name: "HTTP Status Code Lookup", desc: "Search standard 1xx–5xx HTTP response codes, RFC meanings, and debugging causes.", icon: "ShieldQuestion", component: HttpStatusLookupWorkspace },
  { path: "password-generator", name: "Password Generator", desc: "Generate high-entropy random passwords and passphrases using Web Crypto.", icon: "LockKeyhole", component: PasswordGeneratorWorkspace },
  { path: "sql-formatter", name: "SQL Formatter", desc: "Beautify and indent complex SQL queries across PostgreSQL, MySQL, SQLite, and BigQuery dialects.", icon: "DatabaseZap", component: SqlFormatterWorkspace },
  { path: "sql-query-builder", name: "SQL Query Builder", desc: "Visually compose SELECT, INSERT, UPDATE, and DELETE queries with JOINs, WHERE filters, and aggregations.", icon: "DatabaseZap", component: SqlQueryBuilderWorkspace },
  { path: "hash-generator", name: "Hash Generator", desc: "Compute MD5, SHA-1, SHA-256, SHA-384, and SHA-512 cryptographic digests and HMAC signatures locally.", icon: "Fingerprint", component: HashGeneratorWorkspace },
  { path: "code-minifier", name: "HTML / CSS / JS Minifier", desc: "Minify HTML, CSS, and JavaScript code to strip comments and whitespace and measure byte savings.", icon: "Minimize2", component: CodeMinifierWorkspace },
  { path: "css-formatter", name: "CSS Formatter & Beautifier", desc: "Format and indent minified CSS stylesheets with optional alphabetical property sorting.", icon: "Braces", component: CssFormatterWorkspace },
  { path: "meta-tag-generator", name: "Meta Tag Generator", desc: "Generate SEO title, description, OpenGraph, Twitter Card, and canonical HTML tags with live preview.", icon: "SearchCode", component: MetaTagGeneratorWorkspace },
  { path: "slug-generator", name: "Slug Generator", desc: "Convert article or product titles into clean, URL-friendly slugs.", icon: "Tags", component: SlugGeneratorWorkspace },
  { path: "utm-builder", name: "UTM Link Builder", desc: "Create trackable campaign URLs with utm_source, utm_medium, utm_campaign, and more.", icon: "Globe", component: UtmBuilderWorkspace },
  { path: "qr-code-generator", name: "QR Code Generator", desc: "Create downloadable PNG and SVG QR codes for links, text, or Wi-Fi credentials.", icon: "QrCode", component: QrCodeGeneratorWorkspace },
];

function findTool(slug: string): ToolDef | undefined {
  return TOOLS.find((t) => t.path === slug);
}

function ToolPage() {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? findTool(slug) : undefined;
  if (!tool) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Tool not found</h1>
        <Link to="/" className="mt-4 inline-block text-sm underline">← Back to all tools</Link>
      </div>
    );
  }
  const Comp = tool.component;
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link to="/" className="mb-4 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
        <Home className="h-3 w-3" /> All Developer Tools
      </Link>
      <section className="rounded-[1.75rem] border bg-card p-5 shadow-card sm:p-8">
        <div className="border-b pb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Developer Tools</span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{tool.name}</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{tool.desc}</p>
        </div>
        <div className="mt-6"><Comp /></div>
      </section>
    </div>
  );
}

function HomePage() {
  const [q, setQ] = useState("");
  const filtered = q.trim()
    ? TOOLS.filter((t) =>
        t.name.toLowerCase().includes(q.toLowerCase()) ||
        t.desc.toLowerCase().includes(q.toLowerCase())
      )
    : TOOLS;
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Developer Tools</h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">{"22 browser-based developer utilities — JSON, Base64, URL, UUID, regex, JWT, cron, hash, SQL, CSS, QR and more."}</p>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search tools…"
          className="mx-auto mt-4 block w-full max-w-sm rounded-full border bg-card px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-foreground/20"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tool) => (
          <Link
            key={tool.path}
            to={`/tool/${tool.path}`}
            className="flex flex-col gap-2 rounded-2xl border bg-card p-5 transition hover:shadow-md hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground text-xs">
                <Hash className="h-4 w-4" />
              </span>
              <h2 className="text-sm font-bold leading-snug">{tool.name}</h2>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">{tool.desc}</p>
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-3 py-12 text-center text-sm text-muted-foreground">
            No tools match "{q}"
          </div>
        )}
      </div>
    </div>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b bg-card/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2 font-bold text-sm sm:text-base">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-primary text-primary-foreground text-xs">
              <Hash className="h-4 w-4" />
            </span>
            Developer Tools
          </Link>
          <div className="flex items-center gap-2 text-xs font-medium">
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1"><ShieldCheck className="h-3 w-3" />Browser-Based</span>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1"><Lock className="h-3 w-3" />No Uploads</span>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="border-t py-4 text-center text-xs text-muted-foreground">
        {TOOLS.length} browser-only utilities — everything runs privately in your browser.
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tool/:slug" element={<ToolPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
