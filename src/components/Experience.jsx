import { useState } from 'react'

const PROJECTS = [
  {
    title: 'Event-Driven Audit Ingestion Pipeline',
    stack: '.NET 8 · Kafka · PostgreSQL · Redis · AWS EKS',
    bullets: [
      'Designed and shipped a distributed ingestion pipeline processing 50K–2.4M audit events/day across 15 Kafka topics, owning 70% of backend and database design end-to-end.',
      'Chose Kafka over synchronous REST for high-throughput async processing, service decoupling, and event replay; modelled topic partitioning around producer throughput and consumer parallelism.',
      'Built Kafka consumers with a dead-letter queue (DLQ) strategy — captured failed messages for investigation and reprocessing without blocking the live pipeline.',
      'Partitioned PostgreSQL tables by audit type and timestamp to match client query patterns; cut DB read load by 90% with Redis caching plus targeted invalidation for change-detection logic.',
      'Built query APIs powering a client-facing audit dashboard with full who/what/when traceability across business entities.',
      'Defined Kafka event contracts and schema versioning approach; mentored SDE-I and SDE-II engineers on consumer patterns and codebase onboarding.',
    ],
  },
  {
    title: 'Driver Score Service — End-to-End Ownership',
    stack: 'Java · .NET · Amazon Redshift · Redis · Angular',
    bullets: [
      'Delivered a production Driver Score service end-to-end — defined service domain, set up infrastructure, built REST APIs, integrated Amazon Redshift for analytics, and wired cross-service communication.',
      'Took throughput from 15 RPS failing at a 54% error rate to 30 RPS with zero errors, and cut median response time from 32 s to 700 ms — profiled bottlenecks and iterated on fixes using Claude.',
      'Implemented Redis caching with targeted invalidation so freshly edited scores surface immediately — eliminated stale-read complaints from product.',
      'Built the Java backend using AI-assisted development (Claude, Cursor), accelerating delivery while owning design decisions, code review, and production correctness.',
      'Delivered the Angular UI to Figma spec, partnering with design to ship a pixel-accurate, production-ready experience.',
    ],
  },
  {
    title: 'Monolith-to-Microservice Migration',
    stack: '.NET 3 → .NET 8 · SQL Server → PostgreSQL',
    bullets: [
      'Migrated 3–5 services from a legacy .NET 3 / SQL Server monolith to .NET 8 microservices on PostgreSQL using a dual-write strategy for zero-downtime cutover.',
      'Improved API response times from ~5 s to under 800 ms (~85% reduction) after migration.',
      'Built idempotent migration tooling that bulk-copied hundreds of thousands of records with resumable tracking after interrupted runs.',
      'Handled schema transformations: remapped SQL Server identity columns to PostgreSQL sequences, restructured/normalised tables, and converted stored procedures into application-level logic.',
    ],
  },
  {
    title: 'Platform & Reliability',
    stack: 'Kubernetes · ArgoCD · Rancher · NewRelic · AWS EKS',
    bullets: [
      'Diagnosed and resolved a production OOM pod failure within minutes using ArgoCD deployment history, Rancher metrics, and NewRelic logs; restored service by tuning pod resource limits.',
      'Comfortable operating in AWS EKS with Helm, deployment rollouts, log aggregation, and on-call debugging.',
    ],
  },
]

export default function Experience() {
  const [open, setOpen] = useState(0)

  const toggle = i => setOpen(open === i ? -1 : i)

  return (
    <section id="experience" className="section">
      <div className="container">
        <p className="section-label">Experience</p>
        <h2 className="section-title">What I've built</h2>

        <div className="exp-timeline">
          <div className="exp-company">
            <h3>Lytx</h3>
            <span className="exp-meta">Software Engineer · Jun 2024 – Present · Bangalore, India</span>
          </div>

          <div className="exp-projects">
            {PROJECTS.map((p, i) => (
              <div
                key={p.title}
                className={`exp-card${open === i ? ' open' : ''}`}
                onClick={() => toggle(i)}
              >
                <div className="exp-card-header">
                  <div>
                    <div className="exp-card-title">{p.title}</div>
                    <div className="exp-card-stack">{p.stack}</div>
                  </div>
                  <span className="exp-card-chevron">▾</span>
                </div>
                <div className="exp-card-body">
                  <ul>
                    {p.bullets.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: '3.5rem' }}>
          <p className="section-label">Education</p>
          <div className="edu-card">
            <div className="edu-title">B.E. – Aeronautical Engineering</div>
            <div className="edu-meta">
              Shree Devi Institute of Technology, Mangalore &nbsp;·&nbsp; Aug 2019 – May 2023
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
