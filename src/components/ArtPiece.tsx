'use client'

import { useRef, useEffect, useState, useCallback } from 'react'
import type { ArtPiece as ArtPieceType } from '@/types'

interface ArtPieceProps {
  piece: ArtPieceType
  index: number
  isHovered: boolean
  onHover: () => void
  onLeave: () => void
}

export default function ArtPiece({ piece, index, isHovered, onHover, onLeave }: ArtPieceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const animFrameRef = useRef<number>(0)
  const timeRef = useRef(0)
  const [mounted, setMounted] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  const animate = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const size = canvas.width
    ctx.clearRect(0, 0, size, size)
    piece.generator(ctx, size, timeRef.current)
    timeRef.current += 0.02
    animFrameRef.current = requestAnimationFrame(animate)
  }, [piece])

  // IntersectionObserver to pause off-screen animations
  useEffect(() => {
    const el = wrapperRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setMounted(true)
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [])

  useEffect(() => {
    if (mounted && isVisible) {
      animFrameRef.current = requestAnimationFrame(animate)
    }
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [mounted, isVisible, animate])

  const getPanelSize = () => {
    const sizes = [
      { width: 280, height: 320, scale: 1 },
      { width: 320, height: 280, scale: 1 },
      { width: 300, height: 340, scale: 1 },
      { width: 340, height: 300, scale: 1 },
      { width: 260, height: 340, scale: 1 },
      { width: 340, height: 260, scale: 1 },
    ]
    return sizes[index % sizes.length]
  }

  const panelSize = getPanelSize()

  const getCelloTapeStyle = () => {
    const tapes = [
      'absolute -top-3 -left-3 rotate-12',
      'absolute -top-3 -right-3 -rotate-12',
      'absolute -bottom-3 -left-3 rotate-12',
      'absolute -bottom-3 -right-3 -rotate-12',
      'absolute -top-2 -left-2 rotate-6',
      'absolute -top-2 -right-2 rotate-6',
    ]
    return tapes[index % tapes.length]
  }

  const getArtisticFrameStyle = () => {
    const frames = [
      'border-8 border-double border-keel-rose bg-gradient-to-br from-white via-keel-peach/10 to-white',
      'border-8 border-double border-keel-peach bg-gradient-to-br from-white via-keel-rose/10 to-white',
      'border-8 border-double border-keel-lavender bg-gradient-to-br from-white via-keel-mint/10 to-white',
      'border-8 border-double border-keel-mint bg-gradient-to-br from-white via-keel-lavender/10 to-white',
      'border-8 border-double border-keel-rose/80 bg-gradient-to-br from-white via-keel-peach/20 to-white',
      'border-8 border-double border-keel-lavender/80 bg-gradient-to-br from-white via-keel-mint/20 to-white',
    ]
    return frames[index % frames.length]
  }

  const getCelloTapeColor = () => {
    const colors = [
      'bg-keel-peach border-keel-rose',
      'bg-keel-rose border-keel-peach',
      'bg-keel-lavender border-keel-mint',
      'bg-keel-mint border-keel-lavender',
      'bg-keel-peach/80 border-keel-rose/80',
      'bg-keel-lavender/80 border-keel-mint/80',
    ]
    return colors[index % colors.length]
  }

  const animationClass =
    piece.animationType === 'breathe' ? 'animate-breathe' :
    piece.animationType === 'float' ? 'animate-float' :
    piece.animationType === 'twinkle' ? 'animate-twinkle' : ''

  return (
    <div
      ref={wrapperRef}
      className="flex-shrink-0 flex flex-col items-center group cursor-pointer art-piece"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <div
        className={`
          relative transition-all duration-500
          ${isHovered ? 'shadow-2xl scale-110 z-10' : 'shadow-lg hover:shadow-xl'}
        `}
        style={{ width: panelSize.width, height: panelSize.height }}
      >
        <div className={`
          relative w-full h-full rounded-lg overflow-hidden
          ${getArtisticFrameStyle()}
          ${isHovered ? 'scale-105' : 'scale-100'}
          transition-all duration-500
        `}>
          <div className={`bg-white p-4 ${animationClass} relative`}>            
            <canvas
              ref={canvasRef}
              width={240}
              height={240}
              className="rounded block"
              style={{ width: 240, height: 240, imageRendering: 'auto' }}
            />
            {isHovered && (
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-keel-peach/30 via-transparent to-keel-lavender/30 animate-pulse" />
            )}
          </div>

          {isHovered && (
            <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-black/30 to-transparent pointer-events-none transition-opacity duration-300" />
          )}

          <div className={getCelloTapeStyle()}>
            <div className={`
              w-16 h-8 ${getCelloTapeColor()} 
              rounded-sm shadow-md
              transform rotate-12
              transition-all duration-300
              ${isHovered ? 'scale-110 shadow-lg' : 'scale-100'}
            `}>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-xs font-bold rotate-[-12deg]">
                  {['STICKED', 'PASTE', 'FIXED', 'TAPE'][index % 4]}
                </span>
              </div>
              <div className="absolute -bottom-1 left-0 right-0 h-1 bg-white/20 rounded-full" />
            </div>
          </div>
        </div>

        <div
          className={`
            mt-3 px-5 py-2 rounded-xl text-center transition-all duration-300
            bg-white/95 backdrop-blur-sm border-2 border-keel-peach/30 shadow-sm
            ${isHovered ? 'border-keel-peach-dark shadow-md bg-white translate-y-[-2px] scale-105' : ''}
          `}
        >
          <h3 className="font-display text-base font-bold text-gray-800">{piece.title}</h3>
          <p className="font-cute text-xs text-gray-500 mt-0.5">{piece.medium}, {piece.year}</p>
        </div>
      </div>
    </div>
  )
}