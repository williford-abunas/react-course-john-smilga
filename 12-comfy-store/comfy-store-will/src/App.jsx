import dayjs from 'dayjs'
import { FiArrowUpRight, FiShoppingBag } from 'react-icons/fi'
import { Link, Route, Routes } from 'react-router'
import { toast } from 'react-toastify'

function HomePage() {
  return (
    <section className="hero min-h-[65vh] rounded-box bg-base-100 shadow-sm">
      <div className="hero-content max-w-3xl text-center">
        <div>
          <div className="badge badge-primary badge-outline mb-5 gap-2 p-4">
            <FiShoppingBag aria-hidden="true" />
            Vite + React starter
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Your next project starts here.
          </h1>
          <p className="py-6 text-base-content/70">
            Tailwind CSS and daisyUI are ready for styling. Routing, state,
            server-state, notifications, icons, dates, and HTTP utilities are
            set up and ready to use.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link className="btn btn-primary" to="/about">
              Explore the starter
              <FiArrowUpRight aria-hidden="true" />
            </Link>
            <button
              className="btn btn-outline"
              onClick={() => toast.success('React Toastify is ready!')}
              type="button"
            >
              Test a toast
            </button>
          </div>
          <p className="mt-8 text-sm text-base-content/50">
            Created {dayjs().format('MMMM D, YYYY')}
          </p>
        </div>
      </div>
    </section>
  )
}

function AboutPage() {
  return (
    <section className="card mx-auto max-w-2xl bg-base-100 shadow-sm">
      <div className="card-body">
        <h1 className="card-title text-3xl">Starter dependencies</h1>
        <p>
          Axios, Redux Toolkit, TanStack Query, React Router, React Toastify,
          React Icons, and Day.js are installed. Query devtools are enabled
          during development.
        </p>
        <div className="card-actions mt-4">
          <Link className="btn btn-primary" to="/">
            Back home
          </Link>
        </div>
      </div>
    </section>
  )
}

function NotFoundPage() {
  return (
    <section className="py-20 text-center">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <Link className="btn btn-primary mt-6" to="/">
        Back home
      </Link>
    </section>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-base-200 text-base-content">
      <header className="navbar border-b border-base-300 bg-base-100 px-6">
        <Link className="text-lg font-bold" to="/">
          Comfy Store
        </Link>
        <nav className="ml-auto flex gap-2" aria-label="Main navigation">
          <Link className="btn btn-ghost btn-sm" to="/">
            Home
          </Link>
          <Link className="btn btn-ghost btn-sm" to="/about">
            About
          </Link>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
        <Routes>
          <Route element={<HomePage />} path="/" />
          <Route element={<AboutPage />} path="/about" />
          <Route element={<NotFoundPage />} path="*" />
        </Routes>
      </main>
    </div>
  )
}

export default App
