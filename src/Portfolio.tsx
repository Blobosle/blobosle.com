import { useState } from 'react'
import { preload } from 'react-dom'
import About from './components/About'
import Contact from './components/Contact'
import CursorTrail from './components/CursorTrail'
import FlowerBanner from './components/FlowerBanner'
import LetterCollision from './components/LetterCollision'
import Navbar from './components/Navbar'
import Work from './components/Work'
import { previewSrcSet, projectImages } from './components/projects/catalog'

export default function Portfolio() {
  const [hideCursorTrail, setHideCursorTrail] = useState(false)

  for (const image of projectImages) {
    preload(image, {
      as: 'image',
      imageSrcSet: previewSrcSet(image),
      fetchPriority: 'low',
      media: '(any-hover: hover)',
    })
  }

  return (
    <>
      <title>Benjamin Lobos Lertpunyaroj</title>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-100 bg-black motion-safe:animate-uncover motion-reduce:hidden" />
      <CursorTrail size={32} ease={0.05} hidden={hideCursorTrail} />
      <Navbar />
      <main>
        <LetterCollision />
        <FlowerBanner />
        <About />
        <Work setDisableCursorTrail={setHideCursorTrail} />
      </main>
      <Contact />
    </>
  )
}
