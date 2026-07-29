const PROJECTS = [
  {
    name: 'repo-reaper',
    tagline: 'Bulk archive or delete GitHub repos from the terminal',
    desc: 'Built because the GitHub web UI forces you to delete repos one by one. Gives you a multi-select TUI, three safety modes (dry-run / archive / delete), and timestamped JSON logs of every operation. Will warn you before touching anything with traction.',
    tags: ['.NET 8', 'C#', 'Octokit', 'Spectre.Console', 'GitHub API'],
    href: 'https://github.com/yashwanthgh/repo-reaper',
    highlight: 'MIT · CLI tool',
  },
  {
    name: 'net-flow-analyzer',
    tagline: 'Chrome DevTools Network tab — but automated',
    desc: 'Spins up a real Chromium browser via Playwright, records every HTTP request and response, then surfaces only the critical-path calls after stripping ads, trackers, fonts, and noise. Useful for reverse-engineering APIs and debugging web app traffic patterns.',
    tags: ['.NET 8', 'C#', 'Playwright', 'JSONL', 'Browser Automation'],
    href: 'https://github.com/yashwanthgh/net-flow-analyzer',
    highlight: 'MIT · Debugging tool',
  },
  {
    name: 'gmail-expense-tracker',
    tagline: 'Auto-log Indian bank transactions to Google Sheets',
    desc: 'Runs entirely inside Google Apps Script — no external services. Polls Gmail every 5 minutes, parses transaction emails from HDFC, Canara, and SBI Card, deduplicates by reference number, and writes entries into monthly tabs with running totals.',
    tags: ['Google Apps Script', 'Gmail API', 'Google Sheets API', 'JavaScript'],
    href: 'https://github.com/yashwanthgh/gmail-expense-tracker',
    highlight: 'No-infra automation',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <p className="section-label">Side Projects</p>
        <h2 className="section-title">Things I built for fun</h2>
        <p className="section-desc">
          Tools I built to scratch my own itches, using Claude and Cursor throughout. Each one ships, has a README, and does one thing well.
        </p>

        <div className="projects-grid">
          {PROJECTS.map(p => (
            <div className="project-card" key={p.name}>
              <div className="project-top">
                <div>
                  <div className="project-name">{p.name}</div>
                  <div className="project-tagline">{p.tagline}</div>
                </div>
                <span className="project-badge">{p.highlight}</span>
              </div>
              <p className="project-desc">{p.desc}</p>
              <div className="project-footer">
                <div className="project-tags">
                  {p.tags.map(t => <span className="project-tag" key={t}>{t}</span>)}
                </div>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View on GitHub →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
