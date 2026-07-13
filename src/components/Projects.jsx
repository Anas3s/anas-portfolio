import './Projects.css'

const PROJECTS = [
  {
    tag: 'react',
    title: 'This portfolio',
    desc: 'Built with React + Vite, scroll animations with AOS, custom terminal-themed UI.',
    stack: ['React', 'Vite', 'AOS'],
  },
  {
    tag: 'coming soon',
    title: 'Full-stack app with API integration',
    desc: 'Next roadmap milestone: connecting a React front end to a real backend and REST API.',
    stack: ['React', 'Node.js', 'REST'],
  },
]

function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <p className="eyebrow">03 — projects</p>
        <h2 className="proj__title" data-aos="fade-up">what I've been building</h2>

        <div className="proj__grid">
          {PROJECTS.map((p, idx) => (
            <article
              className="proj__card"
              key={p.title}
              data-aos="fade-up"
              data-aos-delay={idx * 120}
            >
              <span className="proj__tag">{p.tag}</span>
              <h3 className="proj__card-title">{p.title}</h3>
              <p className="proj__desc">{p.desc}</p>
              <div className="proj__stack">
                {p.stack.map((s) => (
                  <span key={s} className="proj__chip">{s}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
