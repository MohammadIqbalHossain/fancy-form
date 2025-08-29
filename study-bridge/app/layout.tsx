import './globals.css'
import type { Metadata } from 'next'
import { Nav } from '@/components/Nav'

export const metadata: Metadata = {
  title: 'Study Bridge',
  description: 'Find your dream study destination and manage your journey',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100">
        <div className="min-h-screen flex flex-col">
          <Nav />
          <main className="flex-1">
            {children}
          </main>
          <footer className="py-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} Study Bridge</footer>
        </div>
      </body>
    </html>
  )
}
