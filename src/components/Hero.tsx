import './Hero.css'

type HeroProps = {
  total: number
}

export default function Hero({ total }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero__glow" />
      <p className="hero__brand">AI Gameopedia</p>
      <h1 className="hero__title">Play smarter in the dark cosmos</h1>
      <p className="hero__sub">
        {total} HTML games, AI picks tuned to your mood, instant play — no downloads.
      </p>
      <div className="hero__cta">
        <a className="hero__btn hero__btn--primary" href="#ai-picks">
          Get AI picks
        </a>
        <a className="hero__btn hero__btn--ghost" href="#library">
          Browse library
        </a>
      </div>
    </section>
  )
}
