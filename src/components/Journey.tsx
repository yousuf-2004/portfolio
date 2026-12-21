import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { SectionHead } from './SectionHead'
import { journey } from '../data/journey'

export function Journey() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="journey" className="relative py-28 md:py-40">
      <div className="wrap">
        <SectionHead title="The path so far">
          <p>Twelve years with a community organization, and a degree in progress. Newest first.</p>
        </SectionHead>

        <ol ref={ref} className="relative ml-1 md:ml-[calc(33.333%-1px)]">
          <span aria-hidden className="absolute top-2 bottom-2 left-0 w-px bg-line" />
          <motion.span
            aria-hidden
            style={{ scaleY: line, originY: 0 }}
            className="absolute top-2 bottom-2 left-0 w-px bg-violet-text"
          />
          {journey.map((m) => (
            <motion.li
              key={m.title + m.when}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.7 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative pb-14 pl-8 last:pb-0 md:pl-12"
            >
              <span aria-hidden className="absolute top-2.5 -left-[4.5px] size-2.5 rounded-full border border-violet-text bg-bg" />
              <p className="text-sm text-violet-text md:absolute md:top-1.5 md:right-[calc(100%+3rem)] md:w-max md:text-right md:text-base">
                {m.when}
              </p>
              <h3 className="display mt-1 text-[clamp(1.75rem,3vw,2.5rem)] md:mt-0">{m.title}</h3>
              <p className="mt-1 text-ink">{m.place}</p>
              <p className="mt-2 max-w-[34rem] text-ash">{m.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
