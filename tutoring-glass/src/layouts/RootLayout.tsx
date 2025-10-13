import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { AnimatePresence } from 'framer-motion'
import PageTransition from '../components/PageTransition'

export default function RootLayout() {
  const location = useLocation()
  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 bg-soft-blue-gradient -z-10" />
      <Navbar />
      <main className="pt-24 pb-16">
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </AnimatePresence>
      </main>
      <footer className="text-center text-white/60 py-8">
        © {new Date().getFullYear()} BlueGlass Tutoring
      </footer>
    </div>
  )
}
