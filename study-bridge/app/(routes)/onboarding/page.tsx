export default function OnboardingPage() {
  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h2 className="text-2xl font-semibold">Student Onboarding</h2>
      <p className="text-gray-600 dark:text-gray-300">Answer a few questions to personalize your recommendations.</p>
      <form className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Desired Degree</label>
            <select className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-transparent p-2">
              <option>Bachelor</option>
              <option>Master</option>
              <option>PhD</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">Preferred Budget (USD/Year)</label>
            <input className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-transparent p-2" placeholder="e.g., 10000" />
          </div>
        </div>
        <div>
          <label className="block text-sm mb-1">Desired Career Path</label>
          <input className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-transparent p-2" placeholder="e.g., Data Science" />
        </div>
        <div>
          <label className="block text-sm mb-1">Country Preferences</label>
          <input className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-transparent p-2" placeholder="e.g., Canada, Italy" />
        </div>
        <div className="pt-2">
          <button className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700">Save & Continue</button>
        </div>
      </form>
    </div>
  )
}
