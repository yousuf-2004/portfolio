import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Copy, Download, Mail, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { RevealText } from './RevealText'
import { links, profile } from '../data/profile'

/** Shows the résumé button only when the PDF is actually deployed next to the page. */
function useResume() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    fetch(profile.resume, { method: 'HEAD' })
      .then((r) => setOk(r.ok && (r.headers.get('content-type') ?? '').includes('pdf')))
      .catch(() => setOk(false))
  }, [])
  return ok
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const resume = useResume()

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const linkCls =
    'inline-flex h-12 items-center gap-2 rounded-full border border-line px-5 font-medium transition-colors hover:border-violet-text'

  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-44">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-1/2 left-1/2 size-[80vmax] -translate-x-1/2 rounded-full opacity-50"
        style={{ background: 'radial-gradient(closest-side, color-mix(in srgb, var(--violet) 30%, transparent), transparent)' }}
      />
      <div className="wrap relative">
        <RevealText
          as="h2"
          text={'Have an idea?\nLet’s build something.'}
          className="display text-[clamp(3rem,9vw,8.5rem)]"
          stagger={0.07}
        />
        <p className="mt-8 max-w-[34rem] text-lg text-ash">
          Open to internships, backend collaborations, and conversations about algorithms or system design.
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-14 items-center gap-3 rounded-full bg-ink px-6 text-lg font-medium text-bg transition-transform hover:-translate-y-0.5"
          >
            <Mail size={19} aria-hidden /> {profile.email}
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex h-14 items-center gap-2 rounded-full border border-line px-5 font-medium transition-colors hover:border-violet-text"
            aria-label={copied ? 'Email address copied' : 'Copy email address'}
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span key="ok" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-flex items-center gap-2 text-lime-text">
                  <Check size={18} aria-hidden /> Copied
                </motion.span>
              ) : (
                <motion.span key="copy" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-flex items-center gap-2">
                  <Copy size={18} aria-hidden /> Copy email
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={links.github} target="_blank" rel="noopener noreferrer" className={linkCls}>
            <GithubIcon size={18} /> GitHub
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={linkCls}>
            <LinkedinIcon size={17} /> LinkedIn
          </a>
          <a href={profile.phone.href} className={linkCls}>
            <Phone size={17} aria-hidden /> {profile.phone.label}
          </a>
          {resume && (
            <a href={profile.resume} download className={linkCls}>
              <Download size={17} aria-hidden /> Résumé
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
