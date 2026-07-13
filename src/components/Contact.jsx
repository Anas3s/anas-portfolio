import './Contact.css'

function Contact() {
  return (
    <section id="contact">
      <div className="wrap contact__inner" data-aos="zoom-in">
        <p className="eyebrow">04 — contact</p>
        <h2 className="contact__title">
          Let's build <span className="accent">something.</span>
        </h2>
        <p className="contact__sub">
          Open to internships, freelance front-end work, and anything that lets me
          learn how systems break and how to build them so they don't.
        </p>
        <div className="contact__actions">
          <a href="mailto:bljanas58@gmail.com" className="btn btn--primary">Email me</a>
          <a href="https://github.com/Anas3s" target="_blank" rel="noreferrer" className="btn btn--ghost">GitHub</a>
          <a href="https://www.linkedin.com/in/anas-sf-belhadj-872410408/" target="_blank" rel="noreferrer" className="btn btn--ghost">LinkedIn</a>
        </div>
      </div>
    </section>
  )
}

export default Contact
