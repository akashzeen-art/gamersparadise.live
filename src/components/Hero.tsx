import { useEffect, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GAMES } from '../data/games'
import { shuffleGames } from '../lib/shuffle'
import './Hero.css'

gsap.registerPlugin(ScrollTrigger)

const CARD_META = [
  { rot: -9, depth: 14 },
  { rot: -5, depth: 10 },
  { rot: -2, depth: 8 },
  { rot: 3, depth: 12 },
  { rot: 0, depth: 6 },
  { rot: 4, depth: 11 },
  { rot: 7, depth: 9 },
  { rot: -4, depth: 13 },
] as const

const SCROLL_MOVES = [
  { x: -260, y: -40, rot: -25 },
  { x: -200, y: 20, rot: -18 },
  { x: -120, y: 80, rot: -10 },
  { x: -40, y: 120, rot: -4 },
  { x: 40, y: 120, rot: 4 },
  { x: 120, y: 80, rot: 12 },
  { x: 200, y: 20, rot: 22 },
  { x: 260, y: -40, rot: 28 },
]

const BIG_WORD = 'big plays'

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null)
  const cards = useMemo(() => shuffleGames(GAMES).slice(0, 8), [])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      const cardEls = gsap.utils.toArray<HTMLElement>('.hero-card', root)

      const narrow = window.matchMedia('(max-width: 750px)')

      gsap.set('.hero-kicker', { y: 16, opacity: 0 })
      gsap.set('.hero-headline .word > span', { y: '105%' })
      gsap.set('.big-results .letter', { y: 80, opacity: 0 })
      gsap.set('#subline', { opacity: 0, y: 20 })

      cardEls.forEach((card) => {
        const rot = parseFloat(card.dataset.rot || '0')
        card.dataset.restRot = String(rot)
        gsap.set(card, { y: -800, rotation: rot + 25, opacity: 0, scale: 0.7 })
      })

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
      intro
        .to('.hero-kicker', { y: 0, opacity: 1, duration: 0.6 }, 0.05)
        .to(
          '.hero-headline .word > span',
          {
            y: '0%',
            duration: 0.9,
            stagger: 0.08,
            ease: 'power3.out',
          },
          0.2,
        )
        .to(
          '.big-results .letter',
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.05,
            ease: 'back.out(1.6)',
          },
          0.45,
        )
        .to(
          cardEls,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotation: (_i, el) => parseFloat((el as HTMLElement).dataset.restRot || '0'),
            duration: 1.1,
            stagger: { each: 0.08, from: 'center' },
            ease: 'back.out(1.4)',
          },
          0.7,
        )
        .to('#subline', { opacity: 1, y: 0, duration: 0.8 }, 1.5)

      cardEls.forEach((card, i) => {
        const rot = parseFloat(card.dataset.restRot || '0')
        gsap.to(card, {
          y: `+=${8 + (i % 3) * 5}`,
          rotation: rot + (i % 2 === 0 ? 1.5 : -1.5),
          duration: 3 + (i % 4) * 0.5,
          delay: 1.8 + i * 0.1,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        })
      })

      let mx = 0
      let my = 0
      let tx = 0
      let ty = 0
      let raf = 0

      const onMove = (e: MouseEvent) => {
        const r = root.getBoundingClientRect()
        mx = ((e.clientX - r.left) / r.width - 0.5) * 2
        my = ((e.clientY - r.top) / r.height - 0.5) * 2
      }
      const onLeave = () => {
        mx = 0
        my = 0
      }

      const parallax = () => {
        tx += (mx - tx) * 0.05
        ty += (my - ty) * 0.05
        cardEls.forEach((card) => {
          const d = parseFloat(card.dataset.depth || '8')
          card.style.translate = `${tx * d}px ${ty * d * 0.5}px`
        })
        raf = requestAnimationFrame(parallax)
      }

      root.addEventListener('mousemove', onMove)
      root.addEventListener('mouseleave', onLeave)
      parallax()

      cardEls.forEach((card) => {
        const onCardMove = (e: MouseEvent) => {
          const r = card.getBoundingClientRect()
          const px = (e.clientX - r.left) / r.width - 0.5
          const py = (e.clientY - r.top) / r.height - 0.5
          gsap.to(card, {
            rotateX: -py * 16,
            rotateY: px * 16,
            scale: 1.12,
            zIndex: 20,
            duration: 0.4,
            ease: 'power2.out',
            transformPerspective: 700,
            overwrite: 'auto',
          })
        }
        const onCardLeave = () => {
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            duration: 0.8,
            ease: 'elastic.out(1, 0.6)',
            overwrite: 'auto',
          })
        }
        card.addEventListener('mousemove', onCardMove)
        card.addEventListener('mouseleave', onCardLeave)
      })

      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.8,
        onUpdate: (self) => {
          const p = self.progress
          const spread = narrow.matches ? 0.22 : 1
          gsap.set('.big-results', { scale: 1 + 0.15 * p, opacity: 1 - 0.4 * p })
          gsap.set('.hero-headline', { y: -60 * p, opacity: 1 - p * 1.5 })
          gsap.set('.hero-kicker', { y: -24 * p, opacity: 1 - p * 1.6 })
          cardEls.forEach((card, i) => {
            const m = SCROLL_MOVES[i]
            const rest = parseFloat(card.dataset.restRot || '0')
            gsap.set(card, {
              x: m.x * p * spread,
              y: m.y * p * spread,
              rotation: rest + m.rot * p * spread,
            })
          })
          gsap.set('#subline', { opacity: 1 - p * 2 })
        },
      })

      const wrap = root.querySelector('.big-results-wrap')
      const onEnter = () => {
        gsap.to('.big-results .letter', {
          y: -8,
          duration: 0.5,
          stagger: 0.03,
          ease: 'back.out(1.6)',
        })
      }
      const onLeaveLetters = () => {
        gsap.to('.big-results .letter', {
          y: 0,
          duration: 0.6,
          stagger: 0.03,
          ease: 'elastic.out(1, 0.6)',
        })
      }
      wrap?.addEventListener('mouseenter', onEnter)
      wrap?.addEventListener('mouseleave', onLeaveLetters)

      return () => {
        cancelAnimationFrame(raf)
        root.removeEventListener('mousemove', onMove)
        root.removeEventListener('mouseleave', onLeave)
        wrap?.removeEventListener('mouseenter', onEnter)
        wrap?.removeEventListener('mouseleave', onLeaveLetters)
      }
    }, root)

    return () => ctx.revert()
  }, [cards])

  return (
    <section className="hero" ref={rootRef}>
      <div className="hero__glow" aria-hidden="true" />

      <p className="hero-kicker">
        <span className="hero-kicker__dot" aria-hidden="true" />
        funz<em>24</em>games
      </p>

      <h1 className="hero-headline small-team" id="smallTeam">
        <span className="word">
          <span>Play</span>
        </span>
        &nbsp;
        <span className="word">
          <span>smarter,</span>
        </span>
      </h1>

      <div className="big-results-wrap">
        <div className="big-results" id="bigResults" aria-hidden="true">
          {BIG_WORD.split('').map((ch, i) => (
            <span key={`${ch}-${i}`} className="letter">
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </div>
      </div>

      <div className="cards-row" id="cardsRow">
        {cards.map((game, i) => (
          <Link
            key={game.slug}
            to={`/play/${game.slug}`}
            className={`hero-card card card-${i + 1}`}
            data-rot={CARD_META[i].rot}
            data-depth={CARD_META[i].depth}
            title={game.name}
          >
            <img src={game.thumbnail} alt={game.name} loading="eager" />
          </Link>
        ))}
      </div>

      <div className="subline" id="subline">
        <div className="subline-actions">
          <a className="arrow-pill" href="#library">
            Browse library
            <span className="ar" aria-hidden="true">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </span>
          </a>
          <a className="ghost-pill" href="#ai-picks">
            Ask AI
          </a>
        </div>
        <div className="subline-text">AI-ranked picks. Instant HTML play. Zero filler.</div>
        <ul className="hero-facts">
          <li>Instant play</li>
          <li>AI ranked</li>
          <li>No download</li>
        </ul>
      </div>
    </section>
  )
}
