import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'FunApp - Modern Next.js with Tailwind CSS 4',
  description: 'A modern Next.js application built with Tailwind CSS 4 and TypeScript. Experience the future of web development.',
  keywords: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Web Development'],
  authors: [{ name: 'FunApp Team' }],
  creator: 'FunApp',
  publisher: 'FunApp',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('http://localhost:3000'),
  openGraph: {
    title: 'FunApp - Modern Next.js with Tailwind CSS 4',
    description: 'A modern Next.js application built with Tailwind CSS 4 and TypeScript.',
    url: 'http://localhost:3000',
    siteName: 'FunApp',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FunApp - Modern Next.js with Tailwind CSS 4',
    description: 'A modern Next.js application built with Tailwind CSS 4 and TypeScript.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
