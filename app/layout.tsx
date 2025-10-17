import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'Lebron James Rumeral - Full Stack Developer',
  description: 'Personal portfolio website showcasing my skills, projects, and experience as a Full Stack Developer and UI/UX Designer.',
}

interface RootLayoutProps {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}