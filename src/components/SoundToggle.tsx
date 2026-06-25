'use client'

import { useSound } from './SoundProvider'

export default function SoundToggle() {
  const { muted, toggleMute } = useSound()

  return (
    <button
      onClick={toggleMute}
      className="fixed top-4 right-4 z-50 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm border-2 border-keel-peach-dark shadow-md flex items-center justify-center text-lg hover:bg-white hover:shadow-lg hover:scale-110 active:scale-95 transition-all"
      title={muted ? 'Unmute sounds' : 'Mute sounds'}
    >
      {muted ? '🔇' : '🔊'}
    </button>
  )
}