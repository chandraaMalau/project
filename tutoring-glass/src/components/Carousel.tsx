import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '../lib/utils'

interface CarouselProps {
  items: React.ReactNode[]
  auto?: boolean
  intervalMs?: number
}

export default function Carousel({ items, auto = true, intervalMs = 4000 }: CarouselProps) {
  const [index, setIndex] = useState(0)
  const timer = useRef<number | null>(null)

  const go = (dir: number) => {
    setIndex((prev) => (prev + dir + items.length) % items.length)
  }

  useEffect(() => {
    if (!auto) return
    timer.current && window.clearInterval(timer.current)
    timer.current = window.setInterval(() => go(1), intervalMs)
    return () => {
      if (timer.current) window.clearInterval(timer.current)
    }
  }, [index, auto, intervalMs, items.length])

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-3xl">
        <div
          className="flex transition-transform duration-500 ease-soft"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {items.map((item, i) => (
            <div key={i} className="min-w-full">
              {item}
            </div>
          ))}
        </div>
      </div>
      <button
        aria-label="Previous"
        className={cn('absolute top-1/2 -translate-y-1/2 left-3 glass p-2 rounded-2xl border border-white/15')}
        onClick={() => go(-1)}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        aria-label="Next"
        className={cn('absolute top-1/2 -translate-y-1/2 right-3 glass p-2 rounded-2xl border border-white/15')}
        onClick={() => go(1)}
      >
        <ChevronRight className="h-5 w-5" />
      </button>
      <div className="flex justify-center gap-2 mt-4">
        {items.map((_, i) => (
          <div
            key={i}
            className={cn(
              'h-2 w-2 rounded-full transition-all',
              i === index ? 'bg-primary w-6' : 'bg-white/40'
            )}
          />
        ))}
      </div>
    </div>
  )
}
