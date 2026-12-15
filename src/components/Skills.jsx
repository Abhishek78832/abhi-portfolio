import { skills } from '../data/content'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import '../styles/skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHeading title="Technical skills">The tools and areas I use most.</SectionHeading>

        <div className="skills-grid">
          {skills.map((group, i) => (
            <Reveal as="article" key={group.title} delay={i * 80} className="skill-card">
              <h3>{group.title}</h3>
              <p>{group.blurb}</p>
              <ul className="chips">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
