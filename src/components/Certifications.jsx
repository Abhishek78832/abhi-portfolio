import { certifications } from '../data/content'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import '../styles/certifications.css'

const statusClass = (s) => s.toLowerCase().replace(/\s+/g, '-')

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionHeading title="Certifications">Completed, in progress and planned.</SectionHeading>

        <div className="cert-grid">
          {certifications.map((c, i) => (
            <Reveal as="article" key={c.name} delay={(i % 2) * 90} className="cert-card">
              <div>
                <h3>{c.name}</h3>
                <p>{c.issuer}</p>
              </div>
              <span className={`status status-${statusClass(c.status)}`}>{c.status}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
