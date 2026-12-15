import { useEffect, useRef, useState } from 'react';

interface Line {
  type: 'input' | 'output';
  text: string;
}

const localCommands: Record<string, string> = {
  help: `Available commands:
  whoami          - Candidate summary and location
  skills          - Core DevOps, Cloud and Backend stack
  docker ps       - Active container topology
  projects        - Production projects
  ask <question>  - Query Claude about Kirill
  clear           - Clear terminal output`,
  whoami: 'Kirill Tkachenko | Junior DevOps and Cloud Engineer | Dublin, Ireland',
  skills: 'Docker, Docker Compose, Caddy, AWS EC2, Cloudflare, GitHub Actions, Node.js, TypeScript, PostgreSQL, MongoDB',
  'docker ps': `CONTAINER ID   IMAGE                    STATUS          NETWORKS
a1b2c3d4e5f6   caddy:2-alpine           Up (healthy)    edge-net
b2c3d4e5f6a1   tkachenko-cv-frontend    Up (healthy)    edge-net
c3d4e5f6a1b2   tkachenko-cv-backend     Up (healthy)    edge-net, internal-net
d4e5f6a1b2c3   mongo:7                  Up (healthy)    internal-net (isolated)`,
  projects: '1. ResumeMatch (Docker, Caddy, PostgreSQL 16, Claude API)\n2. Tkachenko Cloud CV (full-stack containerized portfolio)',
};

export function TerminalPage() {
  const [history, setHistory] = useState<Line[]>([
    { type: 'output', text: 'Connected to kirill@cloud-cv.' },
    { type: 'output', text: 'Type help for available commands or ask "Why should we hire Kirill?"' },
  ]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  async function runCommand(raw: string) {
    const command = raw.trim();
    if (!command) return;

    setHistory((previous) => [...previous, { type: 'input', text: `kirill@cloud-cv:~$ ${command}` }]);
    setInput('');

    const lower = command.toLowerCase();
    if (lower === 'clear') {
      setHistory([]);
      return;
    }
    if (localCommands[lower]) {
      setHistory((previous) => [...previous, { type: 'output', text: localCommands[lower] }]);
      return;
    }

    const query = lower.startsWith('ask ') ? command.slice(4).trim() : command;
    setBusy(true);
    try {
      const response = await fetch('/api/terminal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: query }),
      });
      const data = await response.json();
      setHistory((previous) => [...previous, { type: 'output', text: data.output || data.error || 'No response.' }]);
    } catch {
      setHistory((previous) => [...previous, { type: 'output', text: 'Error: backend inference endpoint unreachable.' }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#050507] shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/90 px-4 py-2.5">
          <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-rose-500/80" /><span className="h-3 w-3 rounded-full bg-amber-500/80" /><span className="h-3 w-3 rounded-full bg-emerald-500/80" /></div>
          <span className="font-mono text-xs text-zinc-400">bash - kirill@cloud-cv</span>
          <div className="w-10" />
        </div>
        <div className="h-[440px] space-y-2.5 overflow-y-auto p-5 font-mono text-xs sm:text-sm">
          {history.map((line, index) => (
            <pre key={index} className={`whitespace-pre-wrap break-words leading-relaxed ${line.type === 'input' ? 'text-emerald-400' : 'text-zinc-300'}`}>{line.text}</pre>
          ))}
          {busy && <div className="text-amber-400">Querying Claude Haiku 4.5...</div>}
          <div ref={bottomRef} />
        </div>
        <form onSubmit={(event) => { event.preventDefault(); if (!busy) void runCommand(input); }} className="flex items-center gap-2 border-t border-zinc-800 bg-zinc-950 px-4 py-3 font-mono text-xs sm:text-sm">
          <span className="text-emerald-400">kirill@cloud-cv:~$</span>
          <input type="text" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Type help or ask..." className="flex-1 bg-transparent text-zinc-100 placeholder-zinc-600 focus:outline-none" autoFocus />
        </form>
      </div>
    </div>
  );
}
