/**
 * page.tsx — Root page of the Data Relay service.
 *
 * This file renders a static informational UI.
 * It does NOT perform any data fetching, relaying, or proxying.
 *
 * The actual relay logic lives in next.config.ts:
 *   - All requests to /ingest/* are transparently forwarded
 *     to the upstream collector at 176.124.221.33:35938
 *   - This page is purely decorative / informational.
 */

export default function Home() {
  /**
   * STATUS_ITEMS — Static display cards shown in the "Configuration" table.
   * These are hard-coded and do not reflect real-time state.
   * To make them live, wire them up to a /api/status route or
   * poll the upstream endpoint directly from a Client Component.
   */
  const STATUS_ITEMS = [
    { label: "Relay Endpoint",    value: "/ingest/*",      note: "proxied to upstream" },
    { label: "Upstream Host",     value: "176.124.221.33", note: "port 35938"          },
    { label: "React Strict Mode", value: "Enabled",        note: "next.config.ts"      },
    { label: "Framework",         value: "Next.js 16",     note: "App Router"          },
  ];

  /**
   * FEATURE_CARDS — Describes what this relay project does at a high level.
   * Update copy here if the relay purpose changes.
   */
  const FEATURE_CARDS = [
    {
      icon: "⇄",
      title: "Transparent Proxy",
      body: "Requests hitting /ingest/* are rewritten and forwarded to the upstream collector. The client never speaks to the origin directly.",
    },
    {
      icon: "⚡",
      title: "Edge-Ready",
      body: "Built on Next.js rewrites — zero additional runtime overhead. The relay layer adds no latency beyond the network hop.",
    },
    {
      icon: "🔒",
      title: "Origin Abstraction",
      body: "The upstream IP is never exposed to the browser. All relay traffic flows through this server, keeping the collector address private.",
    },
    {
      icon: "🛠",
      title: "Drop-in Setup",
      body: "No custom server required. Configuration lives entirely in next.config.ts — one file, one rewrite rule, fully version-controlled.",
    },
  ];

  return (
    /*
     * Root container.
     * dir="ltr" is set explicitly so the layout works correctly even if a
     * parent context sets dir="rtl".
     * font-mono gives the terminal aesthetic that suits a relay/infra tool.
     */
    <div
      className="min-h-screen bg-[#0c0c0f] text-white font-mono"
      dir="ltr"
      style={{ fontFamily: "'IBM Plex Mono', 'Fira Code', 'Courier New', monospace" }}
    >

      {/* ─── TOP NAV ──────────────────────────────────────────────────── */}
      <header className="border-b border-white/10 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          {/* Logo / wordmark */}
          <span className="text-sm font-semibold tracking-widest uppercase text-white/80">
            ◈ &nbsp;Data&nbsp;Relay
          </span>

          {/* Status pill — purely cosmetic, not connected to a live check */}
          <span className="flex items-center gap-2 text-xs text-emerald-400 border border-emerald-400/30 rounded-full px-3 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            relay active
          </span>
        </div>
      </header>

      {/* ─── HERO ─────────────────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-12">
        {/* Eyebrow label */}
        <p className="text-xs text-white/30 tracking-[0.25em] uppercase mb-4">
          proxy · forward · collect
        </p>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight text-white mb-4">
          Ingest.<br />
          <span className="text-white/30">Forward.</span><br />
          Done.
        </h1>

        {/* Sub-copy */}
        <p className="text-sm text-white/50 max-w-md leading-7">
          A lightweight Next.js relay layer. Every request to{" "}
          <code className="text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded text-xs">
            /ingest/*
          </code>{" "}
          is transparently forwarded upstream. No middleware, no custom server —
          just a single rewrite rule.
        </p>

        {/*
         * Inline code snippet showing the rewrite rule from next.config.ts.
         * Hard-coded for display — this is not evaluated at runtime.
         */}
        <div className="mt-8 bg-white/5 border border-white/10 rounded-xl p-5 text-xs leading-6 overflow-x-auto">
          <span className="text-white/30">// next.config.ts</span>
          <br />
          <span className="text-purple-400">source</span>
          <span className="text-white/60">:  </span>
          <span className="text-amber-300">&quot;/ingest/:path*&quot;</span>
          <br />
          <span className="text-purple-400">destination</span>
          <span className="text-white/60">:  </span>
          <span className="text-amber-300">&quot;http://176.124.221.33:35938/:path*&quot;</span>
        </div>
      </section>

      {/* ─── FEATURE CARDS ────────────────────────────────────────────── */}
      {/*
       * Static cards — no interactivity.
       * Explain the relay behaviour to developers reading the project.
       */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FEATURE_CARDS.map(({ icon, title, body }) => (
            <div
              key={title}
              className="bg-white/[0.03] border border-white/10 rounded-xl p-5 hover:border-white/20 transition-colors"
            >
              <span className="text-2xl mb-3 block">{icon}</span>
              <h3 className="text-sm font-semibold text-white mb-1">{title}</h3>
              <p className="text-xs text-white/40 leading-6">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CONFIGURATION TABLE ──────────────────────────────────────── */}
      {/*
       * Hard-coded config overview derived from next.config.ts and package.json.
       * Not connected to a live health-check — extend with a Server Component
       * or SWR hook if real-time status is needed.
       */}
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <h2 className="text-xs text-white/30 tracking-widest uppercase mb-4">
          Configuration
        </h2>

        <div className="border border-white/10 rounded-xl overflow-hidden">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="text-left px-5 py-3 text-white/40 font-normal">Key</th>
                <th className="text-left px-5 py-3 text-white/40 font-normal">Value</th>
                <th className="text-left px-5 py-3 text-white/40 font-normal hidden sm:table-cell">Note</th>
              </tr>
            </thead>
            <tbody>
              {STATUS_ITEMS.map(({ label, value, note }, i) => (
                <tr
                  key={label}
                  className={`border-b border-white/[0.06] last:border-0 ${
                    i % 2 === 0 ? "" : "bg-white/[0.015]"
                  }`}
                >
                  <td className="px-5 py-3 text-white/50">{label}</td>
                  <td className="px-5 py-3 text-emerald-400">{value}</td>
                  <td className="px-5 py-3 text-white/30 hidden sm:table-cell">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ─── FOOTER ───────────────────────────────────────────────────── */}
      <footer className="border-t border-white/10 px-6 py-5">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/20">
          <span>Data Relay · Next.js 16 · React 19</span>
          {/* Intentionally non-functional — UI only */}
          <span>UI only — no runtime behaviour on this page</span>
        </div>
      </footer>

    </div>
  );
}
