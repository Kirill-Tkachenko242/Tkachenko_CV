import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, Check, Cloud, Code2, Copy, GraduationCap, Layers3,
  Mail, MapPin, Network, Phone, Radio, Server, ShieldCheck, Sparkles, TerminalSquare, Workflow,
} from 'lucide-react';

const githubUrl = 'https://github.com/Kirill-Tkachenko242';
const linkedinUrl = 'https://www.linkedin.com/in/kirill-tkachenko-8a6517423/';
const email = 'tkachenkokirl26@gmail.com';
const phone = '+353 83 458 2403';

const projects = [
  {
    number: '01',
    name: 'ResumeMatch',
    label: 'FLAGSHIP · AI & CLOUD',
    description: 'An explainable resume-to-role matching engine. Claude extracts structured signals while transparent weighted MCDA scoring turns them into an auditable result.',
    icon: Sparkles,
    tone: 'violet',
    tags: ['React 19', 'Node.js', 'PostgreSQL 16', 'Claude API', 'Docker Compose', 'Caddy', 'AWS EC2', 'GitHub Actions'],
    metric: '25% → 85%',
    metricLabel: 'recruiter benchmark alignment',
    detail: 'MAE improved from 20.2 to 5.1',
    href: `${githubUrl}?tab=repositories`,
  },
  {
    number: '02',
    name: 'HDCOMP Capstone Cloud Deployment',
    label: 'CLOUD · 2026',
    description: 'Provisioned the AWS networking and compute foundation for a full-stack capstone app, from VPC and subnets through host firewall rules and DNS routing.',
    icon: Cloud,
    tone: 'blue',
    tags: ['AWS EC2', 'VPC', 'Subnets', 'Security Groups', 'Elastic IP', 'Linux', 'DNS'],
    metric: 'Cloud-ready',
    metricLabel: 'full-stack capstone deployment',
    detail: 'Network, host and DNS configuration',
    href: `${githubUrl}?tab=repositories`,
  },
  {
    number: '03',
    name: 'Cloud-Native Interactive CV',
    label: 'INFRASTRUCTURE · THIS SITE',
    description: 'A multi-container portfolio with Caddy ingress, a React experience, Node.js API, isolated MongoDB data tier, and Cloudflare edge protection.',
    icon: Network,
    tone: 'cyan',
    tags: ['Caddy', 'React', 'Node.js', 'Docker Compose', 'MongoDB', 'Cloudflare', 'Claude Haiku 4.5'],
    metric: 'Isolated data',
    metricLabel: 'internal MongoDB network',
    detail: 'Reverse proxy · healthchecks · TLS',
    href: `${githubUrl}/Tkachenko_CV`,
  },
  {
    number: '04',
    name: 'TONWIF Telegram Bot',
    label: 'COMMUNITY · 2024',
    description: 'A Python Telegram community and onboarding bot that helped members get started and supported a community of more than 1,000 users.',
    icon: Radio,
    tone: 'violet',
    tags: ['Python', 'Telebot', 'Telegram API', 'Community', 'Onboarding'],
    metric: '1,000+',
    metricLabel: 'community members served',
    detail: 'Onboarding and community interactions',
    href: `${githubUrl}?tab=repositories`,
  },
];

