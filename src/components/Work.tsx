import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { SectionHead } from './SectionHead'
import { CodeBlock } from './CodeBlock'
import { moreWork, projects, type Project, type SceneId } from '../data/projects'
import { links } from '../data/profile'
import { EventHiveScene } from '../scenes/EventHiveScene'
import { BookHiveScene } from '../scenes/BookHiveScene'
import { SkinScene } from '../scenes/SkinScene'

const scenes: Record<SceneId, () => React.JSX.Element> = {
  eventhive: EventHiveScene,
  bookhive: BookHiveScene,
  skin: SkinScene,
}

function ProjectShowcase({ p }: { p: Project }) {
  const Scene = scenes[p.scene]
  return (
    <article id={p.id} className="grid gap-10 border-t border-line pt-12 md:pt-16 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <p className="text-ash">{p.kind}</p>
          <h3 className="display mt-2 text-[clamp(2.75rem,5.5vw,4.75rem)]">{p.name}</h3>

          <h4 className="mt-8 text-sm text-bug">The problem</h4>
          <p className="mt-2 max-w-[34rem] text-lg text-ink">{p.problem}</p>

          <h4 className="mt-8 text-sm text-lime-text">The fix</h4>
          <ul className="mt-3 max-w-[34rem] space-y-3 text-ash">
            {p.fix.map((f) => (
              <li key={f} className="relative pl-5">
                <span aria-hidden className="absolute top-[0.7em] left-0 size-1.5 rounded-full bg-ash/60" />
                {f}
              </li>
            ))}
          </ul>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Built with">
            {p.stack.map((s) => (
              <li key={s} className="rounded-full border border-line px-3 py-1 text-sm text-ash">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {p.source && (
              <a
                href={p.source}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-medium transition-colors hover:border-violet-text"
              >
                <GithubIcon size={16} /> Source code
              </a>
            )}
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
              >
                Live demo <ArrowUpRight size={16} aria-hidden />
              </a>
            )}
            {p.note && <span className="text-sm text-ash">{p.note}</span>}
          </div>
        </div>
      </div>

      <div className="min-w-0 space-y-6 lg:col-span-7">
        <Scene />
        {p.code && <CodeBlock file={p.code.file} lines={p.code.lines} />}
        {p.steps && (
          <ol className="grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:grid-cols-2">
            {p.steps.map((s, i) => (
              <li key={s} className="flex gap-4 bg-bg p-5">
                <span className="display text-2xl text-violet-text">{i + 1}</span>
                <span className="pt-1 text-ash">{s}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </article>
  )
}

/** Live Codeforces rating, same public API the GitHub profile badge uses. Hidden if it can't load. */
function useCodeforces() {
  const [r, setR] = useState<{ rating: number; max: number } | null>(null)
  useEffect(() => {
    const ctrl = new AbortController()
    fetch('https://codeforces.com/api/user.info?handles=yousuf_25', { signal: ctrl.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((d) => {
        const u = d?.result?.[0]
        if (u?.rating) setR({ rating: u.rating, max: u.maxRating })
      })
      .catch(() => {})
    return () => ctrl.abort()
  }, [])
  return r
}

export function Work() {
  const cf = useCodeforces()
  return (
    <section id="work" className="relative py-28 md:py-40">
      <div className="wrap">
        <SectionHead title="Selected work">
          <p>
            Every project started with a problem worth fixing. Each one plays twice: first without the fix, then with it. Use the
            switch to compare.
          </p>
        </SectionHead>

        <div className="space-y-24 md:space-y-32">
          {projects.map((p) => (
            <ProjectShowcase key={p.id} p={p} />
          ))}
        </div>

        <div className="mt-28 md:mt-36">
          <h3 className="display mb-8 text-3xl md:text-4xl">More work</h3>
          <ul className="border-t border-line">
            {moreWork.map((w, i) => (
              <motion.li
                key={w.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className="border-b border-line"
              >
                <a
                  href={w.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-2 py-6 transition-colors md:grid-cols-12 md:items-baseline md:gap-6"
                >
                  <span className="display text-2xl transition-transform duration-300 group-hover:translate-x-2 md:col-span-4">
                    {w.name}
                  </span>
                  <span className="text-ash md:col-span-6">
                    {w.body}
                    {w.live === 'codeforces' && cf && (
                      <span className="mt-1 block text-ink">
                        Codeforces rating {cf.rating}, best {cf.max}{' '}
                        <span className="text-ash">(live from codeforces.com)</span>
                      </span>
                    )}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm text-ash group-hover:text-ink md:col-span-2 md:justify-end">
                    {w.linkLabel} <ArrowUpRight size={15} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </motion.li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ash">
            Codeforces handle{' '}
            <a className="text-ink underline-offset-4 hover:underline" href={links.codeforces} target="_blank" rel="noopener noreferrer">
              yousuf_25
            </a>
            , LeetCode{' '}
            <a className="text-ink underline-offset-4 hover:underline" href={links.leetcode} target="_blank" rel="noopener noreferrer">
              yousuf-2004
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
