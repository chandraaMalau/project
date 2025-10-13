import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { motion } from 'framer-motion'

const programs = [
  { title: 'Elementary', description: 'Foundational skills with fun, engaging methods.' },
  { title: 'Middle School', description: 'Concept mastery and study strategies.' },
  { title: 'High School', description: 'Exam prep and advanced topics.' },
  { title: 'Online Tryouts', description: 'Interactive online practice tests.' },
]

export default function Programs() {
  return (
    <section className="container">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="text-3xl md:text-5xl font-bold mb-8"
      >
        Programs
      </motion.h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {programs.map((p) => (
          <Card
            key={p.title}
            className="transition-all duration-300 hover:scale-[1.03] hover:shadow-glow"
          >
            <CardHeader>
              <CardTitle>{p.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-white/80">{p.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
