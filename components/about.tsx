'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { Coffee, Leaf, Users, Wifi } from 'lucide-react'

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-x-0')
        }
      },
      { threshold: 0.2 }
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
    <section id="about" className="w-full py-20 lg:py-32 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Image */}
          <div
            ref={containerRef}
            className="relative h-96 lg:h-full min-h-96 rounded-2xl overflow-hidden shadow-xl opacity-0 -translate-x-8 transition-all duration-700"
          >
            <Image
              src="/about-cafe.jpg"
              alt="Filter Kaapi Story"
              fill
              className="object-cover"
            />
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
                Our Story
              </h2>
              <div className="w-12 h-1 bg-primary rounded-full" />
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Filter Kaapi Co. was born from a simple passion: to create a sanctuary where people
              can escape, connect, and savor authentic Indian coffee. Founded in 2015, we've
              dedicated ourselves to sourcing the finest beans from estates across South India.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Every espresso shot, every pour-over, every conversation in our space is crafted
              with intention. We believe coffee is more than a beverage—it's an experience,
              a moment to pause and appreciate the finer things in life.
            </p>

            <button className="mt-8 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-200">
              Learn More
            </button>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="space-y-12">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 tracking-tight">
              Why Choose Filter Kaapi Co.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Experience the difference that passion and quality craftsmanship make.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Coffee,
                title: 'Fresh Beans',
                description: 'Roasted daily using premium beans from ethical, sustainable sources.',
              },
              {
                icon: Users,
                title: 'Artisan Crafted',
                description: 'Every drink is prepared by skilled baristas who care about your experience.',
              },
              {
                icon: Leaf,
                title: 'Cozy Atmosphere',
                description: 'A warm, inviting space designed for connection and comfort.',
              },
              {
                icon: Wifi,
                title: 'Free WiFi',
                description: 'Perfect for work, study, or simply unwinding with a great book.',
              },
            ].map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="group p-6 bg-white rounded-xl shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 text-center space-y-4"
                >
                  <div className="flex justify-center">
                    <div className="p-3 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors duration-200">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
