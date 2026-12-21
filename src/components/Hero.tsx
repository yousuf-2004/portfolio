import { useEffect, useRef, type PointerEvent } from 'react'
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { RevealText } from './RevealText'
import { profile } from '../data/profile'

const ease = [0.22, 1, 0.36, 1] as const
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
})

/** Slow violet light behind the hero. Transform-only animation, still for reduced motion. */
function AmbientLight() {
  const reduce = useReducedMotion()
  const loop = (x: number[], y: number[], d: number) =>
    reduce ? {} : { animate: { x, y }, transition: { duration: d, repeat: Infinity, repeatType: 'mirror' as const, ease: 'easeInOut' as const } }
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -top-[30%] left-[35%] size-[70vmax] rounded-full opacity-60"
        style={{ background: 'radial-gradient(closest-side, color-mix(in srgb, var(--violet) 38%, transparent), transparent)' }}
        {...loop([0, -120, 60], [0, 80, -40], 22)}
      />
      <motion.div
        className="absolute -bottom-[45%] -left-[20%] size-[60vmax] rounded-full opacity-40"
        style={{ background: 'radial-gradient(closest-side, color-mix(in srgb, var(--violet) 30%, transparent), transparent)' }}
        {...loop([0, 140, -30], [0, -60, 30], 28)}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,var(--bg))]" />
    </div>
  )
}

/**
 * The headline sits on top of the same idea written as code.
 * Under the cursor's light the sentence turns into its TypeScript signature.
 * On touch screens the light sweeps across once on its own.
 */
function Headline() {
  const reduce = useReducedMotion()
  const box = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rRaw = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 260, damping: 30 })
  const sy = useSpring(my, { stiffness: 260, damping: 30 })
  const r = useSpring(rRaw, { stiffness: 200, damping: 26 })
  const vars = {
    '--mx': useMotionTemplate`${sx}px`,
    '--my': useMotionTemplate`${sy}px`,
    '--r': useMotionTemplate`${r}px`,
  } as Record<string, unknown>

  useEffect(() => {
    if (reduce) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (fine || !box.current) return
    const { width, height } = box.current.getBoundingClientRect()
    my.jump(height * 0.55)
    mx.jump(-60)
    const t = setTimeout(() => {
      rRaw.set(110)
      animate(mx, width + 60, { duration: 2.6, ease: 'easeInOut', onComplete: () => rRaw.set(0) })
    }, 2200)
    return () => clearTimeout(t)
  }, [reduce, mx, my, rRaw])

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const b = e.currentTarget.getBoundingClientRect()
    mx.set(e.clientX - b.left)
    my.set(e.clientY - b.top)
    rRaw.set(Math.min(170, b.width * 0.16))
  }

  const size = 'text-[clamp(2.75rem,11.6vw,8.75rem)]'
  return (
    <motion.div
      ref={box}
      onPointerMove={move}
      onPointerLeave={() => rRaw.set(0)}
      className={`relative ${size}`}
      style={vars as never}
    >
      <RevealText
        as="h1"
        when="load"
        delay={0.25}
        stagger={0.07}
        text={'Building ideas into\ndigital experiences.'}
        className="spot-base display leading-[0.95]"
      />
      {!reduce && (
        <div aria-hidden className="spot-code pointer-events-none absolute inset-0 select-none font-mono leading-[0.95]">
          {[
            <>
              <span className="text-ink">build</span>
              <span className="text-ash">(idea: </span>
              <span className="text-violet-text">Idea</span>
              <span className="text-ash">)</span>
            </>,
            <>
              <span className="text-ash">  : </span>
              <span className="text-lime-text">Experience</span>
              <span className="text-ash">;</span>
            </>,
          ].map((line, i) => (
            <div key={i} className="flex h-[1.03em] items-center">
              <span className="whitespace-pre text-[0.62em] tracking-tight">{line}</span>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', '-35%'])

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <AmbientLight />

      <div className="wrap relative flex flex-1 flex-col justify-center pt-28 pb-40 md:pb-48">
        <motion.p {...fadeUp(0.1)} className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.95rem] text-ash">
          <span className="inline-flex items-center gap-2 text-ink">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2.5 rounded-full bg-lime" />
            </span>
            {profile.availability}
          </span>
          <span>{profile.location}</span>
        </motion.p>

        <Headline />

        <motion.p {...fadeUp(1.0)} className="mt-8 max-w-[36rem] text-lg text-ash md:text-xl">
          I’m Yousuf, a CSE student passionate about software engineering, problem-solving, and building things that
          matter.
        </motion.p>

        <motion.div {...fadeUp(1.15)} className="mt-10 flex flex-wrap gap-3">
          <a
            href="#work"
            className="inline-flex h-12 items-center rounded-full bg-ink px-6 font-medium text-bg transition-transform duration-300 hover:-translate-y-0.5"
          >
            Explore my work
          </a>
          <a
            href="#contact"
            className="inline-flex h-12 items-center rounded-full border border-line px-6 font-medium text-ink transition-colors duration-300 hover:border-violet-text"
          >
            Let’s connect
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        {...fadeUp(1.5)}
        className="wrap absolute inset-x-0 bottom-8 z-10 flex items-center gap-3 text-sm text-ash hover:text-ink"
        aria-label="Scroll to About"
      >
        <span className="relative block h-10 w-px overflow-hidden bg-line">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-ink motion-reduce:hidden"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        Scroll
      </motion.a>

      <motion.div
        aria-hidden
        style={{ y: nameY }}
        className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-[38%] select-none text-center"
      >
        <motion.span
          initial={{ y: '40%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.1, ease }}
          className="display block whitespace-nowrap text-[16.2vw] leading-none text-name"
        >
          {profile.name}
        </motion.span>
      </motion.div>
    </section>
  )
}
