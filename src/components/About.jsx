import { about } from '../data/content'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import '../styles/about.css'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading title="About me">Who I am and what I'm working towards.</SectionHeading>

        <div className="about-grid">
          <Reveal className="about-text">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={120}>
            <dl className="facts">
              {about.facts.map((f) => (
                <div key={f.label} className="fact">
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
