import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { SectionHead } from './SectionHead'
import { skillGroups } from '../data/skills'

export function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-40">
      <div className="wrap">
        <SectionHead title="What I build with">
          <p>Each skill below links to the repository where I’ve used it. If there’s no code behind it, it isn’t listed.</p>
        </SectionHead>

        <div className="border-t border-line">
          {skillGroups.map((g) => (
            <motion.div
              key={g.category}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="grid border-b border-line md:grid-cols-12"
            >
              <h3 className="display pt-7 pb-3 text-2xl md:col-span-4 md:py-7 md:pr-6">{g.category}</h3>
              <ul className="md:col-span-8">
                {g.skills.map((s) => (
                  <li
                    key={s.name}
                    className="group relative grid grid-cols-1 gap-1 border-t border-line/60 py-4 first:border-t-0 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6 md:first:border-t-0"
                  >
                    <span
                      aria-hidden
                      className="absolute top-1/2 -left-4 h-0 w-[2px] -translate-y-1/2 bg-violet-text transition-[height] duration-300 group-hover:h-6"
                    />
                    <span className="text-lg text-ink">{s.name}</span>
                    <span className="flex flex-wrap gap-x-4 gap-y-1 text-[0.9rem] text-ash">
                      {s.seenIn.map((e) => (
                        <a
                          key={e.label}
                          href={e.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 underline-offset-4 transition-colors hover:text-ink hover:underline"
                        >
                          {e.label}
                          <ArrowUpRight size={13} aria-hidden className="opacity-60" />
                        </a>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
