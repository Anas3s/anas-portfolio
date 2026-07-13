import './About.css'

const FACTS = [
  { label: 'education', value: 'L2 Computer Science, USTHB' },
  { label: 'focus', value: 'Full-stack dev (React / JS) + cybersecurity fundamentals' },
  { label: 'certification', value: 'Fortinet — Threat Landscape Course 3.0' },
  { label: 'driving question', value: 'How does the system actually work, underneath?' },
]

function About() {
  return (
    <section id="about">
      <div className="wrap about__grid">
        <div data-aos="fade-up">
          <p className="eyebrow">01 — about</p>
          <h2 className="about__title">
            I like understanding things from the inside out —
            <span className="accent"> code and systems both.</span>
          </h2>
          <p className="about__body">
            I'm a Computer Science student at USTHB, working toward becoming a full-stack
            developer while building a parallel foundation in cybersecurity. Fortinet's
            Threat Landscape Course certification was the starting point — I'm continuing to dig
            into how networks, operating systems, and applications actually behave, not just
            how to use them.
          </p>
          <p className="about__body">
            That same curiosity shapes how I build on the front end: I want to know why a
            re-render happens, not just how to trigger one. 
          </p>
        </div>

        <div className="about__facts" data-aos="fade-up" data-aos-delay="150">
          {FACTS.map((f) => (
            <div className="fact" key={f.label}>
              <span className="fact__label">{f.label}</span>
              <span className="fact__value">{f.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
