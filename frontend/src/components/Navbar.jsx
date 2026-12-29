import { useState } from 'react'
import { Link } from 'react-router'

const links = [
  ['Events', '/events'],
  ['Clubs', '/clubs'],
  ['Dashboard', '/dashboard'],
  ['Settings', '/settings'],
  ['Assistant', '/assistant'],
  ['Sign in', '/login'],
  ['Organizer', '/organizer'],
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="text-xl font-bold text-emerald-800"
        >
          Campus Event
        </Link>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm md:hidden"
        >
          {menuOpen ? 'Close menu' : 'Menu'}
        </button>

        <div
          id="site-menu"
          className={`${menuOpen ? 'flex' : 'hidden'} w-full flex-col gap-3 text-sm md:flex md:w-auto md:flex-row md:items-center`}
        >
          {links.map(([label, path]) => (
            <Link
              key={path}
              to={path}
              onClick={() => setMenuOpen(false)}
              className="text-slate-700 hover:text-emerald-700"
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}