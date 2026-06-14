import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TutorSpace — Платформа для индивидуальных занятий',
  description: 'Репетиторы, коучи, преподаватели — всё в одном месте',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-gray-50 antialiased">
        {children}
      </body>
    </html>
  )
}
