import { Route, Routes } from 'react-router'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Events from './pages/Events'
import Dashboard from './pages/Dashboard'
import Clubs from './pages/Clubs'
import Settings from './pages/Settings'
import Assistant from './pages/Assistant'
import Login from './pages/Login'
import Organizer from './pages/Organizer'
import EventDetails from './pages/EventDetails'

function PageShell({ title, description }) {
  return (
    <main className="mx-auto min-h-[60vh] max-w-6xl px-4 py-14">
      <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
      <p className="mt-3 text-slate-600">{description}</p>
    </main>
  )
}

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route
          path="/events/:eventId"
          element={<EventDetails />}
        />
        <Route
          path="/clubs"
          element={<Clubs />}
        />
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
        <Route
          path="/login"
          element={<Login/>}
        />
        <Route
          path="/settings"
          element={<Settings />}
        />
        <Route
          path="/assistant"
          element={<Assistant />}
        />
        <Route path="/organizer" element={<Organizer />} />
        <Route
          path="*"
          element={<PageShell title="Page not found" description="This page is not available." />}
        />
        <Route path="/events" element={<Events />} 
        />
      </Routes>

      <Footer />
    </>
  )
}