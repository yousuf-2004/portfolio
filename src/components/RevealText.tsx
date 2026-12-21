import { motion } from 'motion/react'
import type { ElementType } from 'react'

/**
 * Splits text into words that rise out of a mask, one after another.
 * `when` = 'load' plays immediately (hero); 'view' plays once on scroll.
 * Screen readers get the plain sentence through aria-label.
 */
export function RevealText({
  text,
  as: Tag = 'span',
  className,
  delay = 0,
  stagger = 0.06,
  when = 'view',
}: {
  text: string
  as?: ElementType
  className?: string
  delay?: number
  stagger?: number
  when?: 'load' | 'view'
}) {
  const lines = text.split('\n')
  let i = 0
  const trigger =
    when === 'load'
      ? { initial: 'hidden', animate: 'shown' }
      : { initial: 'hidden', whileInView: 'shown', viewport: { once: true, amount: 0.6 } }

  return (
    <Tag className={className} aria-label={text.replace(/\n/g, ' ')}>
      <motion.span {...trigger} className="block" aria-hidden>
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line.split(' ').map((word, wi) => {
              const n = i++
              return (
                <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <motion.span
                    className="inline-block"
                    variants={{
                      hidden: { y: '105%' },
                      shown: { y: '0%', transition: { duration: 0.9, delay: delay + n * stagger, ease: [0.22, 1, 0.36, 1] } },
                    }}
                  >
                    {word}
                  </motion.span>
                  {wi < line.split(' ').length - 1 && '\u00a0'}
                </span>
              )
            })}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
