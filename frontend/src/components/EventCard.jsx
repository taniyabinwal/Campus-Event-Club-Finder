import { useState } from 'react'
import { Link } from 'react-router'

const STORAGE_KEY = 'campusEventRegistrations'

function getRegistrations() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export default function EventCard({ title, date, location, category }) {
  const [registered, setRegistered] = useState(() =>
    getRegistrations().includes(title),
  )

  const eventId = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

  function toggleRegistration() {
    const current = getRegistrations()
    const updated = registered
      ? current.filter((eventTitle) => eventTitle !== title)
      : [...new Set([...current, title])]

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    setRegistered(!registered)
  }

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold text-emerald-700">{category}</p>
      <h3 className="mt-2 text-xl font-bold text-slate-900">{title}</h3>
      <p className="mt-3 text-sm text-slate-600">{date}</p>
      <p className="mt-1 text-sm text-slate-600">{location}</p>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <Link
          to={`/events/${eventId}`}
          className="font-semibold text-emerald-700"
        >
          View details
        </Link>

        <button
          type="button"
          aria-pressed={registered}
          onClick={toggleRegistration}
          className="rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white"
        >
          {registered ? 'Registered' : 'Register'}
        </button>
      </div>
    </article>
  )
}