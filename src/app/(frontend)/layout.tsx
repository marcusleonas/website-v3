import React from 'react'

import { Spectral } from 'next/font/google'
const spectral = Spectral({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
})

import './styles.css'
import { Navbar } from '@/components/navbar'
import { Metadata } from 'next'

export const metadata: Metadata = {
  icons: '/cookie.png',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en" className={spectral.className}>
      <body className="font-spectral max-w-[80ch] mx-auto text-neutral-200 py-6">
        <main>
          <Navbar />
          {children}
        </main>
      </body>
    </html>
  )
}
