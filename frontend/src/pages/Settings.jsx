import { useState } from 'react'

const STORAGE_KEY = 'campusEventInterests'
const interests = ['Music', 'Technology', 'Arts', 'Sports', 'Workshop', 'Networking']

function getSavedInterests() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export default function Settings() {
  const [selected, setSelected] = useState(getSavedInterests)
  const [message, setMessage] = useState('')

  function toggleInterest(interest) {
    setSelected((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest],
    )
    setMessage('')
  }

  function savePreferences() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selected))
    setMessage('Your interests have been saved.')
  }

  return (
    <main className="mx-auto min-h-[60vh] max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Your interests</h1>
      <p className="mt-2 text-slate-600">
        Choose topics you want to see in event suggestions.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {interests.map((interest) => (
          <label
            key={interest}
            className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4"
          >
            <input
              type="checkbox"
              checked={selected.includes(interest)}
              onChange={() => toggleInterest(interest)}
            />
            {interest}
          </label>
        ))}
      </div>

      <button
        type="button"
        onClick={savePreferences}
        className="mt-6 rounded-lg bg-emerald-700 px-5 py-3 font-semibold text-white"
      >
        Save preferences
      </button>

      {message && <p className="mt-3 text-emerald-700">{message}</p>}
    </main>
  )
}