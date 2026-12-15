import { Github } from 'lucide-react'
import { projects } from '../data/content'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import '../styles/projects.css'

function ProjectCard({ project, index }) {
  return (
    <Reveal
      as="article"
      delay={(index % 2) * 90}
      className={`project-card ${project.featured ? 'is-featured' : ''}`}
    >
      <div className="project-body">
        <h3>{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        <ul className="project-points">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </div>

      <div className="project-foot">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost btn-small"
          aria-label={`${project.title} on GitHub (opens in a new tab)`}
        >
          <Github size={16} aria-hidden="true" /> View on GitHub
        </a>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading title="Projects" />
        <div className="projects-grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}