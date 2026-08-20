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
              building event-driven distributed systems. My core stack is{' '}
              <span className="hl">.NET, PostgreSQL, Kafka, Redis, and AWS</span> — I know these
              tools well enough to debug them at 2 AM.
            </p>
            <p>
              Over the past two years I've shipped a Kafka-based audit ingestion pipeline processing up
              to <span className="hl">2.4M events/day</span>, built a Driver Score service from
              scratch (domain model → APIs → UI), and migrated 3–5 services off a legacy .NET 3
              monolith — cutting response times by ~85%.
            </p>
            <p>
              I'm a strong <strong>team player</strong> — I'll unblock a teammate, jump into a
              codebase I've never seen, or sit with a problem until it makes sense. Outside of work
              I build small tools in C# to scratch my own itches, mostly with AI in the loop.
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
