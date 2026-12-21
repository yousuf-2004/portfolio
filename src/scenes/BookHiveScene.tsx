import { motion, AnimatePresence } from 'motion/react'
import { useScene } from '../hooks/useScene'
import { SceneFrame } from './SceneFrame'

// Without BookHive: books in one pile, nobody knows what was read or lent.
// With BookHive: each book goes through the Go API onto Read, Wishlist or Borrowed.
// Titles come from BookHive's own seed data (public/booksData.json).

const timing = {
  problem: [1000, 1700, 2600],
  fix: [900, 1000, 1000, 1000, 1100, 2600],
}

type Pos = { x: number; y: number; r: number }
const W = 150
const H = 28
const API = { x: 300 - W / 2, y: 180 - H / 2 }

const books = [
  { title: 'The Hobbit', tone: 'fill-violet', shelf: 'read' },
  { title: '1984', tone: 'fill-[#5b2bb0]', shelf: 'wishlist' },
  { title: 'The Alchemist', tone: 'fill-[#3d1f78]', shelf: 'borrowed' },
  { title: 'Pride and Prejudice', tone: 'fill-[#9a6cf0]', shelf: 'read' },
] as const

const catalogue: Pos[] = books.map((_, i) => ({ x: 34, y: 92 + i * 44, r: 0 }))
const pile: Pos[] = [
  { x: 214, y: 196, r: -9 },
  { x: 236, y: 170, r: 6 },
  { x: 206, y: 222, r: 3 },
  { x: 244, y: 146, r: -4 },
]
const shelfPos: Pos[] = [
  { x: 420, y: 70, r: 0 },
  { x: 420, y: 178, r: 0 },
  { x: 420, y: 274, r: 0 },
  { x: 420, y: 104, r: 0 },
]
const shelves = [
  { label: 'Read', y: 40, h: 104, count: (n: number) => (n >= 4 ? 2 : n >= 1 ? 1 : 0) },
  { label: 'Wishlist', y: 150, h: 70, count: (n: number) => (n >= 2 ? 1 : 0) },
  { label: 'Borrowed', y: 246, h: 70, count: (n: number) => (n >= 3 ? 1 : 0) },
]

function captionFor(mode: 'problem' | 'fix', step: number) {
  if (mode === 'problem')
    return [
      'Every book ends up in the same pile.',
      'Did I finish this one? Who has my copy?',
      'A lent book goes missing and nobody noticed.',
    ][Math.max(step, 0)]
  return [
    'BookHive keeps one catalogue for every reader.',
    'Mark as Read: the Go API saves it to your account.',
    'Add to Wishlist for later.',
    'Borrowed books get their own list, so they come back.',
    'Reading a book also removes it from the wishlist.',
    'Every list synced to your account.',
  ][Math.max(step, 0)]
}

export function BookHiveScene() {
  const s = useScene(timing)
  const { mode, step } = s
  const p = mode === 'problem'
  const placed = p ? 0 : Math.max(step, 0) // books 0..placed-1 are on shelves

  return (
    <SceneFrame scene={s} label="BookHive: books sorted onto Read, Wishlist and Borrowed lists" caption={captionFor(mode, step)}>
      <svg viewBox="0 0 600 360" className="block h-auto w-full" role="img" aria-label={captionFor(mode, step)}>
        {/* shelves */}
        {shelves.map((sh) => (
          <g key={sh.label} className={`transition-opacity duration-500 ${p ? 'opacity-30' : 'opacity-100'}`}>
            <rect x={410} y={sh.y} width={170} height={sh.h} rx={12} className="fill-none stroke-line" strokeWidth={1.5} />
            <text x={420} y={sh.y + 20} className="fill-ash font-sans text-[13px]">
              {sh.label}
            </text>
            <text x={568} y={sh.y + 20} textAnchor="end" className="fill-ink font-sans text-[13px] font-semibold">
              {p ? '' : sh.count(placed)}
            </text>
          </g>
        ))}

        {/* API node */}
        <g className={`transition-opacity duration-500 ${p ? 'opacity-0' : 'opacity-100'}`}>
          <rect x={API.x - 6} y={API.y - 30} width={W + 12} height={H + 44} rx={14} className="fill-none stroke-violet" strokeDasharray="3 5" strokeWidth={1.5} />
          <text x={300} y={API.y - 12} textAnchor="middle" className="fill-violet-text font-mono text-[12px]">
            POST /watchlist
          </text>
        </g>

        {!p && (
          <text x={34} y={70} className="fill-ash font-sans text-[13px]">
            Catalogue
          </text>
        )}

        {books.map((b, i) => {
          let to: Pos
          let via = false
          if (p) to = step < 0 ? catalogue[i] : pile[i]
          else if (i < placed) {
            to = shelfPos[i]
            via = i === placed - 1
          } else to = catalogue[i]
          const lost = p && step >= 2 && i === 2
          return (
            <motion.g
              key={b.title}
              initial={false}
              animate={{
                x: via ? [null, API.x, to.x] : to.x,
                y: via ? [null, API.y, to.y] : to.y,
                rotate: to.r,
                opacity: lost ? 0.15 : 1,
              }}
              transition={{ duration: via ? 0.95 : 0.8, ease: [0.22, 1, 0.36, 1], times: via ? [0, 0.45, 1] : undefined }}
            >
              <rect width={W} height={H} rx={6} className={b.tone} />
              <rect x={10} y={7} width={3} height={14} rx={1.5} className="fill-white/70" />
              <text x={22} y={19} className="fill-white font-sans text-[12.5px] font-medium">
                {b.title}
              </text>
            </motion.g>
          )
        })}

        <AnimatePresence>
          {p && step >= 1 && (
            <motion.g key="q" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <text x={150} y={128} className="fill-ash font-sans text-[14px]">
                Did I finish this?
              </text>
              <text x={250} y={300} className="fill-ash font-sans text-[14px]">
                Who has my copy?
              </text>
            </motion.g>
          )}
          {p && step >= 2 && (
            <motion.text key="lost" x={60} y={330} className="fill-bug font-display text-[20px] font-bold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              One book, gone.
            </motion.text>
          )}
          {!p && step >= 5 && (
            <motion.text key="ok" x={34} y={330} className="fill-lime-text font-display text-[20px] font-bold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              Every book accounted for.
            </motion.text>
          )}
        </AnimatePresence>
      </svg>
    </SceneFrame>
  )
}
