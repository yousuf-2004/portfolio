import { motion, AnimatePresence } from 'motion/react'
import { Lock } from 'lucide-react'
import { useScene } from '../hooks/useScene'
import { SceneFrame } from './SceneFrame'

// Two requests race for the last seat.
// Without the fix both read "1 seat left" and both book: 2 tickets, 1 seat.
// With SELECT … FOR UPDATE the second request waits, then sees 0 and is turned away.

const timing = {
  problem: [900, 1300, 1400, 2600],
  fix: [800, 1400, 1300, 1300, 2600],
}

const A = { x: 180, y: 92 }
const B = { x: 180, y: 268 }
const ROW = { x: 372, y: 120, w: 200, h: 120 }
const hitA = { x: ROW.x, y: 165 }
const hitB = { x: ROW.x, y: 195 }
const lerp = (p: { x: number; y: number }, q: { x: number; y: number }, t: number) => ({
  x: p.x + (q.x - p.x) * t,
  y: p.y + (q.y - p.y) * t,
})
const gateB = lerp(B, hitB, 0.62)

const ease = [0.22, 1, 0.36, 1] as const

function captionFor(mode: 'problem' | 'fix', step: number) {
  if (mode === 'problem') {
    return [
      'One seat left. Two people press Book at the same moment.',
      'Both requests read the row and see 1 seat left.',
      'Both pass the check and both write a booking.',
      'Two tickets sold for one seat. The data no longer matches reality.',
    ][Math.max(step, 0)]
  }
  return [
    'Same race, now inside a transaction with SELECT … FOR UPDATE.',
    'Request A locks the row. Request B has to wait.',
    'A books the seat and commits. The lock is released.',
    'B reads the row again and sees 0 seats left.',
    'One seat, one ticket. B gets “Insufficient available seats”.',
  ][Math.max(step, 0)]
}

