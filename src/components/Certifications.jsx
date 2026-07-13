import './Certifications.css'
import cert from '../assets/cert.png'

const CERTS = [
  {
    issuer: 'Fortinet Training Institute',
    title: 'Introduction to the Threat Landscape 3.0',
    date: 'July 2026',
        image: cert, }, 
]

function Certifications() {
  return (
    <section id="certifications">
      <div className="wrap">
        <p className="eyebrow">05 — certifications</p>
        <h2 className="cert__title" data-aos="fade-up">./certs --verify</h2>

        <div className="cert__grid">
          {CERTS.map((c, idx) => (
            <div
              className="cert__card"
              key={c.title}
              data-aos="fade-up"
              data-aos-delay={idx * 120}
            >
              <div className="cert__image-frame">
                <img src={c.image} alt={`${c.issuer} — ${c.title}`} className="cert__image" />
              </div>
              <div className="cert__info">
                <span className="cert__issuer">{c.issuer}</span>
                <h3 className="cert__card-title">{c.title}</h3>
                <span className="cert__date">{c.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications