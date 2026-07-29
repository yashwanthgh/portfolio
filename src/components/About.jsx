const IMPACT = [
  { number: '2.4M',  desc: 'Audit events processed daily via Kafka pipeline' },
  { number: '90%',   desc: 'Reduction in DB read load via Redis caching' },
  { number: '~85%',  desc: 'API response time improvement post-migration' },
  { number: '15',    desc: 'Kafka topics designed and operated in production' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <p className="section-label">About Me</p>
        <h2 className="section-title">Building services that hold up under load</h2>

        <div className="about-grid">
          <div className="about-text">
            <p>
              I'm a backend engineer based in <strong>Bangalore, India</strong>, currently at Lytx
              building event-driven distributed systems. I like taking{' '}
              <span className="hl">end-to-end ownership of services</span> — from API design and
              schema decisions to deployment and on-call debugging.
            </p>
            <p>
              Over the last year I've shipped a Kafka-based audit ingestion pipeline processing up
              to <span className="hl">2.4M events/day</span>, built a Driver Score service from
              scratch (domain model → APIs → UI), and migrated 3–5 services off a legacy .NET 3
              monolith — cutting response times by ~85% in the process.
            </p>
            <p>
              My main stack is <strong>.NET 8 and Java</strong> on the backend, PostgreSQL and
              Redis for data, and <strong>AWS EKS</strong> with Kubernetes and ArgoCD for
              infra. Outside of work I build small side tools — mostly in C# and JS — to scratch
              my own itches.
            </p>
          </div>

          <div className="impact-grid">
            {IMPACT.map(item => (
              <div className="impact-card" key={item.number}>
                <div className="impact-number">{item.number}</div>
                <div className="impact-desc">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
