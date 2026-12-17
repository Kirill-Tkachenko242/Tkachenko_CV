import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, ArrowRight, Check, CheckCircle2, LoaderCircle, Sparkles, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

interface MatchResult {
  roleTitle: string;
  matchScore: number;
  verdict: string;
  strengths: string[];
  gaps: string[];
}

const presets = [
  {
    name: 'Junior DevOps Engineer',
    category: 'DEVOPS',
    description: 'Docker · AWS · CI/CD',
    text: 'We are looking for a Junior DevOps Engineer to help maintain AWS cloud infrastructure. Requirements include hands-on Docker and Docker Compose experience, Linux administration, reverse proxies such as Nginx or Caddy, CI/CD pipelines with GitHub Actions, and a good understanding of networking and security best practices.',
  },
  {
    name: 'Cloud Engineer',
    category: 'CLOUD',
    description: 'AWS · Networking · Automation',
    text: 'Seeking a Cloud Engineer to support infrastructure on AWS. The role involves EC2, VPC, security groups, DNS and TLS, infrastructure automation, containerized workloads, monitoring, and troubleshooting production environments. Experience with Cloudflare and CI/CD is an advantage.',
  },
  {
    name: 'Full-Stack Developer',
    category: 'ENGINEERING',
    description: 'React · Node.js · TypeScript',
    text: 'We are hiring a Full-Stack Developer to build responsive web applications using React and TypeScript, develop REST APIs with Node.js and Express, work with PostgreSQL and MongoDB, and contribute to automated testing and CI/CD workflows.',
  },
];

