import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PulseTicker from '@/components/ui/PulseTicker'

export const metadata: Metadata = {
  title: 'NEMESIS ESPORTS — Dominance Defined',
  description: 'India\'s most technically credible esports organization. Home of the Nemesis Mumbai National Series (NMN) — ₹5,00,000 prize pool, 1,024 teams, Grand LAN Finale in Mumbai.',
  keywords: ['NEMESIS ESPORTS', 'NMN', 'BGMI tournament', 'Mumbai esports', 'India esports', 'gaming tournament'],
  openGraph: {
    title: 'NEMESIS ESPORTS — Dominance Defined',
    description: 'Home of the Nemesis Mumbai National Series. ₹5,00,000 prize pool. 1,024 teams. Grand LAN Finale in Mumbai.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <PulseTicker />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
