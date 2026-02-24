'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { ArrowDown } from 'lucide-react'

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100')
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(element)
    return () => observer.unobserve(element)
  }, [])

  const scrollToMenu = () => {
    const menuElement = document.querySelector('#menu')
    if (menuElement) {
      menuElement.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/hero-cafe.jpg"
          alt="Filter Kaapi Co."
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div
        ref={containerRef}
        className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center text-white px-4 sm:px-6 lg:px-8 opacity-0 transition-opacity duration-1000"
      >
        <div className="space-y-6 max-w-3xl mx-auto">
          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-balance">
            Desi Coffee.
            <br />
            Cozy Moments.
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-white/90 leading-relaxed text-balance max-w-2xl mx-auto">
            Experience the perfect blend of authentic Indian coffee, chai, and warm hospitality.
            Every cup tells a story.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button
              onClick={scrollToMenu}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              View Menu
            </button>
            <button
              onClick={() => {
                const contactElement = document.querySelector('#contact')
                if (contactElement) {
                  contactElement.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="px-8 py-3 bg-white/20 text-white border-2 border-white rounded-lg font-semibold hover:bg-white/30 transition-all duration-200 backdrop-blur-sm"
            >
              Book a Table
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button
            onClick={scrollToMenu}
            className="flex flex-col items-center gap-2 text-white/90 hover:text-white transition-colors"
          >
            <span className="text-sm font-medium drop-shadow-md">Scroll</span>
            <ArrowDown size={24} className="drop-shadow-md" />
          </button>
        </div>
      </div>
    </section>
  )
}
