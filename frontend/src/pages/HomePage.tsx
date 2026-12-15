import { Link } from 'react-router-dom';
import { ArrowRight, Container, GitBranch, MapPin, Server, ShieldCheck, Sparkles, Terminal } from 'lucide-react';

const stackGroups = [
  { title: 'Containers and Runtime', icon: Container, items: ['Docker', 'Docker Compose', 'Multi-stage Builds', 'Non-root Containers', 'Healthchecks'] },
  { title: 'Cloud, Edge and Networking', icon: Server, items: ['AWS EC2', 'VPC and Security Groups', 'Cloudflare DNS/WAF', 'Caddy Auto-HTTPS', 'Bridge Isolation'] },
  { title: 'CI/CD and Automation', icon: GitBranch, items: ['GitHub Actions', 'Automated Testing', 'SSH Deployments', 'Bash Scripting', 'Git'] },
  { title: 'Backend, Data and AI', icon: ShieldCheck, items: ['Node.js / Express', 'TypeScript', 'PostgreSQL 16', 'MongoDB', 'Claude API'] },
];

export function HomePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-400">
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-400">Open to Junior DevOps / Cloud Roles</span>
          <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> Dublin, Ireland</span>
        </div>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-zinc-100 sm:text-5xl">Kirill Tkachenko</h1>
        <p className="mt-2 font-mono text-base text-emerald-400 sm:text-lg">Junior DevOps and Cloud Infrastructure Engineer</p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          Building containerized, network-isolated and automated web systems. Focused on Docker orchestration,
          reverse proxies, Cloudflare edge security, CI/CD pipelines and production LLM integrations.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link to="/ai-matcher" className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400">
            <Sparkles className="h-4 w-4" /> Test My Fit with Claude AI
          </Link>
          <Link to="/architecture" className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800/70 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-800">
            Explore System Blueprint <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/terminal" className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/60 px-4 py-2.5 font-mono text-sm text-zinc-300 transition hover:border-zinc-700">
            <Terminal className="h-4 w-4 text-emerald-400" /> ssh kirill@cv
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-mono text-sm uppercase tracking-wider text-zinc-400">Core Engineering Stack</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {stackGroups.map(({ title, icon: Icon, items }) => (
            <div key={title} className="rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-5 transition hover:border-zinc-700">
              <div className="flex items-center gap-2.5 text-zinc-100"><Icon className="h-4 w-4 text-emerald-400" /><h3 className="font-semibold">{title}</h3></div>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {items.map((item) => <span key={item} className="rounded-md border border-zinc-800 bg-zinc-950/80 px-2.5 py-1 font-mono text-xs text-zinc-300">{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8">
        <span className="font-mono text-xs text-emerald-400">FLAGSHIP PRODUCTION CASE</span>
        <h2 className="mt-1 text-xl font-bold text-zinc-100 sm:text-2xl">ResumeMatch - Explainable AI Recruitment Engine</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Architected and deployed a full-stack candidate evaluation system using Docker Compose, Caddy,
          PostgreSQL 16 and Anthropic Claude API. Combined LLM entity extraction with deterministic MCDA
          scoring, improving recruiter benchmark alignment from 25% to 85%.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-zinc-800/80 bg-zinc-950/60 p-3.5"><div className="font-mono text-lg font-bold text-emerald-400">85%</div><div className="text-xs text-zinc-400">Recruiter alignment</div></div>
          <div className="rounded-lg border border-zinc-800/80 bg-zinc-950/60 p-3.5"><div className="font-mono text-lg font-bold text-zinc-100">Isolated Net</div><div className="text-xs text-zinc-400">Internal database bridge</div></div>
          <div className="rounded-lg border border-zinc-800/80 bg-zinc-950/60 p-3.5"><div className="font-mono text-lg font-bold text-zinc-100">CI/CD</div><div className="text-xs text-zinc-400">Automated build and deploy</div></div>
        </div>
      </section>
    </div>
  );
}
