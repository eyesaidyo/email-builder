import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Email Builder',
  description: 'A powerful drag-and-drop email template builder',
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

