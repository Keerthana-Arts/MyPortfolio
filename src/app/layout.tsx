import type { Metadata } from 'next'
import './globals.css'
import { SoundProvider } from '@/components/SoundProvider'

export const metadata: Metadata = {
  title: "Keerthana's Art Gallery",
  description: 'A cute interactive portfolio gallery with handmade art and a friendly gallery cat.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <SoundProvider>
          {children}
        </SoundProvider>
      </body>
    </html>
  )
}
