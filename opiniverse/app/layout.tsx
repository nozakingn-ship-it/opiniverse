import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Opiniverse — Your answer, mapped to the universe.',
  description: 'There is no right opinion. Only the one your life led you to. Find it, share it, clash with others.',
  openGraph: {
    title: 'Opiniverse',
    description: 'Map your beliefs. Clash with others. Evolve.',
    siteName: 'Opiniverse',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="stars-bg" />
        <div style={{ position: 'relative', zIndex: 1 }}>
          {children}
        </div>
      </body>
    </html>
  )
}
