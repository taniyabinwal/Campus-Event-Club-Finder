import { Link } from 'react-router'

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="text-xl font-bold text-emerald-800">
          Campus Event
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <Link to="/events">Events</Link>
          <Link to="/clubs">Clubs</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/settings">Settings</Link>
          <Link to="/assistant">Assistant</Link>
          <Link to="/login">Sign in</Link>
          <Link to="/organizer">Organizer</Link>
        </div>
      </nav>
    </header>
  )
}