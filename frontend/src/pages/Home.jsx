import Hero from '../components/Hero'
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

export default function Home() {
  return (
    <main>
      <Hero />

      <section id="events" className="bg-slate-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-slate-900">
            Upcoming events
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.title} {...event} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}