export function EventHiveScene() {
  const s = useScene(timing)
  const { mode, step } = s
  const p = mode === 'problem'

  // Where each request's packet sits for the current step.
  const aAt = step >= 1 ? hitA : A
  const bAt = p ? (step >= 1 ? hitB : B) : step >= 3 ? hitB : step >= 1 ? gateB : B
  const seats = p ? (step >= 2 ? 0 : 1) : step >= 2 ? 0 : 1
  const tickets = p ? (step >= 2 ? 2 : 0) : step >= 2 ? 1 : 0
  const locked = !p && step >= 1 && step < 3
  const bad = p && step >= 3
  const good = !p && step >= 4

  const pill = (y: number, name: string, state: 'idle' | 'ok' | 'bad' | 'wait' | 'no') => (
    <g>
      <rect
        x={24}
        y={y - 24}
        width={156}
        height={48}
        rx={24}
        className={`transition-[stroke] duration-500 ${
          state === 'ok' ? 'stroke-lime-text' : state === 'bad' || state === 'no' ? 'stroke-bug' : state === 'wait' ? 'stroke-violet' : 'stroke-line'
        } fill-bg`}
        strokeWidth={1.5}
      />
      <text x={46} y={y + 6} className="fill-ink font-sans text-[15px] font-medium">
        {name}
      </text>
      <text
        x={162}
        y={y + 5}
        textAnchor="end"
        className={`font-sans text-[12px] ${state === 'ok' ? 'fill-lime-text' : state === 'wait' ? 'fill-violet-text' : 'fill-bug'}`}
      >
        {state === 'ok' ? 'booked' : state === 'bad' ? 'booked' : state === 'wait' ? 'waiting' : state === 'no' ? 'rejected' : ''}
      </text>
    </g>
  )

  const aState = p ? (step >= 2 ? 'bad' : 'idle') : step >= 2 ? 'ok' : 'idle'
  const bState = p ? (step >= 2 ? 'bad' : 'idle') : step >= 3 ? 'no' : step >= 1 ? 'wait' : 'idle'

  return (
    <SceneFrame scene={s} label="EventHive: two requests race for the last seat" caption={captionFor(mode, step)}>
      <svg viewBox="0 0 600 360" className="block h-auto w-full" role="img" aria-label={captionFor(mode, step)}>
        {/* wires */}
        <line x1={A.x} y1={A.y} x2={hitA.x} y2={hitA.y} className="stroke-line" strokeWidth={1.5} strokeDasharray="4 6" />
        <line x1={B.x} y1={B.y} x2={hitB.x} y2={hitB.y} className="stroke-line" strokeWidth={1.5} strokeDasharray="4 6" />

        {pill(A.y, 'Request A', aState)}
        {pill(B.y, 'Request B', bState)}

        {/* packets */}
        {step >= 0 && (
          <>
            <motion.circle
              r={7}
              className="fill-violet"
              initial={false}
              animate={{ cx: aAt.x, cy: aAt.y }}
              transition={{ duration: 0.9, ease }}
            />
            <motion.circle
              r={7}
              className={bState === 'no' ? 'fill-bug' : 'fill-violet'}
              initial={false}
              animate={{ cx: bAt.x, cy: bAt.y, opacity: bState === 'wait' ? [1, 0.35, 1] : 1 }}
              transition={{
                cx: { duration: 0.9, ease },
                cy: { duration: 0.9, ease },
                opacity: bState === 'wait' ? { duration: 1.1, repeat: Infinity } : { duration: 0.2 },
              }}
            />
          </>
        )}

        {/* the event row */}
        <rect
          x={ROW.x}
          y={ROW.y}
          width={ROW.w}
          height={ROW.h}
          rx={14}
          className={`fill-bg transition-[stroke] duration-500 ${locked ? 'stroke-violet' : bad ? 'stroke-bug' : good ? 'stroke-lime-text' : 'stroke-line'}`}
          strokeWidth={locked ? 2.5 : 1.5}
        />
        <text x={ROW.x + 18} y={ROW.y + 30} className="fill-ash font-mono text-[12px]">
          events, id 7
        </text>
        <text x={ROW.x + 18} y={ROW.y + 64} className="fill-ash font-sans text-[13px]">
          seats left
        </text>
        <text x={ROW.x + ROW.w - 18} y={ROW.y + 66} textAnchor="end" className="fill-ink font-display text-[28px] font-bold">
          {seats}
        </text>
        <text x={ROW.x + 18} y={ROW.y + 98} className="fill-ash font-sans text-[13px]">
          tickets sold
        </text>
        <text
          x={ROW.x + ROW.w - 18}
          y={ROW.y + 100}
          textAnchor="end"
          className={`font-display text-[28px] font-bold ${bad ? 'fill-bug' : good ? 'fill-lime-text' : 'fill-ink'}`}
        >
          {tickets}
        </text>

        <AnimatePresence>
          {locked && (
            <motion.g
              key="lock"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
            >
              <rect x={ROW.x + ROW.w - 92} y={ROW.y - 16} width={92} height={30} rx={15} className="fill-violet" />
              <Lock x={ROW.x + ROW.w - 82} y={ROW.y - 9} width={16} height={16} color="#fff" aria-hidden />
              <text x={ROW.x + ROW.w - 60} y={ROW.y + 4} className="fill-white font-sans text-[12px] font-medium">
                locked
              </text>
            </motion.g>
          )}
        </AnimatePresence>

        {/* the read labels in the problem run */}
        <AnimatePresence>
          {p && step === 1 && (
            <motion.g key="reads" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <text x={276} y={112} textAnchor="middle" className="fill-ash font-sans text-[13px]">
                sees 1 left
              </text>
              <text x={276} y={262} textAnchor="middle" className="fill-ash font-sans text-[13px]">
                sees 1 left
              </text>
            </motion.g>
          )}
          {!p && step >= 3 && (
            <motion.text
              key="sees0"
              x={276}
              y={262}
              textAnchor="middle"
              className="fill-ash font-sans text-[13px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              sees 0 left
            </motion.text>
          )}
        </AnimatePresence>

        {/* verdict */}
        <AnimatePresence>
          {(bad || good) && (
            <motion.text
              key={mode}
              x={ROW.x + ROW.w / 2}
              y={ROW.y + ROW.h + 44}
              textAnchor="middle"
              className={`font-display text-[22px] font-bold ${bad ? 'fill-bug' : 'fill-lime-text'}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {bad ? 'Sold twice.' : 'Sold once.'}
            </motion.text>
          )}
        </AnimatePresence>
      </svg>
    </SceneFrame>
  )
}
