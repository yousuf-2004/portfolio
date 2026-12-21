import { useEffect, useState } from 'react'

// Live chess ratings, carried over from the previous version of the site.
// Data comes from the public Chess.com and Lichess APIs at page load.

type Rating = { label: string; rating: number }
type Board = { site: string; href: string; handle: string; ratings: Rating[]; error?: boolean }

const CHESSCOM_MODES: [string, string][] = [
  ['chess_rapid', 'Rapid'],
  ['chess_blitz', 'Blitz'],
  ['chess_bullet', 'Bullet'],
  ['chess_daily', 'Daily'],
  ['tactics', 'Puzzles'],
]
const LICHESS_PERFS: [string, string][] = [
  ['bullet', 'Bullet'],
  ['blitz', 'Blitz'],
  ['rapid', 'Rapid'],
  ['classical', 'Classical'],
  ['puzzle', 'Puzzles'],
]

const getJSON = (url: string, signal: AbortSignal) =>
  fetch(url, { headers: { Accept: 'application/json' }, signal }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)))

export function OffKeyboard() {
  const [boards, setBoards] = useState<Board[]>([
    { site: 'Chess.com', href: 'https://www.chess.com/member/yousuf_ibrahim', handle: 'yousuf_ibrahim', ratings: [] },
    { site: 'Lichess', href: 'https://lichess.org/@/yousuf_ibrahim', handle: 'yousuf_ibrahim', ratings: [] },
  ])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const ctrl = new AbortController()
    const set = (i: number, patch: Partial<Board>) => setBoards((b) => b.map((x, j) => (j === i ? { ...x, ...patch } : x)))

    const a = getJSON('https://api.chess.com/pub/player/yousuf_ibrahim/stats', ctrl.signal)
      .then((d) => {
        const ratings = CHESSCOM_MODES.flatMap(([k, label]) => {
          const m = d[k]
          const r = m?.last?.rating ?? m?.highest?.rating
          return r ? [{ label, rating: r }] : []
        })
        set(0, { ratings })
      })
      .catch(() => !ctrl.signal.aborted && set(0, { error: true }))

    const b = getJSON('https://lichess.org/api/user/yousuf_ibrahim', ctrl.signal)
      .then((d) => {
        const perfs = d.perfs ?? {}
        const ratings = LICHESS_PERFS.flatMap(([k, label]) => {
          const p = perfs[k]
          const games = p?.games ?? p?.nb
          return p && games ? [{ label, rating: p.rating }] : []
        })
        set(1, { ratings })
      })
      .catch(() => !ctrl.signal.aborted && set(1, { error: true }))

    Promise.allSettled([a, b]).then(() => !ctrl.signal.aborted && setLoaded(true))
    return () => ctrl.abort()
  }, [])

  return (
    <section aria-labelledby="chess-title" className="relative border-y border-line py-16">
      <div className="wrap grid gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 id="chess-title" className="display text-3xl">
            Off the keyboard
          </h2>
          <p className="mt-2 text-ash">Chess, the same habit on a different board. Ratings load live.</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 md:col-span-8">
          {boards.map((b) => (
            <div key={b.site}>
              <a
                href={b.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline-offset-4 hover:underline"
              >
                {b.site} <span className="text-ash">{b.handle}</span>
              </a>
              {b.error ? (
                <p className="mt-3 text-sm text-ash">Couldn’t reach {b.site} right now. Open the profile for current ratings.</p>
              ) : b.ratings.length ? (
                <dl className="mt-3 grid grid-cols-3 gap-x-4 gap-y-3">
                  {b.ratings.map((r) => (
                    <div key={r.label}>
                      <dt className="text-sm text-ash">{r.label}</dt>
                      <dd className="display text-2xl">{r.rating}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-3 text-sm text-ash">{loaded ? 'No rated games yet.' : 'Loading ratings…'}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
