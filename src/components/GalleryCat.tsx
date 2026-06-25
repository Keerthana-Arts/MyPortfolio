'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { useSound } from './SoundProvider'

interface GalleryCatProps {
  scrollProgress: number
  hoveredArtIndex: number | null
  artTitles: string[]
  artCommentaries: string[]
  index: number
}

type CatState = 'idle' | 'walking' | 'investigating' | 'explaining' | 'purring' | 'sleeping'

export default function GalleryCat({ scrollProgress, hoveredArtIndex, artTitles, artCommentaries, index }: GalleryCatProps) {
  // --- All state declarations first (React hooks rule) ---
  const [state, setState] = useState<CatState>('idle')
  const [targetX, setTargetX] = useState(10)
  const [currentX, setCurrentX] = useState(10)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [showBubble, setShowBubble] = useState(false)
  const [bubbleText, setBubbleText] = useState('')
  const [blinkPhase, setBlinkPhase] = useState(false)
  const [tailAngle, setTailAngle] = useState(0)
  const [earTwitch, setEarTwitch] = useState(false)
  const [zzzVisible, setZzzVisible] = useState(false)
  const [showHearts, setShowHearts] = useState(false)

  // --- Refs ---
  const sleepTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const actionTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const purrTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const posRef = useRef(10)
  const prevState = useRef<CatState>('idle')
  const { play } = useSound()

  // --- Play sounds on state transitions ---
  useEffect(() => {
    if (state === prevState.current) return
    prevState.current = state

    if (state === 'walking') play('scroll-woosh', 0.2)
    else if (state === 'investigating') play('meow-short', 0.3)
    else if (state === 'explaining') play('pop', 0.3)
    else if (state === 'purring') play('purr-loop', 0.4)
  }, [state, play])

  // --- Tail animation ---
  useEffect(() => {
    const interval = setInterval(() => {
      setTailAngle(Math.sin(Date.now() / 300) * 15)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  // --- Blink animation ---
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlinkPhase(true)
      const reset = setTimeout(() => setBlinkPhase(false), 150)
      return () => clearTimeout(reset)
    }, 3000 + Math.random() * 2000)
    return () => clearInterval(blinkInterval)
  }, [])

  // --- Ear twitch animation ---
  useEffect(() => {
    const twitchInterval = setInterval(() => {
      setEarTwitch(true)
      const reset = setTimeout(() => setEarTwitch(false), 200)
      return () => clearTimeout(reset)
    }, 5000 + Math.random() * 3000)
    return () => clearInterval(twitchInterval)
  }, [])

  // --- Cleanup all timers ---
  const clearTimers = useCallback(() => {
    if (sleepTimer.current) { clearTimeout(sleepTimer.current); sleepTimer.current = null }
    if (actionTimer.current) { clearTimeout(actionTimer.current); actionTimer.current = null }
    setZzzVisible(false)
  }, [])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearTimers()
      if (purrTimer.current) clearTimeout(purrTimer.current)
    }
  }, [clearTimers])

  // --- React to hover ---
  useEffect(() => {
    clearTimers()

    if (hoveredArtIndex !== null) {
      const artCenter = (hoveredArtIndex / Math.max(artTitles.length - 1, 1)) * 80 + 10
      setTargetX(artCenter)
      setDirection(artCenter > posRef.current ? 1 : -1)
      setState('walking')

      actionTimer.current = setTimeout(() => {
        setState('investigating')
        actionTimer.current = setTimeout(() => {
          setBubbleText(artCommentaries[hoveredArtIndex] || 'Meow!')
          setState('explaining')
          setShowBubble(true)
        }, 800)
      }, 600)
    } else {
      setShowBubble(false)
      setState('idle')
      sleepTimer.current = setTimeout(() => {
        setState('sleeping')
        setZzzVisible(true)
      }, 15000)
    }

    return clearTimers
  }, [hoveredArtIndex, artTitles.length, artCommentaries, clearTimers])

  // --- Smooth position interpolation ---
  useEffect(() => {
    const interval = setInterval(() => {
      const diff = targetX - posRef.current
      if (Math.abs(diff) < 0.3) {
        posRef.current = targetX
        setCurrentX(targetX)
        return
      }
      posRef.current += diff * 0.1
      setCurrentX(posRef.current)
    }, 16)
    return () => clearInterval(interval)
  }, [targetX])

  // --- Follow scroll ---
  useEffect(() => {
    const newTarget = scrollProgress * 80 + 10
    if (hoveredArtIndex === null && state !== 'explaining' && state !== 'investigating') {
      setTargetX(newTarget)
      setDirection(newTarget > posRef.current ? 1 : -1)
    }
  }, [scrollProgress, hoveredArtIndex, state])

  const handleClick = () => {
    if (state === 'purring') return
    setState('purring')
    setShowBubble(false)
    setShowHearts(true)
    play('meow-long', 0.4)

    if (purrTimer.current) clearTimeout(purrTimer.current)
    purrTimer.current = setTimeout(() => {
      setState('idle')
      setShowHearts(false)
      purrTimer.current = null
    }, 3000)
  }

  const faceX = 30
  const faceY = 28
  const bodyColor = '#FF9F43'
  const darkBody = '#E8882B'
  const bellyColor = '#FFEAA7'

  const stateIcons: Record<CatState, string> = {
    idle: '\u{1F431}',
    walking: '\u{1F43E}',
    investigating: '\u{1F443}',
    explaining: '\u{1F4AC}',
    purring: '\u{1F495}',
    sleeping: '\u{1F4A4}',
  }

  const bubbleTailLeft = direction === -1

  const catRef = useRef<HTMLDivElement>(null)

  const bubble = showBubble && state === 'explaining' && typeof document !== 'undefined'
    ? createPortal(
        <div
          className="fixed w-64 bg-white rounded-2xl rounded-bl-sm p-4 shadow-2xl 
                     border-4 border-double border-keel-peach-dark
                     bg-gradient-to-br from-white via-keel-peach/5 to-white
                     text-sm text-gray-700 font-cute leading-snug animate-pop-in pointer-events-none"
          style={{
            zIndex: 9999,
            bottom: '130px',
            left: bubbleTailLeft ? 'auto' : `calc(${currentX}% - 128px)`,
            right: bubbleTailLeft ? `calc(100% - ${currentX}%)` : 'auto',
          }}
        >
          <div className="absolute -bottom-3 w-6 h-6 bg-white border-r-4 border-b-4 border-keel-peach-dark rotate-45" 
               style={{
                 left: bubbleTailLeft ? 'auto' : '36px',
                 right: bubbleTailLeft ? '36px' : 'auto',
               }} />
          
          <div className="flex items-center justify-between mb-2 pb-2 border-b border-keel-peach/30">
            <span className="text-keel-peach-dark font-bold text-xs">💭 Cat Thoughts</span>
            <span className="text-xs text-gray-400">#{index + 1}</span>
          </div>
          
          <p className="relative">
            <span className="absolute -top-1 -left-1 text-keel-peach/20 text-xl">"</span>
            {bubbleText}
            <span className="absolute -bottom-2 -right-1 text-keel-peach/20 text-xl">"</span>
          </p>
        </div>,
        document.body
      )
    : null

  return (
    <>
      {bubble}

      <div
        ref={catRef}
        className="fixed bottom-0 z-[60] cursor-pointer select-none"
        style={{ left: `${currentX}%`, transition: 'left 0.1s linear' }}
        onClick={handleClick}
      >
        {zzzVisible && state === 'sleeping' && (
          <div className="absolute -top-8 left-6 text-2xl font-cute text-lavender-dark animate-float">
            Zzz...
          </div>
        )}

        {showHearts && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex gap-1 pointer-events-none">
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className="text-keel-rose text-lg"
                style={{
                  animation: `float 1.5s ease-out ${i * 0.3}s forwards`,
                  opacity: 0,
                }}
              >
                {'\u2665'}
              </span>
            ))}
          </div>
        )}

        <svg width="100" height="90" viewBox="0 0 100 90" className="drop-shadow-lg" style={{ transform: `scaleX(${direction})` }}>
          <g>
            <g className={state === 'purring' ? 'animate-purr' : ''}>
              <ellipse cx="50" cy="55" rx="28" ry="22" fill={bodyColor} />
              <ellipse cx="50" cy="60" rx="18" ry="14" fill={bellyColor} />
              <path
                d={`M 75 50 Q ${85 + tailAngle * 0.3} ${30 + Math.abs(tailAngle) * 0.5} ${80 + Math.sin(tailAngle * Math.PI / 180) * 15} ${20 + Math.abs(tailAngle) * 0.3}`}
                stroke={darkBody}
                strokeWidth="5"
                fill="none"
                strokeLinecap="round"
              />
              <circle cx="35" cy="72" r="6" fill={darkBody} />
              <circle cx="30" cy="76" r="5" fill={darkBody} />
              <circle cx="65" cy="72" r="6" fill={darkBody} />
              <circle cx="70" cy="76" r="5" fill={darkBody} />
              <ellipse cx="35" cy="76" rx="3" ry="2" fill={bellyColor} />
              <ellipse cx="65" cy="76" rx="3" ry="2" fill={bellyColor} />
              <polygon points="32,15 42,30 22,30" fill={bodyColor} />
              <polygon points="33,18 40,28 26,28" fill="#FFB7C5" />
              <polygon points="68,15 78,30 58,30" fill={bodyColor} />
              <polygon points="67,18 75,28 61,28" fill="#FFB7C5" />
              <circle cx={faceX} cy={faceY} r="20" fill={bodyColor} />
              <ellipse cx={faceX - 7} cy={faceY - 2} rx="4" ry={blinkPhase ? 0.5 : 4} fill="#333" style={{ transition: 'ry 0.1s' }} />
              <ellipse cx={faceX + 7} cy={faceY - 2} rx="4" ry={blinkPhase ? 0.5 : 4} fill="#333" style={{ transition: 'ry 0.1s' }} />
              <circle cx={faceX - 5} cy={faceY - 4} r="1.5" fill="white" opacity="0.8" />
              <circle cx={faceX + 9} cy={faceY - 4} r="1.5" fill="white" opacity="0.8" />
              <ellipse cx={faceX} cy={faceY + 4} rx="3" ry="2" fill="#FFB7C5" />
              <g stroke="#555" strokeWidth="1" fill="none">
                <line x1={faceX - 10} y1={faceY + 2} x2={faceX - 22} y2={faceY - 1} />
                <line x1={faceX - 10} y1={faceY + 5} x2={faceX - 22} y2={faceY + 6} />
                <line x1={faceX + 10} y1={faceY + 2} x2={faceX + 22} y2={faceY - 1} />
                <line x1={faceX + 10} y1={faceY + 5} x2={faceX + 22} y2={faceY + 6} />
              </g>
              {state === 'sleeping' && (
                <g>
                  <line x1={faceX - 5} y1={faceY - 2} x2={faceX + 5} y2={faceY - 2} stroke="#333" strokeWidth="1.5" />
                  <line x1={faceX + 2} y1={faceY + 2} x2={faceX + 8} y2={faceY + 2} stroke="#333" strokeWidth="1.5" />
                </g>
              )}
            </g>
          </g>
        </svg>

        <div className="text-center -mt-1">
          <span className="text-xs font-cute text-keel-peach-dark bg-white/80 rounded-full px-2 py-0.5 shadow-sm inline-block">
            {stateIcons[state]}
          </span>
        </div>
      </div>
    </>
  )
}