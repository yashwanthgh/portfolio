const GROUPS = [
  {
    label: 'Languages',
    skills: ['Java', 'C#', 'SQL', 'TypeScript'],
  },
  {
    label: 'Distributed Systems',
    skills: ['Apache Kafka', 'Event-Driven Architecture', 'Microservices', 'REST APIs', 'Async Messaging', 'DLQ Patterns', 'Schema Design'],
  },
  {
    label: 'Backend',
    skills: ['.NET Core / .NET 8', 'ASP.NET Web API', 'Java', 'REST APIs'],
  },
  {
    label: 'Data & Storage',
    skills: ['PostgreSQL', 'Microsoft SQL Server', 'Amazon Redshift', 'MongoDB', 'Redis', 'Apache Kafka'],
  },
  {
    label: 'Cloud & DevOps',
    skills: ['AWS (EKS, S3, EC2)', 'Docker', 'Kubernetes', 'Helm', 'ArgoCD', 'Rancher', 'NewRelic', 'CI/CD'],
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
          Technologies and practices I use to build and operate high-throughput backend systems.
        </p>

        <div className="skills-table">
          {GROUPS.map((g, i) => (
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
