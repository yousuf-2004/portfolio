import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { RevealText } from './RevealText'

export function SectionHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
      <RevealText as="h2" text={title} className="display text-[clamp(2.5rem,6vw,5.25rem)] md:col-span-7" />
      {children && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-[34rem] text-ash md:col-span-5 md:pb-2"
        >
          {children}
        </motion.div>
      )}
    </div>
  )
}
