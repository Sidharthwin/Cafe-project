'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'

interface MenuItem {
  id: string
  title: string
  description: string
  price: number
  image: string
}

const menuItems: MenuItem[] = [
  {
    id: '1',
    title: 'Authentic Filter Kaapi',
    description: 'Rich, bold, and perfectly extracted. Our signature South Indian drip pulled to perfection.',
    price: 120,
    image: '/espresso.jpg',
  },
  {
    id: '2',
    title: 'Kadak Masala Chai',
    description: 'Aromatic spices slow-boiled with premium Assam tea leaves. A moment of pure bliss in every sip.',
    price: 150,
    image: '/latte.jpg',
  },
  {
    id: '3',
    title: 'Iced Kaapi',
    description: 'Smooth, refreshing, and naturally sweet. Traditional strong brew served chilled.',
    price: 180,
    image: '/cold-brew.jpg',
  },
]

export function MenuSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll('[data-card]')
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
    <section
      id="menu"
      className="w-full py-20 lg:py-32 bg-background"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 tracking-tight">
            Featured Menu
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Handcrafted coffee selections using only the finest beans from around the world.
          </p>
        </div>

        {/* Menu Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {menuItems.map((item) => (
            <Card
              key={item.id}
              data-card
              className="overflow-hidden group cursor-pointer opacity-0 translate-y-8 transition-all duration-500 hover:shadow-lg hover:scale-105"
            >
              <div className="relative h-64 w-full overflow-hidden bg-muted">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <CardContent className="p-6">
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-2xl font-bold text-primary">
                      ₹{item.price.toFixed(0)}
                    </span>
                    <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors duration-200">
                      Order
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View Full Menu Button */}
        <div className="text-center mt-12">
          <a href="/menu" className="inline-block px-8 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-primary-foreground transition-all duration-200">
            View Full Menu
          </a>
        </div>
      </div>
    </section>
  )
}
