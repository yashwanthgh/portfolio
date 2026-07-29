const INFO = [
  { icon: '✉', label: 'Email',    value: 'yugnasura@gmail.com', href: 'mailto:yugnasura@gmail.com' },
  { icon: '📍', label: 'Location', value: 'Bangalore, India',   href: null },
]

const SOCIALS = [
  {
    icon: 'in',
    label: 'LinkedIn',
    meta: 'linkedin.com/in/',
    href: 'https://www.linkedin.com/in/yashwanth-gh/',
    display: 'yashwanth-gh',
  },
  {
    icon: 'gh',
    label: 'GitHub',
    meta: 'github.com/',
    href: 'https://github.com/yashwanthgh',
    display: 'yashwanthgh',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <p className="section-label">Contact</p>
        <h2 className="section-title">Let's work together</h2>
        <p className="section-desc">
          Open to mid-level backend roles focused on distributed systems, high-throughput services,
          and microservices architecture. Based in Bangalore — open to remote and hybrid.
        </p>

        <div className="contact-wrapper">
          <div className="contact-info">
            {INFO.map(item => (
              <div className="contact-item" key={item.label}>
                <div className="contact-icon">{item.icon}</div>
                <div>
                  <div className="contact-label">{item.label}</div>
                  <div className="contact-value">
                    {item.href
                      ? <a href={item.href}>{item.value}</a>
                      : item.value
                    }
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="social-links">
            {SOCIALS.map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="social-link">
                <div className="social-icon">{s.icon}</div>
                <div>
                  <div className="social-meta">{s.meta}</div>
                  <div>{s.display}</div>
                </div>
              </a>
            ))}
            <a href="mailto:yugnasura@gmail.com" className="social-link">
              <div className="social-icon">✉</div>
              <div>
                <div className="social-meta">Send a message</div>
                <div>yugnasura@gmail.com</div>
              </div>
            </a>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="container">
          <p>Built by <span>Yashwanth G H</span> · {new Date().getFullYear()}</p>
        </div>
      </footer>
    </section>
  )
}
