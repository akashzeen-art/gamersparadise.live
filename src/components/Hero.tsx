import HeroCarousel from './HeroCarousel'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__glow" />
      <div className="hero__glow hero__glow--secondary" />

      <div className="hero__center">
        <div className="hero__banner">
          <span className="hero__banner-corner hero__banner-corner--tl" aria-hidden="true" />
          <span className="hero__banner-corner hero__banner-corner--tr" aria-hidden="true" />
          <span className="hero__banner-corner hero__banner-corner--bl" aria-hidden="true" />
          <span className="hero__banner-corner hero__banner-corner--br" aria-hidden="true" />
          <span className="hero__banner-scan" aria-hidden="true" />
          <div className="hero__banner-inner">
            <img
              className="hero__banner-img"
              src="/speed-ludo.png"
              alt="Speed Ludo"
              width={900}
              height={320}
            />
          </div>
        </div>

        <HeroCarousel />
      </div>
    </section>
  )
}
