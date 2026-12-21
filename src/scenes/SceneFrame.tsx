import type { ReactNode, PointerEvent } from 'react'
import { RotateCcw } from 'lucide-react'
import type { Mode, useScene } from '../hooks/useScene'

type Scene = ReturnType<typeof useScene>

/** Panel around a problem → fix scene: mode switch, replay, live caption, hover light. */
export function SceneFrame({
  scene,
  label,
  caption,
  children,
}: {
  scene: Scene
  label: string
  caption: string
  children: ReactNode
}) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--px', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--py', `${e.clientY - r.top}px`)
  }
  const tab = (m: Mode, text: string) => (
    <button
      type="button"
      onClick={() => scene.show(m)}
      aria-pressed={scene.mode === m}
      className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
        scene.mode === m
          ? m === 'fix'
            ? 'bg-lime text-black'
            : 'bg-bug text-bg'
          : 'text-ash hover:text-ink'
      }`}
    >
      {text}
    </button>
  )

  return (
    <figure
      ref={scene.ref}
      onPointerMove={move}
      className="group relative overflow-hidden rounded-[1.25rem] border border-line bg-raised/50 transition-colors duration-500 hover:border-violet/60"
      aria-label={label}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--px, 50%) var(--py, 50%), color-mix(in srgb, var(--violet) 16%, transparent), transparent 70%)',
        }}
      />
      <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
        <div className="flex gap-1 rounded-full border border-line p-1" role="group" aria-label="Choose what to watch">
          {tab('problem', 'Without the fix')}
          {tab('fix', 'With the fix')}
        </div>
        <button
          type="button"
          onClick={() => scene.show('problem', true)}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-ash transition-colors hover:text-ink"
        >
          <RotateCcw size={15} aria-hidden /> Replay both
        </button>
      </div>
      <div className="relative">{children}</div>
      <figcaption
        aria-live="polite"
        className={`relative min-h-[3.5rem] border-t border-line px-5 py-4 text-[0.95rem] ${
          scene.done ? (scene.mode === 'fix' ? 'text-lime-text' : 'text-bug') : 'text-ash'
        }`}
      >
        {caption}
      </figcaption>
    </figure>
  )
}
