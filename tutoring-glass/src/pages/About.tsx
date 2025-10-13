import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { motion } from 'framer-motion'

const highlights = [
  { title: 'Our Vision', text: 'To inspire lifelong learning with modern, human-centered tutoring.' },
  { title: 'Our Mission', text: 'Deliver personalized learning plans that maximize student growth.' },
  { title: 'Our Strengths', text: 'Expert tutors, data-driven progress tracking, and engaging lessons.' },
]

export default function About() {
  return (
    <section className="container">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="text-3xl md:text-5xl font-bold mb-8"
      >
        About Us
      </motion.h2>
      <div className="grid md:grid-cols-3 gap-6">
        {highlights.map((item) => (
          <Card
            key={item.title}
            className="group transition-all duration-300 hover:scale-[1.02] hover:shadow-glow"
          >
            <CardHeader>
              <CardTitle>{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-white/80">{item.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
