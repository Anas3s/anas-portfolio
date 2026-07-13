import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <span>© {new Date().getFullYear()} Belhadj Anas</span>
        <span className="footer__mono">built with React · Vite · AOS</span>
      </div>
    </footer>
  )
}

export default Footer
