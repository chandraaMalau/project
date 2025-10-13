import { Button } from '../components/ui/button'

export default function Contact() {
  return (
    <section className="container max-w-2xl">
      <h2 className="text-3xl md:text-5xl font-bold mb-8">Contact Us</h2>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="space-y-4 glass rounded-3xl p-6 border border-white/15"
      >
        <div>
          <label className="block text-sm mb-1 text-white/80">Name</label>
          <input
            type="text"
            className="w-full bg-transparent border border-white/20 rounded-2xl px-4 h-11 focus:outline-none focus:ring-2 focus:ring-primary/60 placeholder:text-white/50"
            placeholder="Your name"
            required
          />
        </div>
        <div>
          <label className="block text-sm mb-1 text-white/80">Email</label>
          <input
            type="email"
            className="w-full bg-transparent border border-white/20 rounded-2xl px-4 h-11 focus:outline-none focus:ring-2 focus:ring-primary/60 placeholder:text-white/50"
            placeholder="you@example.com"
            required
          />
        </div>
        <div>
          <label className="block text-sm mb-1 text-white/80">Message</label>
          <textarea
            className="w-full bg-transparent border border-white/20 rounded-2xl px-4 py-3 min-h-32 focus:outline-none focus:ring-2 focus:ring-primary/60 placeholder:text-white/50"
            placeholder="How can we help?"
            required
          />
        </div>
        <Button className="relative overflow-hidden group">
          <span className="relative z-10">Send Message</span>
          <span className="absolute inset-0 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-2xl bg-white/20" />
        </Button>
      </form>
    </section>
  )
}
