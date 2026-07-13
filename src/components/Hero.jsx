import { useEffect, useState } from 'react'
import photo from '../assets/anas.jpg'
import './Hero.css'

const LINE_1 = 'whoami'
const LINE_2 = 'Belhadj Anas — CS student @ USTHB, building the full-stack + security path.'

function useTypewriter(text, speed = 35, startDelay = 400) {
  const [out, setOut] = useState('')

  useEffect(() => {
    let i = 0
    let interval
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        i += 1
        setOut(text.slice(0, i))
        if (i >= text.length) clearInterval(interval)
      }, speed)
    }, startDelay)
    return () => {
      clearTimeout(timeout)
      clearInterval(interval)
    }
  }, [text, speed, startDelay])

  return out
}

function Hero() {
  const typed = useTypewriter(LINE_2)

  return (
    <section id="top" className="hero">
      <div className="wrap hero__grid">
        <div data-aos="fade-right" data-aos-duration="700">
          <p className="eyebrow">available for internships / freelance</p>
          <div className="hero__terminal">
            <div className="hero__terminal-bar">
              <span className="dot dot--red" />
              <span className="dot dot--gold" />
              <span className="dot dot--green" />
              <span className="hero__terminal-title">anas@usthb: ~</span>
            </div>
            <div className="hero__terminal-body">
              <p><span className="prompt">$</span> {LINE_1}</p>
              <p className="hero__typed">{typed}<span className="caret">▌</span></p>
            </div>
          </div>

          <h1 className="hero__title">
            Full-stack developer, <span className="accent">wired for security.</span>
          </h1>
          <p className="hero__sub">
            React &amp; JavaScript on the front, systems and network fundamentals underneath.
            Fortinet-certified, currently deep in the internals of how the web actually runs.
          </p>
          <div className="hero__cta">
            
            <a href="#contact" className="btn btn--ghost">Get in touch</a>
          </div>
        </div>

        <div className="hero__portrait-wrap" data-aos="fade-left" data-aos-duration="700" data-aos-delay="150">
          <div className="hero__portrait-frame">
            <img src={photo} alt="Belhadj Anas" className="hero__portrait" />
            <div className="hero__scan" />
          </div>
          <div className="hero__tag">
            <span className="dot dot--green" /> status: online
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
