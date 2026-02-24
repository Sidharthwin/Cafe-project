'use client'

import { HeroSection } from '@/components/hero'
import { MenuSection } from '@/components/menu'
import { TestimonialsSection } from '@/components/testimonials'
import { Coffee, Wifi, Leaf, HeartHandshake, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function Home() {
  const features = [
    {
      icon: <Coffee className="w-6 h-6" />,
      title: "Authentic Roasts",
      description: "Sourced directly from South Indian estates."
    },
    {
      icon: <Leaf className="w-6 h-6" />,
      title: "100% Organic",
      description: "Chemical-free brewing process."
    },
    {
      icon: <Wifi className="w-6 h-6" />,
      title: "Free Wi-Fi",
      description: "Work or relax with high-speed internet."
    },
    {
      icon: <HeartHandshake className="w-6 h-6" />,
      title: "Community Venue",
      description: "Regular events and local gatherings."
    }
  ]

  return (
    <main className="min-h-screen w-full">
      <HeroSection />

      {/* Features Banner */}
      <section className="py-12 bg-primary/5 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="flex flex-col items-center text-center gap-3">
                <div className="p-4 bg-primary/10 text-primary rounded-2xl shrink-0">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1 text-lg">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Highlight */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 relative lg:pr-8">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10 w-full sm:w-[90%] mx-auto lg:mr-auto lg:ml-0">
                <img src="/about-cafe.jpg" alt="Filter Kaapi Co. Cafe Interior" className="w-full h-full object-cover rounded-3xl" />
              </div>
              {/* Decorative background element offset */}
              <div className="hidden sm:block absolute -bottom-6 right-0 lg:-right-6 w-[90%] h-full border-4 border-primary/20 rounded-3xl z-0" />
            </div>

            <div className="lg:w-1/2 space-y-6 text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight leading-tight">
                More Than Just A Cup Of Coffee. <span className="text-primary italic">It's A Tradition.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Filter Kaapi Co. was born out of a profound love for the rich, aromatic traditions of South Indian coffee culture. We believe in preserving the authentic brewing methods while offering a modern, comfortable space for our community to connect.
              </p>
              <div className="pt-6">
                <Link href="/about" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors duration-300 shadow-md group">
                  Read Our Full Story
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MenuSection />

      {/* Newsletter Section */}
      <section className="py-24 bg-muted/30 relative overflow-hidden">
        {/* Abstract background blobs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 z-0" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 z-0" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-5xl font-bold text-foreground mb-6">Join the Filter Kaapi Club</h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Subscribe to our newsletter for exclusive offers, updates on seasonal brews, and invitations to our local community events.
          </p>
          <form className="flex flex-col sm:flex-row max-w-lg mx-auto gap-4" onSubmit={e => e.preventDefault()}>
            <Input
              type="email"
              placeholder="Enter your email address..."
              className="bg-background/80 backdrop-blur-sm h-14 text-base rounded-xl border-border/50 shadow-sm focus-visible:ring-primary/40 focus-visible:ring-offset-2 z-10"
              required
            />
            <Button type="button" className="h-14 px-10 rounded-xl text-base shadow-md font-medium shrink-0 hover:-translate-y-1 transition-transform duration-300 z-10">
              Subscribe
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-6 uppercase tracking-wider font-medium">No spam, just good vibes and great coffee.</p>
        </div>
      </section>

      <TestimonialsSection />
    </main>
  )
}
