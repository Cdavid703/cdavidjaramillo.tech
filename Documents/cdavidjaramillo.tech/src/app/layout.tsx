import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'David Jaramillo — Automatización financiera y desarrollo de software',
  description: 'Portafolio de David Jaramillo: ingeniero industrial y analista Order to Cash que construye apps conectadas a SAP con Python, y productos web y móviles con React, Next.js y Firebase.',
  keywords: ['David Jaramillo', 'Industrial Engineer', 'Full Stack Developer', 'Python', 'React', 'SAP', 'Firebase', 'Medellín'],
  authors: [{ name: 'David Jaramillo', url: 'https://cdavidjaramillo.tech' }],
  openGraph: {
    title: 'David Jaramillo — Automatización financiera y desarrollo de software',
    description: 'Automatización financiera con Python y SAP, y productos web y móviles. Python · SAP · React · Next.js · Firebase',
    url: 'https://cdavidjaramillo.tech',
    siteName: 'David Jaramillo Portfolio',
    type: 'website',
  },
}

import ClientLayout from '@/components/ClientLayout'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="h-full">
      <body className={`${inter.className} min-h-full`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
