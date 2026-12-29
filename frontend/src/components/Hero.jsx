export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2 md:items-center"
    >
      <div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-emerald-700">
          Your campus, your next adventure
        </p>

        <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
          Find your next campus event.
        </h1>

        <p className="mt-4 max-w-xl text-lg text-slate-600">
          Discover activities, meet people, and get involved on campus.
        </p>

        <a
          href="#events"
          className="mt-6 inline-block rounded-lg bg-emerald-700 px-5 py-3 font-semibold text-white hover:bg-emerald-800"
        >
          Explore events
        </a>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-100 p-8">
        <p className="text-sm font-semibold text-emerald-700">Featured event</p>
        <h2 className="mt-3 text-2xl font-bold text-slate-900">
          Campus Music Night
        </h2>
        <p className="mt-2 text-slate-600">
          Friday, 6:00 PM · University Auditorium
        </p>
      </div>
    </section>
  );
}