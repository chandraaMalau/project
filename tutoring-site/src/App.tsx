import { BrowserRouter, Route, Routes, useLocation, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Menu } from 'lucide-react'

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.3, ease: 'easeInOut' } },
}

function Navbar() {
  return (
    <div className="sticky top-0 z-50">
      <div className="glass supports-[backdrop-filter]:backdrop-blur-xl bg-white/10 border-white/15 shadow-xl">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-2xl bg-primary/20 neon-blue" />
              <span className="font-semibold text-white">BlueGlass Tutors</span>
            </div>
            <div className="hidden md:flex items-center gap-6 text-sm">
              <NavLink className={({isActive}) => `transition-all hover:scale-105 ${isActive ? 'text-primary' : 'text-white/80'}`} to="/">Home</NavLink>
              <NavLink className={({isActive}) => `transition-all hover:scale-105 ${isActive ? 'text-primary' : 'text-white/80'}`} to="/about">About</NavLink>
              <NavLink className={({isActive}) => `transition-all hover:scale-105 ${isActive ? 'text-primary' : 'text-white/80'}`} to="/programs">Programs</NavLink>
              <NavLink className={({isActive}) => `transition-all hover:scale-105 ${isActive ? 'text-primary' : 'text-white/80'}`} to="/testimonials">Testimonials</NavLink>
              <NavLink className={({isActive}) => `transition-all hover:scale-105 ${isActive ? 'text-primary' : 'text-white/80'}`} to="/contact">Contact</NavLink>
              <Button className="bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/30">Start Learning</Button>
            </div>
            <button className="md:hidden p-2 rounded-xl bg-white/10 border border-white/10">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-6xl px-4 py-10">{children}</div>
}

function HomePage() {
  return (
    <motion.main variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <div className="relative overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[480px] w-[480px] rounded-full bg-primary/20 blur-3xl" />
        <Container>
          <div className="glass rounded-2xl p-10 text-center shadow-xl">
            <h1 className="text-4xl md:text-6xl font-bold text-glow">Unlock Your Potential</h1>
            <p className="mt-4 text-white/80 md:text-lg">Personalized tutoring for every learner — in-center and online.</p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <Button className="bg-primary hover:scale-[1.03] transition-transform">Start Learning Now</Button>
              <a href="#programs" className="text-white/80 hover:text-white transition-colors">Explore Programs</a>
            </div>
          </div>
        </Container>
      </div>
    </motion.main>
  )
}

function AboutPage() {
  const highlights = [
    { title: 'Expert Mentors', desc: 'Top educators with proven results.' },
    { title: 'Personalized Plans', desc: 'Tailored learning paths for every student.' },
    { title: 'Track Progress', desc: 'Clear milestones and regular feedback.' },
  ]
  return (
    <motion.main variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Container>
        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((h) => (
            <div key={h.title} className="glass rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300">
              <h3 className="text-xl font-semibold">{h.title}</h3>
              <p className="mt-2 text-white/75">{h.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </motion.main>
  )
}

function ProgramsPage() {
  const programs = [
    { name: 'Elementary', desc: 'Foundations in math, reading, and science.' },
    { name: 'Middle School', desc: 'Build skills and confidence for high school.' },
    { name: 'High School', desc: 'Advanced prep and exam strategies.' },
    { name: 'Online Tryouts', desc: 'Interactive practice tests and coaching.' },
  ]
  return (
    <motion.main variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Container>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((p) => (
            <div key={p.name} className="glass rounded-2xl p-6 transition-all duration-300 hover:scale-[1.03]">
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-2 text-white/75 text-sm">{p.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </motion.main>
  )
}

function TestimonialsPage() {
  return (
    <motion.main variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Container>
        <div className="glass rounded-2xl p-6 shadow-xl">
          <h3 className="text-2xl font-semibold mb-4">What Students Say</h3>
          <p className="text-white/80">Carousel coming next.</p>
        </div>
      </Container>
    </motion.main>
  )
}

function ContactPage() {
  return (
    <motion.main variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Container>
        <div className="glass rounded-2xl p-6 shadow-xl">
          <h3 className="text-2xl font-semibold mb-6">Contact Us</h3>
          <form className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-2">
              <label className="text-sm text-white/80">Name</label>
              <input className="bg-white/5 border border-white/15 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all" placeholder="Your full name" />
            </div>
            <div className="grid gap-2">
              <label className="text-sm text-white/80">Email</label>
              <input type="email" className="bg-white/5 border border-white/15 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all" placeholder="name@email.com" />
            </div>
            <div className="md:col-span-2 grid gap-2">
              <label className="text-sm text-white/80">Message</label>
              <textarea rows={5} className="bg-white/5 border border-white/15 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all" placeholder="How can we help?" />
            </div>
            <div className="md:col-span-2">
              <Button className="bg-primary hover:scale-[1.02] transition-all active:scale-[0.99]">Send Message</Button>
            </div>
          </form>
        </div>
      </Container>
    </motion.main>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <AnimatedRoutes />
    </BrowserRouter>
  )
}
