import { Card, CardContent } from '../components/ui/card'
import Carousel from '../components/Carousel'

const testimonials = [
  {
    quote: 'BlueGlass helped me boost my math grade from C to A! The lessons are fun and clear.',
    name: 'Aisha, Grade 9'
  },
  {
    quote: 'Engaging tutors who really care. My child is more confident than ever.',
    name: 'Mr. Santos, Parent'
  },
  {
    quote: 'The online tryouts feel like the real thing. Super helpful for exam prep.',
    name: 'Liam, Grade 12'
  }
]

export default function Testimonials() {
  return (
    <section className="container">
      <h2 className="text-3xl md:text-5xl font-bold mb-8">Testimonials</h2>
      <Carousel
        items={testimonials.map((t) => (
          <Card key={t.name} className="p-8 text-center">
            <CardContent>
              <p className="text-lg md:text-xl leading-relaxed">“{t.quote}”</p>
              <p className="mt-4 text-white/70">— {t.name}</p>
            </CardContent>
          </Card>
        ))}
      />
    </section>
  )
}
