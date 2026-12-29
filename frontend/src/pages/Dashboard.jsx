const registrationsKey = 'campusEventRegistrations'
const clubsKey = 'campusJoinedClubs'
const attendanceKey = 'campusEventAttendance'
const certificatesKey = 'campusEventCertificates'

function readList(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export default function Dashboard() {
  const registrations = readList(registrationsKey)
  const clubs = readList(clubsKey)
  const attendance = readList(attendanceKey)
  const certificates = readList(certificatesKey)

  return (
    <main className="mx-auto min-h-[60vh] max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Student Dashboard</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Summary label="Registered events" value={registrations.length} />
        <Summary label="Joined clubs" value={clubs.length} />
        <Summary label="Events attended" value={attendance.length} />
      </div>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Your registrations</h2>
        {registrations.length ? (
          <ul className="mt-3 space-y-2">
            {registrations.map((title) => (
              <li key={title} className="rounded-lg border bg-white p-4">
                {title}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-slate-600">No registered events yet.</p>
        )}
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Attendance and certificates</h2>
        {attendance.length ? (
          <ul className="mt-3 space-y-2">
            {attendance.map((title) => (
              <li
                key={title}
                className="flex flex-wrap justify-between gap-2 rounded-lg border bg-white p-4"
              >
                <span>{title}</span>
                <span className="font-medium text-emerald-700">
                  {certificates.includes(title)
                    ? 'Certificate available'
                    : 'Attendance recorded'}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-slate-600">
            Attended events and certificates will appear here.
          </p>
        )}
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Your clubs</h2>
        <p className="mt-2 text-slate-600">
          {clubs.length ? clubs.join(', ') : 'You have not joined a club yet.'}
        </p>
      </section>
    </main>
  )
}

function Summary({ label, value }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-600">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
    </article>
  )
}