export function MatcherPage() {
  const [jobDescription, setJobDescription] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<MatchResult | null>(null);

  function choosePreset(preset: (typeof presets)[number]) {
    setSelectedPreset(preset.name);
    setJobDescription(preset.text);
    setError(null);
    setResult(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobDescription }),
      });
      const data: unknown = await response.json();
      if (!response.ok) {
        const message = typeof data === 'object' && data !== null && 'error' in data && typeof data.error === 'string'
          ? data.error
          : 'The analysis request could not be completed.';
        throw new Error(message);
      }

      if (
        typeof data !== 'object' ||
        data === null ||
        !('roleTitle' in data) ||
        !('matchScore' in data) ||
        !('verdict' in data) ||
        !('strengths' in data) ||
        !('gaps' in data) ||
        typeof data.roleTitle !== 'string' ||
        typeof data.matchScore !== 'number' ||
        typeof data.verdict !== 'string' ||
        !Array.isArray(data.strengths) ||
        !Array.isArray(data.gaps)
      ) {
        throw new Error('The analysis service returned an unexpected response.');
      }

      setResult({
        roleTitle: data.roleTitle,
        matchScore: Math.max(0, Math.min(100, data.matchScore)),
        verdict: data.verdict,
        strengths: data.strengths.filter((item): item is string => typeof item === 'string'),
        gaps: data.gaps.filter((item): item is string => typeof item === 'string'),
      });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Something went wrong while analyzing this role.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-content match-page">
      <div className="section-width match-wrap">
        <Link to="/" className="back-link"><ArrowLeft size={15} /> Back to portfolio</Link>

        <motion.header className="match-heading" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <span className="match-icon"><Sparkles size={20} /></span>
          <span className="eyebrow">AI RECRUITER ASSISTANT</span>
          <h1>Find the <span className="gradient-text">right fit.</span></h1>
          <p>Share a job description. Get an honest, structured view of how my experience lines up — and where I’d need to grow.</p>
        </motion.header>

        <div className="match-layout">
          <motion.section className="match-form-panel glass" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.12 }}>
            <div className="panel-title-row">
              <div><span className="eyebrow">01 / ROLE DETAILS</span><h2>What are you hiring for?</h2></div>
              <span className="secure-label"><Check size={13} /> 30-day log retention</span>
            </div>

            <div className="preset-list">
              {presets.map((preset) => (
                <button
                  type="button"
                  key={preset.name}
                  className={`preset-card ${selectedPreset === preset.name ? 'preset-active' : ''}`}
                  onClick={() => choosePreset(preset)}
                >
                  <span className="preset-category">{preset.category}</span>
                  <strong>{preset.name}</strong>
                  <span className="preset-description">{preset.description}</span>
                  <ArrowRight size={15} className="preset-arrow" />
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              <label className="field-label" htmlFor="job-description">JOB DESCRIPTION</label>
              <textarea
                id="job-description"
                value={jobDescription}
                onChange={(event) => {
                  setJobDescription(event.target.value);
                  setSelectedPreset(null);
                }}
                minLength={30}
                maxLength={6000}
                required
                placeholder="Paste the role, requirements, or job description here..."
              />
              <div className="textarea-meta">
                <span>{jobDescription.length < 30 ? `${30 - jobDescription.length} more characters required` : 'Ready to analyze'}</span>
                <span>{jobDescription.length} / 6000</span>
              </div>
              {error && <div className="form-error" role="alert"><AlertCircle size={16} /> {error}</div>}
              <button className="button button-primary analyze-button" type="submit" disabled={loading || jobDescription.trim().length < 30 || jobDescription.length > 6000}>
                {loading ? <><LoaderCircle size={17} className="spin-icon" /> Reading role requirements...</> : <><Sparkles size={16} /> Analyze my fit <ArrowRight size={16} /></>}
              </button>
            </form>

            <div className="privacy-note"><ShieldIcon /> Your job description is sent to the configured AI service for analysis. The app stores only a short match summary, not the full description.</div>
          </motion.section>

          <motion.section className={`match-result-panel glass ${result ? 'has-result' : ''}`} aria-live="polite" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.2 }}>
            {loading ? (
              <div className="analysis-state">
                <div className="analysis-orbit"><motion.span animate={{ rotate: 360 }} transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}><Sparkles size={23} /></motion.span></div>
                <span className="eyebrow">ANALYSIS IN PROGRESS</span>
                <h2>Connecting the dots.</h2>
                <p>Comparing role requirements with real project and experience signals.</p>
                <div className="analysis-steps"><span className="step-done"><CheckCircle2 size={15} /> Reading the role</span><span className="step-current"><LoaderCircle size={15} className="spin-icon" /> Mapping relevant experience</span><span>Preparing the fit summary</span></div>
              </div>
            ) : result ? (
              <motion.div className="result-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
                <div className="result-topline"><span className="eyebrow">02 / YOUR FIT SNAPSHOT</span><span className="result-live"><span className="availability-dot" /> ANALYSIS COMPLETE</span></div>
                <div className="score-row">
                  <div className="score-ring">
                    <svg viewBox="0 0 120 120" role="img" aria-label={`${result.matchScore} percent match`}>
                      <defs>
                        <linearGradient id="score-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#c4b5fd" />
                          <stop offset="100%" stopColor="#67e8f9" />
                        </linearGradient>
                      </defs>
                      <circle className="score-track" cx="60" cy="60" r="52" />
                      <motion.circle
                        className="score-progress"
                        cx="60"
                        cy="60"
                        r="52"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: result.matchScore / 100 }}
                        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.18 }}
                      />
                    </svg>
                    <div className="score-value"><strong>{result.matchScore}<small>%</small></strong><span>FIT SCORE</span></div>
                  </div>
                  <div className="score-description"><span className="eyebrow">ROLE IDENTIFIED</span><h2>{result.roleTitle}</h2><p>{result.verdict}</p></div>
                </div>
                <div className="result-columns">
                  <div className="result-list strengths-list"><h3><span><CheckCircle2 size={16} /></span> Where I align</h3><ul>{result.strengths.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}</ul></div>
                  <div className="result-list gaps-list"><h3><span><Target size={16} /></span> Room to grow</h3><ul>{result.gaps.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}</ul></div>
                </div>
                <div className="result-disclaimer">AI-assisted assessment based on the profile on this site. Use it as a conversation starter, not a hiring decision.</div>
              </motion.div>
            ) : (
              <div className="empty-result">
                <div className="empty-visual"><div className="empty-ring ring-a" /><div className="empty-ring ring-b" /><div className="empty-core"><Sparkles size={22} /></div><span className="empty-star star-a">✦</span><span className="empty-star star-b">✧</span></div>
                <span className="eyebrow">YOUR FIT REPORT</span>
                <h2>Clarity, not guesswork.</h2>
                <p>Your role-specific strengths and growth areas will show up here once you run an analysis.</p>
                <div className="empty-points"><span><CheckCircle2 size={15} /> Grounded in real projects</span><span><CheckCircle2 size={15} /> Honest about skill gaps</span><span><CheckCircle2 size={15} /> Clear, structured feedback</span></div>
              </div>
            )}
          </motion.section>
        </div>
        <p className="match-footer-note">Powered by Claude Haiku · Built to make the first conversation more useful.</p>
      </div>
    </div>
  );
}

function ShieldIcon() {
  return <CheckCircle2 size={15} aria-hidden="true" />;
}
