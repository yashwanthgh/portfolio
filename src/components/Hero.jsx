import { useState, useEffect } from 'react'

const ROLES = [
  'Backend Software Engineer',
  'Distributed Systems Architect',
  'Kafka & Microservices',
  'AWS EKS Engineer',
]

export default function Hero() {
  const [idx, setIdx]           = useState(0)
  const [text, setText]         = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const target = ROLES[idx]
    let t

    if (!deleting && text.length < target.length) {
      t = setTimeout(() => setText(target.slice(0, text.length + 1)), 65)
    } else if (!deleting && text.length === target.length) {
      t = setTimeout(() => setDeleting(true), 2600)
    } else if (deleting && text.length > 0) {
      t = setTimeout(() => setText(text.slice(0, -1)), 38)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setIdx((idx + 1) % ROLES.length)
    }

    return () => clearTimeout(t)
  }, [text, deleting, idx])

  return (
    <section id="hero" className="hero">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="container hero-content">
        <p className="hero-greeting">// Hi, I'm</p>
        <h1 className="hero-name">Yashwanth G H</h1>

        <div className="hero-role">
          <span className="role-accent">{text}</span>
          <span className="cursor">|</span>
        </div>

        <p className="hero-summary">
          Backend engineer with 2.6+ years building event-driven distributed systems end-to-end.
          Designing resilient, high-throughput services on AWS EKS — from Kafka pipelines to
          zero-downtime microservice migrations.
        </p>

        <div className="hero-actions">
          <a href="#experience" className="btn-primary">View My Work →</a>
          <a href="#contact"    className="btn-secondary">Get In Touch</a>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">2.4M</span>
            <span className="stat-label">events / day</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">90%</span>
            <span className="stat-label">DB load reduced</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">~85%</span>
            <span className="stat-label">API speedup</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">2.6+</span>
            <span className="stat-label">years exp.</span>
          </div>
        </div>
      </div>
    </section>
  )
}
