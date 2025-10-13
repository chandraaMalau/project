import { motion } from 'framer-motion'
import { Button } from '../components/ui/button'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'

export default function Home() {
  return (
    <section className="container">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Empower Learning with
            <span className="block text-primary drop-shadow-[0_0_30px_rgba(30,144,255,0.4)]"> Liquid Glass Design</span>
          </h1>
          <p className="text-white/80 max-w-xl">
            Personalized tutoring for Elementary, Middle, and High School. Modern, engaging, and effective learning experiences.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/programs">
              <Button className="group">
                Start Learning Now
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline">Learn More</Button>
            </Link>
          </div>
        </motion.div>
        <Reveal>
          <div className="glass rounded-3xl p-8 border border-white/15 shadow-glass">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-white/20 to-white/5 border border-white/20" />
            <div className="mt-6 grid grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-20 rounded-2xl bg-white/10 border border-white/10" />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
