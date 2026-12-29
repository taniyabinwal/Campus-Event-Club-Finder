import { useState } from 'react'
import EventCard from '../components/EventCard'

const events = [
  {
    title: 'Campus Music Night',
    category: 'Music',
    date: 'Friday, 6:00 PM',
    location: 'University Auditorium',
  },
  {
    title: 'Design Workshop',
    category: 'Workshop',
    date: 'Saturday, 11:00 AM',
    location: 'Innovation Lab',
  },
  {
    title: 'Startup Meetup',
    category: 'Networking',
    date: 'Monday, 4:00 PM',
    location: 'Student Centre',
  },
]

export default function Events() {
  const [search, setSearch] = useState('')

  const filteredEvents = events.filter((event) =>
    `${event.title} ${event.category} ${event.location}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  )

  return (
    <main className="mx-auto min-h-[60vh] max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Campus Events</h1>

      <input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search events"
        className="mt-6 w-full max-w-xl rounded-lg border border-slate-300 px-4 py-3"
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredEvents.map((event) => (
          <EventCard key={event.title} {...event} />
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <p className="mt-8 text-slate-600">No matching events found.</p>
      )}
    </main>
  )
}