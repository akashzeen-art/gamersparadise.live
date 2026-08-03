import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <img
          className="footer__logo"
          src="/logo.png"
          alt="AI Gameopedia"
          width={200}
          height={50}
        />
        <p className="footer__copy">
          Dark-cosmos arcade · AI mood picks · Instant HTML play
        </p>
      </div>
    </footer>
  )
}
