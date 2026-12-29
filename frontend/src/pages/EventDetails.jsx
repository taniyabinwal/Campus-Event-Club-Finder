import { useState } from 'react'
import { Link, useParams } from 'react-router'

const events = {
  'campus-music-night': {
    title: 'Campus Music Night',
    category: 'Music',
    date: 'Friday, 6:00 PM',
    location: 'University Auditorium',
    description: 'Enjoy live music and meet students from across campus.',
  },
  'design-workshop': {
    title: 'Design Workshop',
    category: 'Workshop',
    date: 'Saturday, 11:00 AM',
    location: 'Innovation Lab',
    description: 'Learn design basics and work on a creative activity.',
  },
  'startup-meetup': {
    title: 'Startup Meetup',
    category: 'Networking',
    date: 'Monday, 4:00 PM',
    location: 'Student Centre',
    description: 'Meet students interested in ideas, startups, and business.',
  },
}

const STORAGE_KEY = 'campusEventRegistrations'

function getRegistrations() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export default function EventDetails() {
  const { eventId } = useParams()
  const event = events[eventId]

  const [registered, setRegistered] = useState(() =>
    event ? getRegistrations().includes(event.title) : false,
  )

  function toggleRegistration() {
    const current = getRegistrations()
    const updated = registered
      ? current.filter((title) => title !== event.title)
      : [...new Set([...current, event.title])]

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    setRegistered(!registered)
  }

  if (!event) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-12">
        <h1 className="text-3xl font-bold">Event not found</h1>
        <Link to="/events" className="mt-4 inline-block text-emerald-700">
          Back to events
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto grid min-h-[60vh] max-w-6xl gap-6 px-4 py-12 md:grid-cols-[1fr_18rem]">
      <section>
        <Link to="/events" className="text-sm text-emerald-700">
          ← All events
        </Link>
        <p className="mt-6 text-sm font-semibold text-emerald-700">
          {event.category}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          {event.title}
        </h1>
        <h2 className="mt-8 text-xl font-semibold text-slate-900">
          About this event
        </h2>
        <p className="mt-2 text-slate-600">{event.description}</p>
      </section>

      <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-slate-900">
          Event information
        </h2>
        <p className="mt-4 text-slate-700">{event.date}</p>
        <p className="mt-2 text-slate-700">{event.location}</p>

        <button
          type="button"
          aria-pressed={registered}
          onClick={toggleRegistration}
          className="mt-6 w-full rounded-lg bg-emerald-700 px-4 py-3 font-semibold text-white"
        >
          {registered ? 'Registered' : 'Register for event'}
        </button>
      </aside>
    </main>
  )
}