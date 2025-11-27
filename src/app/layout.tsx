import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AgentCare - Field Service Management',
  description: 'Modern field service management platform for growing businesses',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
