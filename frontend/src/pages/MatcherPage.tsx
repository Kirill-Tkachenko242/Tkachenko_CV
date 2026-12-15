import { useState, type FormEvent } from 'react';
import { AlertTriangle, CheckCircle2, Loader2, Sparkles } from 'lucide-react';

interface MatchResult {
  roleTitle: string;
  matchScore: number;
  verdict: string;
  strengths: string[];
  gaps: string[];
}

const presets = [
  {
    label: 'Junior DevOps Engineer',
    text: 'We are seeking a Junior DevOps Engineer to maintain AWS EC2 infrastructure. Requirements include Docker and Docker Compose, Linux administration, Caddy or Nginx, GitHub Actions CI/CD, networking and security best practices.',
  },
  {
    label: 'Cloud and Platform Engineer',
    text: 'Looking for a Cloud Engineer with troubleshooting skills in containerized environments, Node.js or Python APIs, PostgreSQL and MongoDB, DNS and TLS management with Cloudflare, plus infrastructure automation.',
  },
];

export function MatcherPage() {
  const [jd, setJd] = useState(presets[0].text);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<MatchResult | null>(null);

  async function handleAnalyze(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobDescription: jd }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Request failed');
      setResult(data);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unexpected error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6">
      <div>
        <span className="font-mono text-xs text-emerald-400">POWERED BY CLAUDE HAIKU 4.5</span>
        <h1 className="mt-1 text-2xl font-bold text-zinc-100 sm:text-3xl">AI Job Description Fit Analyzer</h1>
        <p className="mt-2 text-sm text-zinc-400">Paste a role description to receive a structured and honest fit analysis.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => (
          <button key={preset.label} type="button" onClick={() => setJd(preset.text)} className="rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 font-mono text-xs text-zinc-300 transition hover:border-emerald-500/50 hover:text-emerald-300">
            Load: {preset.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleAnalyze} className="space-y-4">
        <textarea rows={6} value={jd} onChange={(event) => setJd(event.target.value)} placeholder="Paste job requirements here..." className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 p-4 text-sm text-zinc-100 placeholder-zinc-600 focus:border-emerald-500 focus:outline-none" />
        <button type="submit" disabled={loading || jd.trim().length < 30} className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {loading ? 'Analyzing...' : 'Run Fit Analysis'}
        </button>
      </form>

      {error && <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-300">{error}</div>}

      {result && (
        <div className="space-y-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-5">
            <div><div className="font-mono text-xs text-zinc-400">EVALUATED ROLE</div><h2 className="text-xl font-bold text-zinc-100">{result.roleTitle}</h2><p className="mt-1 text-sm text-zinc-300">{result.verdict}</p></div>
            <div className="flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-emerald-500/40 bg-emerald-500/10"><span className="font-mono text-2xl font-bold text-emerald-400">{result.matchScore}%</span><span className="font-mono text-[10px] uppercase text-emerald-300/80">Match</span></div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase text-emerald-400"><CheckCircle2 className="h-4 w-4" /> Verified Strengths</h3>
              <ul className="space-y-2">{result.strengths.map((item) => <li key={item} className="rounded-lg border border-zinc-800 bg-zinc-950/70 p-3 text-xs text-zinc-300">{item}</li>)}</ul>
            </div>
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase text-amber-400"><AlertTriangle className="h-4 w-4" /> Honest Gaps</h3>
              <ul className="space-y-2">{result.gaps.map((item) => <li key={item} className="rounded-lg border border-zinc-800 bg-zinc-950/70 p-3 text-xs text-zinc-300">{item}</li>)}</ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
