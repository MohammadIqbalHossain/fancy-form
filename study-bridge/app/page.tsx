export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-5xl font-bold">Study Bridge</h1>
        <p className="text-gray-600 dark:text-gray-300 max-w-xl">
          Discover your best-fit country and university, prepare for exams, manage documents, and connect with peers.
        </p>
        <div className="flex items-center justify-center gap-3">
          <a href="/onboarding" className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700">Get Started</a>
          <a href="/explorer" className="px-4 py-2 rounded-md border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">Explore</a>
        </div>
      </div>
    </main>
  )
}
