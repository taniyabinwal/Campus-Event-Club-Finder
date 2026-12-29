import { useState } from 'react'

const registrationsKey = 'campusEventRegistrations'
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

export default function Organizer() {
  const [registeredEvents] = useState(() => readList(registrationsKey))
  const [attendedEvents, setAttendedEvents] = useState(() =>
    readList(attendanceKey),
  )

  function toggleAttendance(title) {
    const wasAttended = attendedEvents.includes(title)
    const updatedAttendance = wasAttended
      ? attendedEvents.filter((item) => item !== title)
      : [...attendedEvents, title]

    const currentCertificates = readList(certificatesKey)
    const updatedCertificates = wasAttended
      ? currentCertificates.filter((item) => item !== title)
      : [...new Set([...currentCertificates, title])]

    localStorage.setItem(attendanceKey, JSON.stringify(updatedAttendance))
    localStorage.setItem(certificatesKey, JSON.stringify(updatedCertificates))
    setAttendedEvents(updatedAttendance)
  }

  return (
    <main className="mx-auto min-h-[60vh] max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">
        Organizer Dashboard
      </h1>
      <p className="mt-2 text-slate-600">
        Record attendance and make certificates available.
      </p>

      <section className="mt-8 space-y-3">
        {registeredEvents.length === 0 ? (
          <p className="text-slate-600">
            No student registrations yet. Register for an event to see it here.
          </p>
        ) : (
          registeredEvents.map((title) => {
            const attended = attendedEvents.includes(title)

            return (
              <article
                key={title}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-4"
              >
                <div>
                  <h2 className="font-semibold text-slate-900">{title}</h2>
                  <p className="text-sm text-slate-600">
                    {attended
                      ? 'Attendance recorded · Certificate available'
                      : 'Attendance not recorded'}
                  </p>
                </div>

                <button
                  type="button"
                  aria-pressed={attended}
                  onClick={() => toggleAttendance(title)}
                  className="rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white"
                >
                  {attended ? 'Undo attendance' : 'Mark attended'}
                </button>
              </article>
            )
          })
        )}
      </section>
    </main>
  )
}