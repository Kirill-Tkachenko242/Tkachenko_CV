import { useState } from 'react';
import { Cpu, Database, Globe, Lock, Server, Shield } from 'lucide-react';

interface ArchNode {
  id: string;
  title: string;
  layer: string;
  tech: string;
  summary: string;
  securityNotes: string[];
}

const nodes: ArchNode[] = [
  {
    id: 'cloudflare',
    title: 'Cloudflare Edge',
    layer: 'Edge / DNS / WAF',
    tech: 'Cloudflare DNS, TLS, WAF',
    summary: 'Protects the public origin and routes traffic through Cloudflare edge security.',
    securityNotes: ['Origin IP protection', 'Edge filtering and rate limiting', 'TLS encryption'],
  },
  {
    id: 'caddy',
    title: 'Caddy 2 Reverse Proxy',
    layer: 'Ingress Gateway',
    tech: 'Caddy, Automatic HTTPS',
    summary: 'Routes /api/* to Node.js and serves all frontend routes.',
    securityNotes: ['Security headers', 'Gzip and Zstd compression', 'Only public proxy ports exposed'],
  },
  {
    id: 'backend',
    title: 'Node.js API and Claude Gateway',
    layer: 'Application Tier',
    tech: 'Node 22, Express, TypeScript',
    summary: 'Validates payloads, isolates untrusted text and calls Claude Haiku.',
    securityNotes: ['Runs as unprivileged node user', 'Zod request validation', 'Rate limiting and Helmet'],
  },
  {
    id: 'mongo',
    title: 'MongoDB 7 Persistence',
    layer: 'Data Tier',
    tech: 'MongoDB, Mongoose TTL',
    summary: 'Stores anonymized match analytics for 30 days.',
    securityNotes: ['Attached only to internal: true network', 'No host port binding', 'Backend-only access'],
  },
];

export function ArchitecturePage() {
  const [selected, setSelected] = useState<ArchNode>(nodes[2]);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <div>
        <span className="font-mono text-xs text-emerald-400">LIVE SYSTEM TOPOLOGY</span>
        <h1 className="mt-1 text-2xl font-bold text-zinc-100 sm:text-3xl">Interactive Infrastructure Blueprint</h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400">Select a node to inspect the request path and security controls.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 lg:col-span-3">
          <div className="flex justify-between border-b border-zinc-800 pb-3 font-mono text-xs text-zinc-400">
            <span>CLIENT → EDGE → CONTAINER MESH</span>
            <span className="text-emerald-400">ISOLATED NETWORKS</span>
          </div>
          <div className="space-y-3 pt-2">
            {nodes.map((node, index) => {
              const active = selected.id === node.id;
              return (
                <div key={node.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(node)}
                    className={`w-full rounded-xl border p-4 text-left transition ${
                      active ? 'border-emerald-500/70 bg-emerald-500/10' : 'border-zinc-800 bg-zinc-950/70 hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-zinc-400">{node.layer}</span>
                      {node.id === 'mongo' ? (
                        <span className="inline-flex items-center gap-1 rounded bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] text-amber-300"><Lock className="h-3 w-3" /> internal</span>
                      ) : (
                        <span className="font-mono text-[11px] text-emerald-400">edge-net</span>
                      )}
                    </div>
                    <div className="mt-1 text-base font-semibold text-zinc-100">{node.title}</div>
                    <div className="mt-0.5 font-mono text-xs text-zinc-400">{node.tech}</div>
                  </button>
                  {index < nodes.length - 1 && <div className="flex justify-center py-1 font-mono text-xs text-zinc-600">↓</div>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 lg:col-span-2">
          <div className="inline-flex items-center gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-400">
            <Cpu className="h-3.5 w-3.5" /> NODE INSPECTOR
          </div>
          <h2 className="mt-4 text-xl font-bold text-zinc-100">{selected.title}</h2>
          <p className="mt-1 font-mono text-xs text-zinc-400">{selected.tech}</p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-300">{selected.summary}</p>
          <div className="mt-6 space-y-2.5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase text-zinc-400"><Shield className="h-3.5 w-3.5 text-emerald-400" /> Hardening</div>
            <ul className="space-y-2">
              {selected.securityNotes.map((note) => <li key={note} className="rounded-lg border border-zinc-800/80 bg-zinc-950/70 p-3 text-xs text-zinc-300">{note}</li>)}
            </ul>
          </div>
          <div className="mt-6 flex items-center gap-4 border-t border-zinc-800 pt-4 font-mono text-xs text-zinc-500">
            <span className="flex items-center gap-1"><Globe className="h-3.5 w-3.5" /> TLS</span>
            <span className="flex items-center gap-1"><Server className="h-3.5 w-3.5" /> Alpine</span>
            <span className="flex items-center gap-1"><Database className="h-3.5 w-3.5" /> Isolated</span>
          </div>
        </div>
      </div>
    </div>
  );
}
