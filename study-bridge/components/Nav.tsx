"use client"

import { useEffect, useState } from 'react'

export function Nav() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const stored = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const enableDark = stored ? stored === 'dark' : prefersDark
    document.documentElement.classList.toggle('dark', enableDark)
    setIsDark(enableDark)
  }, [])

  function toggleTheme() {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur">
      <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <a href="/" className="font-bold">Study Bridge</a>
        <div className="flex items-center gap-4 text-sm">
          <a href="/onboarding" className="hover:underline">Onboarding</a>
          <a href="/explorer" className="hover:underline">Explorer</a>
          <a href="/prep" className="hover:underline">Prep</a>
          <a href="/documents" className="hover:underline">Documents</a>
          <a href="/community" className="hover:underline">Community</a>
          <a href="/scholarships" className="hover:underline">Scholarships</a>
          <button onClick={toggleTheme} className="px-2 py-1 rounded border border-gray-300 dark:border-gray-700">
            {isDark ? 'Light' : 'Dark'}
          </button>
        </div>
      </nav>
    </header>
  )
}
