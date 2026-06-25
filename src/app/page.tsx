'use client'

import { useState, useCallback, useMemo, useEffect, useRef } from 'react'
import GalleryWall from '@/components/GalleryWall'
import ArtPiece from '@/components/ArtPiece'
import GalleryCat from '@/components/GalleryCat'
import SoundToggle from '@/components/SoundToggle'
import { getArtPieces } from '@/lib/art-generators'
import { useSound } from '@/components/SoundProvider'

export default function Home() {
  const [hoveredArtIndex, setHoveredArtIndex] = useState<number | null>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showIntro, setShowIntro] = useState(true)
  const [introOpacity, setIntroOpacity] = useState(1)
  const [contentVisible, setContentVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const mouseRef = useRef<HTMLDivElement>(null)
  const { play } = useSound()

  const artPieces = useMemo(() => getArtPieces(), [])
  const artTitles = useMemo(() => artPieces.map(p => p.title), [artPieces])
  const artCommentaries = useMemo(() => artPieces.map(p => p.catCommentary), [artPieces])

  const handleScrollProgress = useCallback((progress: number) => {
    setScrollProgress(progress)
  }, [])

  // Intro animation
  useEffect(() => {
    const fadeTimer = setTimeout(() => setIntroOpacity(0), 2000)
    const hideTimer = setTimeout(() => setShowIntro(false), 2800)
    const contentTimer = setTimeout(() => setContentVisible(true), 2500)
    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(hideTimer)
      clearTimeout(contentTimer)
    }
  }, [])

  // Mouse follower — uses ref transform (no re-renders)
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (mouseRef.current) {
        mouseRef.current.style.transform = `translate(${e.clientX - 8}px, ${e.clientY - 8}px)`
      }
    }
    window.addEventListener('mousemove', handleMouse, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  const sparklePositions = useRef(
    Array.from({ length: 12 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 4,
      size: 6 + Math.random() * 10,
    }))
  )

  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; color: string }>>([])

  const handleArtHover = useCallback((index: number) => {
    setHoveredArtIndex(index)
    play('click-soft', 0.15)
    
    // Create particles on hover
    const newParticles = Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      x: 150 + Math.cos(index * Math.PI / 4 + i * 0.8) * 120,
      y: 150 + Math.sin(index * Math.PI / 4 + i * 0.8) * 120,
      size: 2 + Math.random() * 4,
      color: ['#FF9F43', '#FFB7C5', '#C7CEEA', '#A8E6CF'][Math.floor(Math.random() * 4)],
    }))
    setParticles(prev => [...prev, ...newParticles])
    
    setTimeout(() => {
      setParticles(prev => prev.filter(p => p.id < Date.now() - 1000))
    }, 1000)
  }, [play])

  const handleArtLeave = useCallback(() => {
    setHoveredArtIndex(null)
  }, [])

  // Mouse follower with particle trail
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <main className="relative min-h-screen museum-wall" style={{ overflow: 'visible' }}>
      {showIntro && (
        <div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center transition-opacity duration-700"
          style={{
            opacity: introOpacity,
            background: 'linear-gradient(135deg, #F5DEB3 0%, #F0C89B 40%, #E8D5B7 70%, #DFC8A8 100%)',
          }}
        >
          <div className="text-8xl mb-6 animate-bounce-in">{'\u{1F431}'}</div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-800 mb-3 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            Welcome to
          </h1>
          <h2 className="font-display text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-keel-peach-dark via-keel-rose to-keel-lavender-dark bg-clip-text text-transparent animate-slide-up" style={{ animationDelay: '0.6s' }}>
            Keerthana&apos;s Gallery
          </h2>
          <p className="font-cute text-lg text-gray-600 mt-4 animate-slide-up" style={{ animationDelay: '0.9s' }}>
            Handmade art & a friendly gallery cat
          </p>
        </div>
      )}

      {sparklePositions.current.map((s, i) => (
        <div
          key={i}
          className="fixed pointer-events-none z-10 animate-sparkle-float"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${3 + (i % 3)}s`,
          }}
        >
          <span style={{ fontSize: s.size }} className="text-keel-peach-dark/20">
            {'\u2726'}
          </span>
        </div>
      ))}

      {/* Mouse glow effect */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[97] w-32 h-32 rounded-full"
        style={{
          left: mousePosition.x - 64,
          top: mousePosition.y - 64,
          background: 'radial-gradient(circle, rgba(255, 159, 67, 0.3) 0%, transparent 70%)',
          filter: 'blur(20px)',
          transition: 'left 0.05s ease-out, top 0.05s ease-out',
        }}
      />

      <div
        ref={mouseRef}
        className="fixed top-0 left-0 pointer-events-none z-[99] w-5 h-5 rounded-full border-2 border-keel-peach/40"
        style={{ willChange: 'transform', transition: 'none' }}
      />

      {/* Mouse trail particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed pointer-events-none z-[98] rounded-full animate-ping"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            opacity: 0.6,
            animation: 'ping 1s cubic-bezier(0, 0, 0.2, 1)',
          }}
        />
      ))}

      <header className={`relative z-20 pt-12 pb-6 px-8 text-center transition-all duration-1000 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>
        <div className="inline-flex items-center gap-3 mb-4">
          <span className="text-4xl">{'\u{1F3A8}'}</span>
          <h1 className="font-display text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-keel-peach-dark via-keel-rose to-keel-lavender-dark bg-clip-text text-transparent">
            Keerthana&apos;s Gallery
          </h1>
          <span className="text-4xl">{'\u{1F431}'}</span>
        </div>
        <p className="font-cute text-lg text-gray-600 max-w-xl mx-auto leading-relaxed">
          A cozy little art museum filled with handmade drawings, doodles, and cute animations.
          Hover over each piece to meet our gallery cat! {'\u{1F43E}'}
        </p>
        <div className="flex items-center justify-center gap-6 mt-4 text-sm font-cute text-gray-500">
          <span className="flex items-center gap-1.5 bg-white/60 rounded-full px-3 py-1">
            <span className="w-2 h-2 rounded-full bg-keel-peach animate-breathe" />
            {artPieces.length} artworks
          </span>
          <span className="flex items-center gap-1.5 bg-white/60 rounded-full px-3 py-1">
            <span className="w-2 h-2 rounded-full bg-keel-mint animate-float" />
            Handmade
          </span>
          <span className="flex items-center gap-1.5 bg-white/60 rounded-full px-3 py-1">
            <span className="w-2 h-2 rounded-full bg-keel-lavender animate-twinkle" />
            Interactive
          </span>
        </div>
      </header>

      <section className={`relative z-20 mt-4 transition-all duration-1000 delay-300 ${contentVisible ? 'opacity-100' : 'opacity-0'}`}>
        <GalleryWall onScrollProgress={handleScrollProgress}>
          {artPieces.map((piece, index) => (
            <ArtPiece
              key={piece.id}
              piece={piece}
              index={index}
              isHovered={hoveredArtIndex === index}
              onHover={() => handleArtHover(index)}
              onLeave={handleArtLeave}
            />
          ))}
        </GalleryWall>
      </section>

      <div className={`transition-all duration-1000 delay-500 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <GalleryCat
          scrollProgress={scrollProgress}
          hoveredArtIndex={hoveredArtIndex}
          artTitles={artTitles}
          artCommentaries={artCommentaries}
          index={hoveredArtIndex !== null ? hoveredArtIndex : 0}
        />
      </div>

      <SoundToggle />

      <footer className={`relative z-20 py-10 text-center transition-all duration-1000 delay-700 ${contentVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-lg">{'\u{1F43E}'}</span>
          <span className="font-cute text-sm text-gray-500">A gallery curated by cats, for cats</span>
          <span className="text-lg">{'\u{1F43E}'}</span>
        </div>
        <p className="font-display text-base text-gray-600">
          Designed with {'\u{1F495}'} by{' '}
          <span className="font-bold bg-gradient-to-r from-keel-peach-dark to-keel-lavender-dark bg-clip-text text-transparent">Keerthana</span>
        </p>
        <p className="font-cute text-xs text-gray-400 mt-2">
          All art is procedurally generated with love and Canvas API
        </p>
      </footer>
    </main>
  )
}