const stack = [
  { title: 'Cloud & Edge', icon: Cloud, color: 'violet', items: ['AWS EC2', 'VPC', 'Subnets', 'Elastic IP', 'Security Groups', 'Cloudflare', 'Caddy'] },
  { title: 'Containers & CI/CD', icon: Layers3, color: 'cyan', items: ['Docker', 'Docker Compose', 'Kubernetes Pods/Services', 'Helm (foundational)', 'Jenkins Master/Worker', 'Ansible', 'Groovy', 'GitHub Actions', 'IaC'] },
  { title: 'OS & Networking', icon: Network, color: 'blue', items: ['Linux Administration', 'Windows Server', 'TCP/IP', 'Subnetting/CIDR', 'VLAN', 'OSPF', 'EIGRP', 'RIP', 'DNS', 'DHCP', 'NAT', 'Cisco Routers/Switches', 'Port Security'] },
  { title: 'Languages & Data', icon: Server, color: 'pink', items: ['Python', 'Bash', 'PowerShell', 'Groovy', 'SQL', 'JavaScript', 'TypeScript', 'Java', 'PostgreSQL', 'MongoDB'] },
  { title: 'Frontend & Observability', icon: Code2, color: 'cyan', items: ['React', 'Vite', 'Tailwind CSS', 'Prometheus concepts', 'Grafana concepts', 'Nagios concepts'] },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const Icon = project.icon;
  return (
    <motion.article
      className={`project-card glass tone-${project.tone}`}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <div className="project-card-top">
        <span className="project-number">{project.number}</span>
        <span className="project-label">{project.label}</span>
        <span className="project-icon"><Icon size={20} /></span>
      </div>
      <h3>{project.name}</h3>
      <p className="project-description">{project.description}</p>
      <div className="project-tags">
        {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>
      <div className="project-result">
        <div>
          <strong>{project.metric}</strong>
          <span>{project.metricLabel}</span>
        </div>
        <small>{project.detail}</small>
      </div>
      <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
        Explore project <ArrowUpRight size={16} />
      </a>
    </motion.article>
  );
}

export function HomePage() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="page-content">
      <section className="hero section-width">
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div className="availability-pill" variants={reveal}>
            <span className="availability-dot" />
            Open to work <span className="pill-divider">·</span> Dublin, Co Dublin
          </motion.div>
          <motion.p className="hero-kicker" variants={reveal}>DEVOPS · CLOUD · SOFTWARE ENGINEERING</motion.p>
          <motion.h1 variants={reveal}>Kirill<br /><span className="gradient-text">Tkachenko</span></motion.h1>
          <motion.h2 variants={reveal}>Junior DevOps &amp; Cloud Engineer</motion.h2>
          <motion.p className="hero-summary" variants={reveal}>
            I build reliable cloud infrastructure, containerized applications and AI-powered systems — from automated delivery pipelines to thoughtful product interfaces.
          </motion.p>
          <motion.div className="hero-actions" variants={reveal}>
            <a href="#projects" className="button button-primary">Explore projects <ArrowRight size={16} /></a>
            <Link to="/ai-match" className="button button-secondary"><Sparkles size={16} /> AI job fit check</Link>
            <a href={githubUrl} target="_blank" rel="noreferrer" className="button button-quiet">GitHub <ArrowUpRight size={15} /></a>
          </motion.div>
          <motion.div className="hero-meta" variants={reveal}>
            <span><MapPin size={15} /> Dublin, Co Dublin, Ireland</span>
            <span><ShieldCheck size={15} /> Infrastructure-minded engineer</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
          aria-label="Abstract orbital illustration"
        >
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-middle" />
          <div className="orbit orbit-inner" />
          <motion.div className="hero-core" animate={{ y: [0, -9, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
            <div className="core-halo" />
            <span className="core-initials">KT</span>
            <span className="core-role">CLOUD<br />ENGINEER</span>
          </motion.div>
          <motion.span className="orbit-node node-one" animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}><Cloud size={18} /></motion.span>
          <motion.span className="orbit-node node-two" animate={{ rotate: -360 }} transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}><Code2 size={17} /></motion.span>
          <span className="art-caption"><span className="availability-dot" /> SYSTEMS THAT SCALE</span>
          <span className="art-coordinate">53°20' N · 6°15' W</span>
        </motion.div>
        <a className="scroll-cue" href="#about"><ArrowDown size={15} /> Scroll to explore</a>
      </section>

      <section className="section-width section-block" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Engineering with a systems mindset." copy="I enjoy connecting the layers: product experience, application code, infrastructure and the automation that keeps everything moving." />
        <div className="bento-grid">
          <motion.article className="bento-card bento-intro glass" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <span className="card-icon icon-violet"><MapPin size={19} /></span>
            <span className="bento-label">BASED IN</span>
            <h3>Dublin, Ireland</h3>
            <p>Stamp 2 student visa · completing Level 8 Computing at NCI.</p>
            <div className="focus-pills"><span>Stamp 1G</span><span>Full-time · Feb 2027</span></div>
            <span className="card-orb" />
          </motion.article>
          <motion.article className="bento-card bento-focus glass" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.08 }}>
            <span className="card-icon icon-cyan"><TerminalSquare size={19} /></span>
            <span className="bento-label">WHAT I DO</span>
            <h3>Cloud to interface</h3>
            <p>DevOps, cloud engineering and full-stack development — with a focus on reliable, maintainable systems.</p>
            <div className="focus-pills"><span>DevOps</span><span>Cloud</span><span>Full-stack</span></div>
          </motion.article>
          <motion.article className="bento-card bento-production glass" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.16 }}>
            <span className="card-icon icon-blue"><Server size={19} /></span>
            <span className="bento-label">HANDS-ON WITH</span>
            <h3>Production-minded tools</h3>
            <p>AWS EC2, Docker, Caddy, Cloudflare and Claude API — applied across deployed and portfolio projects.</p>
            <div className="mini-stack"><span>AWS</span><span>Docker</span><span>Caddy</span><span>Cloudflare</span><span>Claude</span></div>
          </motion.article>
          <motion.article className="bento-card bento-stat glass" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.22 }}>
            <span className="stat-value">85<span>%</span></span>
            <span className="stat-caption">recruiter benchmark alignment</span>
            <span className="stat-footnote">ResumeMatch · measured across 20 test pairs</span>
            <span className="stat-sparkline" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></span>
          </motion.article>
        </div>
      </section>

      <section className="section-width section-block" id="projects">
        <SectionHeading eyebrow="SELECTED WORK" title="Projects built to make an impact." copy="Four projects across explainable AI, cloud deployments, containerized infrastructure and community software." />
        <div className="projects-grid">
          {projects.map((project, index) => <ProjectCard key={project.number} project={project} index={index} />)}
        </div>
      </section>

      <section className="section-width section-block" id="stack">
        <SectionHeading eyebrow="TOOLS OF THE TRADE" title="A stack for shipping end to end." />
        <div className="stack-grid">
          {stack.map(({ title, icon: Icon, color, items }, index) => (
            <motion.article key={title} className="stack-card glass" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
              <span className={`card-icon icon-${color}`}><Icon size={19} /></span>
              <h3>{title}</h3>
              <div className="stack-pills">{items.map((item) => <span key={item}>{item}</span>)}</div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section-width section-block" id="experience">
        <SectionHeading eyebrow="THE JOURNEY SO FAR" title="Experience & education." />
        <div className="journey-grid">
          <div className="journey-column">
            <h3 className="column-heading"><Workflow size={17} /> Experience</h3>
            <motion.article className="timeline-card glass" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <span className="timeline-dot" />
              <div className="timeline-top"><span>Nov 2024 — Apr 2025</span><span className="timeline-tag">DEVOPS</span></div>
              <h4>DevOps Engineer</h4>
              <p className="timeline-company">LUKOIL-Technologies</p>
              <ul>
                <li>Designed Jenkins CI/CD with one Master and two Worker nodes for enterprise delivery.</li>
                <li>Wrote Groovy automation to diff Git repositories and trigger downstream pipelines.</li>
                <li>Used Ansible for server configuration and repeatable releases; automated Linux and Windows Server tasks with Bash and PowerShell.</li>
              </ul>
            </motion.article>
            <motion.article className="timeline-card glass" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <span className="timeline-dot timeline-dot-cyan" />
              <div className="timeline-top"><span>Jun 2024 — Nov 2024</span><span className="timeline-tag tag-cyan">FRONTEND</span></div>
              <h4>Frontend Developer</h4>
              <p className="timeline-company">LUKOIL-Technologies</p>
              <ul>
                <li>Built modular, responsive web interfaces with React, TypeScript and Tailwind CSS.</li>
                <li>Created step-by-step onboarding that reduced support requests.</li>
                <li>Worked in Scrum/Kanban teams and participated in GitHub code reviews.</li>
              </ul>
            </motion.article>
          </div>

          <div className="journey-column">
            <h3 className="column-heading"><GraduationCap size={18} /> Education & credentials</h3>
            <motion.article className="education-card glass" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <span className="card-icon icon-violet"><GraduationCap size={19} /></span>
              <span className="education-date">2026 — 2027</span>
              <h4>Higher Diploma in Science in Computing</h4>
              <p>National College of Ireland · Dublin</p>
              <span className="education-detail">Level 8 · completing January 2027 · Stamp 2 now · full-time 12-month Stamp 1G Graduate Visa from February 2027</span>
            </motion.article>
            <motion.article className="education-card glass" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <span className="card-icon icon-blue"><GraduationCap size={19} /></span>
              <span className="education-date">2021 — 2025</span>
              <h4>Integrated Information Automated Systems</h4>
              <p>Gubkin University · Integrated Information Automated Systems</p>
              <span className="education-detail">Foundation in programming, information systems and software development</span>
            </motion.article>
            <motion.div className="credentials-card glass" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.18 }}>
              <div><Award size={17} /><span>AI and Ethics · NCI / Salesforce</span><small>Dec 2026 · AIE-2026-0053-4AAC</small></div>
              <div><Check size={17} /><span>IELTS</span><small>Band 6.5</small></div>
            </motion.div>
          </div>
        </div>
      </section>

      <motion.section className="contact-banner section-width" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} id="contact">
        <div className="contact-glow" />
        <span className="eyebrow">LET’S BUILD SOMETHING RELIABLE</span>
        <h2>Have a role in mind?<br /><span className="gradient-text">Let’s talk.</span></h2>
        <p>Open to junior DevOps, cloud engineering and full-stack opportunities in Dublin and beyond.</p>
        <div className="contact-actions">
          <a className="button button-primary" href={`mailto:${email}`}>Get in touch <ArrowUpRight size={16} /></a>
          <button className="button button-secondary" type="button" onClick={copyEmail}>{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Email copied' : 'Copy email'}</button>
          <a className="button button-quiet" href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
          <a className="button button-quiet" href={`tel:${phone.replace(/\s/g, '')}`}><Phone size={15} /> {phone}</a>
        </div>
      </motion.section>

      <footer className="site-footer section-width">
        <a href="#" className="footer-brand">KT<span>·</span></a>
        <p>Designed and built with intention in Dublin.</p>
        <div><a href={githubUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a><a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a><a href={`mailto:${email}`}><Mail size={12} /> {email}</a><a href={`tel:${phone.replace(/\s/g, '')}`}><Phone size={12} /> {phone}</a></div>
        <span className="footer-year">© {new Date().getFullYear()} Kirill Tkachenko</span>
      </footer>
    </div>
  );
}
