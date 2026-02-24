'use client'

import { useEffect, useRef } from 'react'
import { MapPin, Clock, Phone, Instagram, Facebook, Twitter } from 'lucide-react'

export function CTASection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'scale-100')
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
    <section id="contact" className="w-full py-20 lg:py-32 bg-primary">
      <div
        ref={containerRef}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 opacity-0 scale-95 transition-all duration-700"
      >
        <div className="space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-primary-foreground tracking-tight">
            Visit Us Today
          </h2>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed">
            Experience the Filter Kaapi Co. difference. Reserve your table or stop by anytime.
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
          {/* Location */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 space-y-3">
            <MapPin className="w-8 h-8 text-primary-foreground mx-auto" />
            <div>
              <p className="font-semibold text-primary-foreground">Location</p>
              <p className="text-primary-foreground/80">123 Coffee Lane</p>
              <p className="text-primary-foreground/80">Artisan City, CA 90210</p>
            </div>
          </div>

          {/* Hours */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 space-y-3">
            <Clock className="w-8 h-8 text-primary-foreground mx-auto" />
            <div>
              <p className="font-semibold text-primary-foreground">Hours</p>
              <p className="text-primary-foreground/80">Mon-Fri: 6am - 8pm</p>
              <p className="text-primary-foreground/80">Sat-Sun: 7am - 9pm</p>
            </div>
          </div>

          {/* Contact */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 space-y-3">
            <Phone className="w-8 h-8 text-primary-foreground mx-auto" />
            <div>
              <p className="font-semibold text-primary-foreground">Contact</p>
              <p className="text-primary-foreground/80">(555) 123-4567</p>
              <p className="text-primary-foreground/80">hello@filterkaapico.in</p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <button className="px-8 py-4 bg-white text-primary font-semibold rounded-lg hover:bg-primary-foreground transition-colors duration-200 shadow-lg hover:shadow-xl">
          Get Directions
        </button>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground/80 py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-primary-foreground">
              Filter Kaapi Co.
            </h3>
            <p className="text-sm leading-relaxed">
              Authentic Indian coffee for cozy moments. Premium artisan cafe dedicated to quality.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#" className="hover:text-primary-foreground transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-primary-foreground transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-primary-foreground transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-primary-foreground">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#menu" className="hover:text-primary-foreground transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-primary-foreground transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-primary-foreground transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary-foreground transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="font-semibold text-primary-foreground">Opening Hours</h4>
            <ul className="space-y-2 text-sm">
              <li>Monday - Friday: 6am - 8pm</li>
              <li>Saturday: 7am - 9pm</li>
              <li>Sunday: 7am - 9pm</li>
              <li>Closed Holidays</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-semibold text-primary-foreground">Newsletter</h4>
            <p className="text-sm">Subscribe to get special offers and updates.</p>
            <form className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-2 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors duration-200"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20" />

        {/* Bottom */}
        <div className="mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-primary-foreground/70">
          <p>&copy; 2025 Filter Kaapi Co. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary-foreground transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
