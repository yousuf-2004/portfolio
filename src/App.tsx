import { MotionConfig } from 'motion/react'
import { SmoothScroll } from './components/SmoothScroll'
import { Cursor } from './components/Cursor'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Work } from './components/Work'
import { Journey } from './components/Journey'
import { OffKeyboard } from './components/OffKeyboard'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <Cursor />
      <a
        href="#about"
        className="fixed top-3 left-3 z-[80] -translate-y-20 rounded-full bg-ink px-4 py-2 text-bg focus:translate-y-0"
      >
        Skip to content
      </a>
      <Nav />
      <main className="grain">
        <Hero />
        <About />
        <Skills />
        <Work />
        <Journey />
        <OffKeyboard />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
