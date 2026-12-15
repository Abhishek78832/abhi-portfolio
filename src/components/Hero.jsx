import { profile } from '../data/content'
import PacketStream from './PacketStream'
import '../styles/hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-role">{profile.role}</p>
          <h1>
            <span className="hero-name">{profile.name}</span>
            {profile.headline}
          </h1>
          <p className="hero-intro">{profile.intro}</p>

          <ul className="hero-focus" aria-label="Areas of focus">
            {profile.focus.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>

        <div className="hero-visual">
          <PacketStream />
        </div>
      </div>
    </section>
  )
}