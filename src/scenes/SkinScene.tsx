import { motion, AnimatePresence } from 'motion/react'
import { useScene } from '../hooks/useScene'
import { SceneFrame } from './SceneFrame'

// A photo on its own is a guess. The pipeline turns it into class probabilities.
// The image is drawn in SVG (no real medical photo), and the output bars are an
// example of the shape of the result, not the project's measured accuracy.

const timing = {
  problem: [900, 1800, 2600],
  fix: [700, 1000, 1500, 1200, 2600],
}

const layers = [
  { x: 262, h: 150 },
  { x: 300, h: 120 },
  { x: 334, h: 92 },
  { x: 364, h: 66 },
]
const classes = [
  { name: 'Class A', w: 118 },
  { name: 'Class B', w: 44 },
  { name: 'Class C', w: 18 },
]

function captionFor(mode: 'problem' | 'fix', step: number) {
  if (mode === 'problem')
    return [
      'A photo of a skin patch.',
      'By eye, several conditions look alike.',
      'Without training, it’s a guess.',
    ][Math.max(step, 0)]
  return [
    'The same photo goes into the model.',
    'Resized and normalized so every image looks the same to the network.',
    'Convolutional layers (ResNet, EfficientNet) pick out texture and shape.',
    'Softmax turns the result into a probability for each class.',
    'A ranked answer instead of a guess. Example output shown.',
  ][Math.max(step, 0)]
}

export function SkinScene() {
  const s = useScene(timing)
  const { mode, step } = s
  const p = mode === 'problem'
  const small = !p && step >= 1

  return (
    <SceneFrame scene={s} label="AI Skin Analyzer: an image classification pipeline" caption={captionFor(mode, step)}>
      <svg viewBox="0 0 600 360" className="block h-auto w-full" role="img" aria-label={captionFor(mode, step)}>
        <defs>
          <radialGradient id="skin-a" cx="40%" cy="40%" r="70%">
            <stop offset="0%" stopColor="#d9a088" />
            <stop offset="100%" stopColor="#a8684f" />
          </radialGradient>
          <radialGradient id="skin-b" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7a3b33" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#7a3b33" stopOpacity="0" />
          </radialGradient>
          <pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M12 0H0V12" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="0.6" />
          </pattern>
        </defs>

        {/* the photo */}
        <motion.g
          initial={false}
          animate={{ x: small ? 10 : 60, y: small ? 80 : 90, scale: small ? 0.66 : 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <rect width={180} height={180} rx={14} fill="url(#skin-a)" />
          <circle cx={96} cy={88} r={46} fill="url(#skin-b)" />
          <circle cx={62} cy={126} r={20} fill="url(#skin-b)" opacity={0.7} />
          {small && <rect width={180} height={180} rx={14} fill="url(#grid)" />}
        </motion.g>
        <AnimatePresence>
          {small && (
            <motion.text key="dim" x={40} y={260} className="fill-ash font-mono text-[12px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              224 × 224, normalized
            </motion.text>
          )}
        </AnimatePresence>

        {/* problem: guesses */}
        <AnimatePresence>
          {p && step >= 1 && (
            <motion.g key="guess" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {['Class A?', 'Class B?', 'Class C?'].map((t, i) => (
                <motion.text
                  key={t}
                  x={300}
                  y={130 + i * 48}
                  className="fill-ash font-display text-[24px] font-bold"
                  animate={{ opacity: step >= 2 ? 0.45 : [0.3, 1, 0.3] }}
                  transition={{ duration: 1.2, repeat: step >= 2 ? 0 : Infinity, delay: i * 0.25 }}
                >
                  {t}
                </motion.text>
              ))}
            </motion.g>
          )}
          {p && step >= 2 && (
            <motion.text key="guessing" x={300} y={300} className="fill-bug font-display text-[22px] font-bold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              Just a guess.
            </motion.text>
          )}
        </AnimatePresence>

        {/* fix: layers */}
        {!p &&
          layers.map((l, i) => (
            <motion.rect
              key={i}
              x={l.x}
              y={180 - l.h / 2}
              width={22}
              height={l.h}
              rx={5}
              initial={false}
              animate={{ opacity: step >= 2 ? 1 : 0.18 }}
              transition={{ delay: step === 2 ? i * 0.22 : 0, duration: 0.4 }}
              className={step >= 2 ? 'fill-violet' : 'fill-line'}
            />
          ))}
        {!p && (
          <text x={262} y={276} className="fill-ash font-sans text-[12px]">
            CNN layers
          </text>
        )}

        {/* fix: probabilities */}
        {!p &&
          classes.map((c, i) => (
            <g key={c.name}>
              <text x={414} y={142 + i * 40} className="fill-ash font-sans text-[13px]">
                {c.name}
              </text>
              <rect x={414} y={150 + i * 40} width={150} height={8} rx={4} className="fill-line" />
              <motion.rect
                x={414}
                y={150 + i * 40}
                width={c.w}
                height={8}
                rx={4}
                style={{ originX: 0 }}
                initial={false}
                animate={{ scaleX: step >= 3 ? 1 : 0 }}
                transition={{ duration: 0.8, delay: step === 3 ? i * 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
                className={i === 0 ? 'fill-lime-text' : 'fill-ash'}
              />
            </g>
          ))}
        <AnimatePresence>
          {!p && step >= 4 && (
            <motion.text key="ranked" x={262} y={320} className="fill-lime-text font-display text-[22px] font-bold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              Ranked, not guessed.
            </motion.text>
          )}
        </AnimatePresence>
      </svg>
    </SceneFrame>
  )
}
