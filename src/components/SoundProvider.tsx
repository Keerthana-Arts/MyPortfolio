'use client'

import { createContext, useContext, useState, useCallback, ReactNode, useEffect, useRef } from 'react'

interface SoundContextType {
  muted: boolean
  volume: number
  toggleMute: () => void
  setVolume: (v: number) => void
  play: (name: string, vol?: number) => void
}

const SoundContext = createContext<SoundContextType>({
  muted: false,
  volume: 0.5,
  toggleMute: () => {},
  setVolume: () => {},
  play: () => {},
})

export function useSound() {
  return useContext(SoundContext)
}

export function SoundProvider({ children }: { children: ReactNode }) {
  const [muted, setMuted] = useState(false)
  const [volume, setVolumeState] = useState(0.5)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const bufferCache = useRef<Map<string, AudioBuffer>>(new Map())
  const initAttempted = useRef(false)

  const getAudioCtx = useCallback(() => {
    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      try {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
      } catch {
        return null
      }
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {})
    }
    return audioCtxRef.current
  }, [])

  // Resume AudioContext on first user interaction
  useEffect(() => {
    if (initAttempted.current) return
    const resume = () => {
      initAttempted.current = true
      getAudioCtx()
      window.removeEventListener('click', resume)
      window.removeEventListener('touchstart', resume)
      window.removeEventListener('keydown', resume)
      window.removeEventListener('scroll', resume)
    }
    window.addEventListener('click', resume, { once: true })
    window.addEventListener('touchstart', resume, { once: true })
    window.addEventListener('keydown', resume, { once: true })
    window.addEventListener('scroll', resume, { once: true })
    return () => {
      window.removeEventListener('click', resume)
      window.removeEventListener('touchstart', resume)
      window.removeEventListener('keydown', resume)
      window.removeEventListener('scroll', resume)
    }
  }, [getAudioCtx])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close()
      }
    }
  }, [])

  const toggleMute = useCallback(() => setMuted(m => !m), [])
  const setVolume = useCallback((v: number) => setVolumeState(v), [])

  const play = useCallback(async (name: string, vol: number = 0.3) => {
    if (muted) return

    const ctx = getAudioCtx()
    if (!ctx) return

    try {
      let buffer = bufferCache.current.get(name)
      if (!buffer) {
        const response = await fetch(`/sounds/${name}.wav`)
        if (!response.ok) return
        const arrayBuffer = await response.arrayBuffer()
        buffer = await ctx.decodeAudioData(arrayBuffer)
        bufferCache.current.set(name, buffer)
      }

      const source = ctx.createBufferSource()
      const gainNode = ctx.createGain()
      source.buffer = buffer
      gainNode.gain.value = vol * volume
      source.connect(gainNode)
      gainNode.connect(ctx.destination)
      source.start(0)
    } catch {
      // Sound playback failed silently
    }
  }, [muted, volume, getAudioCtx])

  return (
    <SoundContext.Provider value={{ muted, volume, toggleMute, setVolume, play }}>
      {children}
    </SoundContext.Provider>
  )
}