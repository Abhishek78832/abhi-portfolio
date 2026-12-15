import { education } from '../data/content'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import '../styles/education.css'

export default function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <SectionHeading title="Education" />

        <ol className="timeline">
          {education.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 100} className="timeline-item">
              <span className="timeline-period">{item.period}</span>
              <h3>{item.title}</h3>
              <p className="timeline-place">{item.place}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}