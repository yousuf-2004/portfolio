import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { RevealText } from './RevealText'
import { learning, principles, profile } from '../data/profile'

export function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section id="about" className="relative py-28 md:py-40">
      <div className="wrap grid gap-14 md:grid-cols-12 md:gap-10">
        <div ref={ref} className="md:col-span-5 lg:col-span-4">
          <div className="relative aspect-[4/5] w-full max-w-[22rem] overflow-hidden rounded-[1.25rem] bg-raised">
            <motion.img
              src={profile.headshot}
              alt="Portrait of Yousuf Ibrahim"
              width={800}
              height={1000}
              loading="lazy"
              decoding="async"
              style={{ y: imgY, scale: 1.14 }}
              className="absolute inset-0 size-full object-cover grayscale contrast-[1.08]"
            />
            {/* violet duotone: tint the shadows, keep the highlights */}
            <div aria-hidden className="absolute inset-0 bg-violet mix-blend-screen opacity-35 light:opacity-20" />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,var(--bg),transparent_45%)] opacity-70" />
          </div>
        </div>

        <div className="md:col-span-7 lg:col-span-7 lg:col-start-6">
          <RevealText as="h2" text={'Fundamentals first,\nthen tools.'} className="display text-[clamp(2.5rem,6vw,5.25rem)]" />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="mt-10 max-w-[38rem] space-y-5 text-lg text-ash"
          >
            <p>
              <span className="text-ink">I’m a Computer Science and Engineering student at International Islamic University Chittagong</span>, in{' '}
              {profile.location}.
            </p>
            <p>
              Most of my time goes into two things: solving algorithmic problems in C++, and building backends. That means REST
              APIs with TypeScript, Express and PostgreSQL, with attention to auth, data integrity and clean module boundaries.
            </p>
            <p>
              I’d rather understand why a solution works than collect frameworks. Right now I’m learning{' '}
              {learning.map((l, i) => (
                <span key={l}>
                  <span className="text-ink">{l}</span>
                  {i < learning.length - 2 ? ', ' : i === learning.length - 2 ? ' and ' : '.'}
                </span>
              ))}
            </p>
          </motion.div>

          <h3 className="mt-16 mb-6 text-sm text-ash">How I work</h3>
          <dl className="grid border-t border-line sm:grid-cols-2">
            {principles.map((pr, i) => (
              <motion.div
                key={pr.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className={`border-b border-line py-6 sm:pr-8 ${i % 2 === 1 ? 'sm:border-l sm:pl-8' : ''}`}
              >
                <dt className="display text-2xl">{pr.title}</dt>
                <dd className="mt-2 text-ash">{pr.body}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
