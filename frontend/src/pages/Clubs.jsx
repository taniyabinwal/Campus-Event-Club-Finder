import { useState } from 'react'

const STORAGE_KEY = 'campusJoinedClubs'

const clubs = [
  {
    name: 'Creative Arts Club',
    category: 'Arts',
    description: 'Meet students who enjoy art, music, and creative projects.',
  },
  {
    name: 'Robotics Society',
    category: 'Technology',
    description: 'Build, experiment, and learn with fellow tech enthusiasts.',
  },
  {
    name: 'Entrepreneurship Club',
    category: 'Business',
    description: 'Share startup ideas and learn from campus founders.',
  },
]

function getJoinedClubs() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export default function Clubs() {
  const [joinedClubs, setJoinedClubs] = useState(getJoinedClubs)

  function toggleClub(clubName) {
    const updated = joinedClubs.includes(clubName)
      ? joinedClubs.filter((name) => name !== clubName)
      : [...joinedClubs, clubName]

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    setJoinedClubs(updated)
  }

  return (
    <main className="mx-auto min-h-[60vh] max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Campus Clubs</h1>
      <p className="mt-2 text-slate-600">
        Find a community that matches your interests.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {clubs.map((club) => {
          const joined = joinedClubs.includes(club.name)

          return (
            <article
              key={club.name}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <p className="text-sm font-semibold text-emerald-700">
                {club.category}
              </p>
              <h2 className="mt-2 text-xl font-bold text-slate-900">
                {club.name}
              </h2>
              <p className="mt-3 text-slate-600">{club.description}</p>

              <button
                type="button"
                aria-pressed={joined}
                onClick={() => toggleClub(club.name)}
                className="mt-5 rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white"
              >
                {joined ? 'Leave club' : 'Join club'}
              </button>
            </article>
          )
        })}
      </div>
    </main>
  )
}