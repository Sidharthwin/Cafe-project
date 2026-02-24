'use client'

import { useEffect, useRef } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Star } from 'lucide-react'

interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: "Filter Kaapi Co. is my sanctuary. The coffee is exceptional, but it's the warmth and attention to detail that keeps me coming back.",
    author: 'Sarah Mitchell',
    role: 'Regular Customer',
    rating: 5,
  },
  {
    id: '2',
    quote: 'The best coffee I\'ve had in years. Every visit feels like coming home. Highly recommend!',
    author: 'James Chen',
    role: 'Coffee Enthusiast',
    rating: 5,
  },
  {
    id: '3',
    quote: 'Perfect atmosphere for work or relaxation. The baristas truly care about their craft.',
    author: 'Emma Rodriguez',
    role: 'Digital Nomad',
    rating: 5,
  },
]

export function TestimonialsSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll('[data-testimonial]')
          cards.forEach((card, index) => {
            setTimeout(() => {
              card.classList.add('opacity-100', 'translate-y-0')
            }, index * 150)
          })
        }
      },
      { threshold: 0.1 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current)
      }
    }
  }, [])

  return (
    <section id="testimonials" className="w-full py-20 lg:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 tracking-tight">
            What Our Guests Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Real stories from real customers who've experienced Filter Kaapi Co.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              data-testimonial
              className="opacity-0 translate-y-8 transition-all duration-500"
            >
              <CardContent className="p-6 space-y-4">
                {/* Rating */}
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-accent text-accent"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-base text-foreground leading-relaxed italic">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="pt-4 border-t border-border">
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export function GallerySection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const items = entry.target.querySelectorAll('[data-gallery-item]')
          items.forEach((item, index) => {
            setTimeout(() => {
              item.classList.add('opacity-100', 'scale-100')
            }, index * 100)
          })
        }
      },
      { threshold: 0.1 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current)
      }
    }
  }, [])

  const galleryItems = [
    { id: '1', image: '/gallery-1.jpg', alt: 'Cozy café atmosphere' },
    { id: '2', image: '/gallery-2.jpg', alt: 'Latte art creation' },
    { id: '3', image: '/gallery-3.jpg', alt: 'Premium coffee beans' },
  ]

  return (
    <section id="gallery" className="w-full py-20 lg:py-32 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 tracking-tight">
            Gallery
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A glimpse into the Filter Kaapi Co. experience.
          </p>
        </div>

        {/* Gallery Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {galleryItems.map((item) => (
            <div
              key={item.id}
              data-gallery-item
              className="relative h-80 rounded-2xl overflow-hidden shadow-lg group cursor-pointer opacity-0 scale-95 transition-all duration-500"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
