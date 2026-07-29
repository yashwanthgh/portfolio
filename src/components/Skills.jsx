const GROUPS = [
  {
    label: 'Languages',
    skills: ['C#', 'SQL'],
  },
  {
    label: 'Backend',
    skills: ['.NET Core / .NET 8', 'ASP.NET Web API', 'REST APIs', 'Microservices'],
  },
  {
    label: 'Distributed Systems',
    skills: ['Apache Kafka', 'Event-Driven Architecture', 'Async Messaging', 'DLQ Patterns', 'Schema Design'],
  },
  {
    label: 'Data & Storage',
    skills: ['PostgreSQL', 'Redis', 'Amazon Redshift', 'SQL Server', 'MongoDB', 'Materialized Views', 'Liquibase'],
  },
  {
    label: 'Workflow & Orchestration',
    skills: ['Apache Airflow', 'DAGs'],
  },
  {
    label: 'Cloud & DevOps',
    skills: ['AWS (EKS, S3, EC2)', 'Docker', 'Kubernetes', 'Helm', 'ArgoCD', 'Rancher', 'NewRelic', 'CI/CD'],
  },
  {
    label: 'Also worked with',
    skills: ['Java', 'Angular', 'TypeScript'],
  },
  {
    label: 'Practices & AI Tools',
    skills: ['SOLID', 'OOP', 'Unit Testing (nUnit)', 'Code Review', 'Agile / Scrum', 'On-call Debugging', 'Claude', 'GitHub Copilot', 'Cursor'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <p className="section-label">Skills</p>
        <h2 className="section-title">Technical toolkit</h2>
        <p className="section-desc">
          My actual day-to-day stack. I'm comfortable owning backend problems end-to-end — debugging production, unblocking teammates, and figuring out what's broken before anyone else does.
        </p>

        <div className="skills-table">
          {GROUPS.map(g => (
            <div className="skills-row" key={g.label}>
              <div className="skill-cat">{g.label}</div>
              <div className="skill-items">
                {g.skills.map((s, j) => (
                  <span key={s}>
                    {s}
                    {j < g.skills.length - 1 && <span className="skill-sep"> · </span>}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
