export const KIRILL_PROFILE = `
Candidate: Kirill Tkachenko
Location: Dublin, Ireland (Eligible to work, EU/Stamp permissions as applicable)
Target Roles: Junior DevOps Engineer, Cloud Engineer, Systems Development Engineer, Full-Stack Cloud Developer

Core Infrastructure & DevOps Stack:
- Containers & Orchestration: Docker, Docker Compose (multi-stage builds, bridge network isolation, non-root containers, healthchecks)
- Web Servers & Reverse Proxy: Caddy (automatic HTTPS/TLS, reverse proxying, security headers), Nginx
- Cloud & Hosting: AWS (EC2, Elastic IP, VPC/Security Groups, IAM), Cloudflare (DNS, WAF, SSL/TLS, Rate Limiting)
- CI/CD & Version Control: GitHub Actions (automated testing, Docker builds, SSH/container deployment), Git
- Databases: PostgreSQL 16, MongoDB
- Backend & Scripting: Node.js, Express, TypeScript, Bash, Python
- Frontend: React 19, Vite, Tailwind CSS

Flagship Production Project — ResumeMatch:
- Built an explainable resume-to-job matching platform using React 19, Node.js, Express, PostgreSQL 16, and Anthropic Claude API (claude-haiku-4-5).
- Architected hybrid AI + deterministic scoring: used Claude strictly for structured entity extraction from unstructured resumes/JDs, paired with transparent Multi-Criteria Decision Analysis (MCDA) weighted arithmetic.
- Improved scoring alignment with human recruiter benchmarks across 20 test pairs from 25% (MAE 20.2) to 85% (MAE 5.1).
- Deployed on AWS EC2 (Ubuntu) using Docker Compose with isolated internal/external networks and Caddy reverse proxy for zero-config HTTPS.
- Automated build and deployment pipeline via GitHub Actions.
`;
