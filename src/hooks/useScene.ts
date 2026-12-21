import { useCallback, useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

export type Mode = 'problem' | 'fix'

/**
 * Drives a problem → fix scene as a list of timed steps.
 * Starts when the scene scrolls into view, pauses when it leaves.
 * With reduced motion it jumps straight to the last step of a mode.
 */
export function useScene(timing: Record<Mode, number[]>) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.45 })
  const reduce = useReducedMotion()
  const last = (m: Mode) => timing[m].length - 1

  const [mode, setMode] = useState<Mode>(reduce ? 'fix' : 'problem')
  const [step, setStep] = useState(reduce ? last('fix') : -1)
  const [chain, setChain] = useState(true) // play the fix after the problem
  const started = useRef(false)

  useEffect(() => {
    if (inView && !started.current && !reduce) {
      started.current = true
      setStep(0)
    }
  }, [inView, reduce])

  useEffect(() => {
    if (!inView || reduce || step < 0) return
    const durations = timing[mode]
    if (step >= durations.length - 1) {
      if (mode === 'problem' && chain) {
        const t = setTimeout(() => {
          setMode('fix')
          setStep(0)
        }, durations[step])
        return () => clearTimeout(t)
      }
      return
    }
    const t = setTimeout(() => setStep((s) => s + 1), durations[step])
    return () => clearTimeout(t)
  }, [inView, reduce, step, mode, chain, timing])

  const show = useCallback(
    (m: Mode, thenFix = false) => {
      started.current = true
      setChain(thenFix)
      setMode(m)
      setStep(reduce ? timing[m].length - 1 : 0)
    },
    [reduce, timing],
  )

  const done = step >= last(mode)
  return { ref, mode, step, done, show, reduce: !!reduce }
}
