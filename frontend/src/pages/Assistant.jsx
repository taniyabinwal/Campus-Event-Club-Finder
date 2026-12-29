import { useState } from 'react'

const interestsKey = 'campusEventInterests'

const events = [
  {
    title: 'Campus Music Night',
    category: 'Music',
    details: 'Friday, 6:00 PM · University Auditorium',
  },
  {
    title: 'Design Workshop',
    category: 'Workshop',
    details: 'Saturday, 11:00 AM · Innovation Lab',
  },
  {
    title: 'Startup Meetup',
    category: 'Networking',
    details: 'Monday, 4:00 PM · Student Centre',
  },
  {
    title: 'Robotics Showcase',
    category: 'Technology',
    details: 'Wednesday, 2:00 PM · Engineering Block',
  },
  {
    title: 'Campus Art Exhibition',
    category: 'Arts',
    details: 'Thursday, 1:00 PM · Arts Gallery',
  },
]

function getInterests() {
  try {
    const saved = JSON.parse(localStorage.getItem(interestsKey) || '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export default function Assistant() {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])

  function findSuggestions(event) {
    event.preventDefault()

    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    const interests = getInterests().map((item) => item.toLowerCase())

    const matches = events.filter((item) => {
      const text = `${item.title} ${item.category} ${item.details}`.toLowerCase()

      return (
        interests.some((interest) => text.includes(interest)) ||
        words.some((word) => text.includes(word))
      )
    })

    setSuggestions(matches)
  }

  return (
    <main className="mx-auto min-h-[60vh] max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">
        AI Event Assistant
      </h1>
      <p className="mt-2 text-slate-600">
        Tell me what you like, and I’ll suggest matching campus events.
      </p>

      <form onSubmit={findSuggestions} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try music, technology, or arts"
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3"
        />
        <button
          type="submit"
          className="rounded-lg bg-emerald-700 px-5 py-3 font-semibold text-white"
        >
          Find events
        </button>
      </form>

      <section className="mt-8" aria-live="polite">
        {suggestions.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {suggestions.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <p className="text-sm font-semibold text-emerald-700">
                  {item.category}
                </p>
                <h2 className="mt-2 text-xl font-bold text-slate-900">
                  {item.title}
                </h2>
                <p className="mt-2 text-slate-600">{item.details}</p>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-slate-600">
            Save interests in Settings, or enter a topic to get suggestions.
          </p>
        )}
      </section>
    </main>
  )
}