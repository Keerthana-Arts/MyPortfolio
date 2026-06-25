'use client'

import { useRef, useState, useEffect, useCallback, ReactNode } from 'react'

interface GalleryWallProps {
  children: ReactNode[]
  onScrollProgress: (progress: number) => void
}

export default function GalleryWall({ children, onScrollProgress }: GalleryWallProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [showHint, setShowHint] = useState(true)
  const dragStart = useRef({ x: 0, scrollLeft: 0 })

  const handleWheel = useCallback((e: React.WheelEvent) => {
    if (scrollRef.current) {
      e.preventDefault()
      scrollRef.current.scrollLeft += e.deltaY + e.deltaX
    }
  }, [])

  const updateScrollProgress = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const maxScroll = el.scrollWidth - el.clientWidth
    const progress = maxScroll > 0 ? el.scrollLeft / maxScroll : 0
    setScrollProgress(progress)
    onScrollProgress(progress)
    if (progress > 0.05) setShowHint(false)
  }, [onScrollProgress])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.addEventListener('scroll', updateScrollProgress, { passive: true })
    return () => el.removeEventListener('scroll', updateScrollProgress)
  }, [updateScrollProgress])

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return
    setIsDragging(true)
    dragStart.current = { x: e.pageX, scrollLeft: scrollRef.current.scrollLeft }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return
    e.preventDefault()
    const dx = e.pageX - dragStart.current.x
    scrollRef.current.scrollLeft = dragStart.current.scrollLeft - dx
  }

  const handleMouseUp = () => setIsDragging(false)

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!scrollRef.current) return
    dragStart.current = { x: e.touches[0].pageX, scrollLeft: scrollRef.current.scrollLeft }
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!scrollRef.current) return
    const dx = e.touches[0].pageX - dragStart.current.x
    scrollRef.current.scrollLeft = dragStart.current.scrollLeft - dx
  }

  return (
    <div className="relative w-full">
      <div className="fixed top-0 left-0 right-0 z-40 h-1.5 bg-keel-cream/50 backdrop-blur-sm">
        <div
          className="h-full bg-gradient-to-r from-keel-peach via-keel-rose to-keel-lavender rounded-r-full shadow-sm transition-all duration-300"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      <div className="w-full h-12 bg-gradient-to-b from-keel-peach-dark/20 to-transparent flex items-end justify-center overflow-hidden">
        <svg width="100%" height="30" viewBox="0 0 1200 30" preserveAspectRatio="none" className="opacity-40">
          <path d="M0,30 Q50,0 100,30 Q150,0 200,30 Q250,0 300,30 Q350,0 400,30 Q450,0 500,30 Q550,0 600,30 Q650,0 700,30 Q750,0 800,30 Q850,0 900,30 Q950,0 1000,30 Q1050,0 1100,30 Q1150,0 1200,30" stroke="#D4956B" strokeWidth="2" fill="none" />
        </svg>
      </div>

      <div
        ref={scrollRef}
        className={`
          flex gap-10 px-16 py-10 overflow-x-auto overflow-y-hidden
          scroll-smooth snap-x snap-mandatory
          ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}
          scrollbar-hide
        `}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
      >
        {children.map((child, i) => (
          <div key={i} className="snap-center flex-shrink-0">
            {child}
          </div>
        ))}
      </div>

      <div className="w-full h-12 bg-gradient-to-t from-keel-lavender-dark/20 to-transparent flex items-start justify-center overflow-hidden">
        <svg width="100%" height="30" viewBox="0 0 1200 30" preserveAspectRatio="none" className="opacity-40">
          <path d="M0,0 Q50,30 100,0 Q150,30 200,0 Q250,30 300,0 Q350,30 400,0 Q450,30 500,0 Q550,30 600,0 Q650,30 700,0 Q750,30 800,0 Q850,30 900,0 Q950,30 1000,0 Q1050,30 1100,0 Q1150,30 1200,0" stroke="#8B7DB8" strokeWidth="2" fill="none" />
        </svg>
      </div>

      <div
        className={`absolute bottom-16 left-1/2 -translate-x-1/2 text-keel-lavender-dark font-cute text-sm flex items-center gap-2 transition-all duration-500 ${showHint ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}
      >
        <span className="animate-bounce-left">←</span>
        Scroll to explore the gallery
        <span className="animate-bounce-right">→</span>
      </div>
    </div>
  )
}