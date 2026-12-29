import { useState } from 'react'

export default function Login() {
  const [mode, setMode] = useState('login')
  const [message, setMessage] = useState('')
  const isSignup = mode === 'signup'

  function handleSubmit(event) {
    event.preventDefault()
    setMessage('Account access will be connected in a future version.')
  }

  return (
    <main className="mx-auto min-h-[60vh] max-w-md px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">
        {isSignup ? 'Create your account' : 'Welcome to Campus Event'}
      </h1>
      <p className="mt-2 text-slate-600">
        Use your university email to continue.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {isSignup && (
          <label className="block font-medium text-slate-700">
            Full name
            <input
              required
              type="text"
              autoComplete="name"
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3"
            />
          </label>
        )}

        <label className="block font-medium text-slate-700">
          University email
          <input
            required
            type="email"
            autoComplete="email"
            className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3"
          />
        </label>

        <label className="block font-medium text-slate-700">
          Password
          <input
            required
            type="password"
            autoComplete={isSignup ? 'new-password' : 'current-password'}
            className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3"
          />
        </label>

        <button
          type="submit"
          className="w-full rounded-lg bg-emerald-700 px-5 py-3 font-semibold text-white"
        >
          {isSignup ? 'Create account' : 'Sign in'}
        </button>
      </form>

      {message && <p className="mt-4 text-emerald-700">{message}</p>}

      <button
        type="button"
        onClick={() => {
          setMode(isSignup ? 'login' : 'signup')
          setMessage('')
        }}
        className="mt-5 text-sm font-medium text-emerald-700"
      >
        {isSignup ? 'Already have an account? Sign in' : 'New here? Create an account'}
      </button>
    </main>
  )
}