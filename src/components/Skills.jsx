import './Skills.css'

const GROUPS = [
  {
    name: 'frontend',
    items: ['JavaScript (ES6+)', 'React', 'JSX & Hooks', 'HTML5 & CSS3', 'Vite', 'Git / GitHub'],
  },
  {
    name: 'security & systems',
    items: [ 'Networking fundamentals', 'Linux basics', 'Reverse engineering (learning)', 'OS internals'],
  },
  {
    name: 'in progress',
    items: ['Node.js', 'React Router', 'REST APIs'],
  },
]

function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <p className="eyebrow">02 — skills</p>
        <h2 className="skills__title" data-aos="fade-up">./skills --list</h2>

        <div className="skills__grid">
          {GROUPS.map((g, idx) => (
            <div
              className="skills__card"
              key={g.name}
              data-aos="fade-up"
              data-aos-delay={idx * 120}
            >
              <h3 className="skills__card-title">{g.name}</h3>
              <ul className="skills__list">
                {g.items.map((item) => (
                  <li key={item}>
                    <span className="skills__bullet">▸</span>{item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
