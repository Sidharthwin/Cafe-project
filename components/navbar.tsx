'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Coffee, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Menu', href: '/menu' },
    { label: 'About', href: '/about' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
  ]

  // We define a dark theme (for top of Home) and a light theme (scrolled or other pages)
  const isLight = !isHome || isScrolled

  return (
    <div className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav
        className={cn(
          'pointer-events-auto flex items-center justify-between p-1.5 rounded-full transition-all duration-500 ease-out border shadow-2xl',
          isLight
            ? 'w-full max-w-4xl bg-white/70 backdrop-blur-3xl border-white/60 shadow-black/5'
            : 'w-full max-w-5xl bg-black/20 backdrop-blur-2xl border-white/10 shadow-black/20 text-white'
        )}
      >
        {/* Brand / Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 pl-3 pr-2 py-2 group mr-auto hover:opacity-80 transition-opacity"
        >
          <div className={cn(
            "p-1.5 rounded-full flex items-center justify-center transition-all duration-300",
            isLight ? "bg-primary text-primary-foreground" : "bg-white text-black"
          )}>
            <Coffee className="w-4 h-4" />
          </div>
          <span className={cn(
            "font-black tracking-tight text-lg hidden sm:block",
            isLight ? "text-slate-900" : "text-white"
          )}>
            Filter Kaapi
          </span>
        </Link>

        {/* Desktop Segemented Links */}
        <div className={cn(
          "hidden md:flex items-center p-1 rounded-full border transition-all duration-500 absolute left-1/2 -translate-x-1/2",
          isLight
            ? "bg-slate-100/50 border-black/5 shadow-inner"
            : "bg-black/30 border-white/10"
        )}>
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-4 py-1.5 text-sm font-semibold rounded-full transition-all duration-300",
                  isActive
                    ? isLight
                      ? "bg-white text-slate-900 shadow-sm ring-1 ring-black/5 scale-100"
                      : "bg-white text-black border-transparent shadow-[0_0_15px_rgba(255,255,255,0.3)] scale-100"
                    : isLight
                      ? "text-slate-500 hover:text-slate-900 hover:bg-black/5 scale-95"
                      : "text-white/70 hover:text-white hover:bg-white/10 scale-95"
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex ml-auto pl-2 pr-1">
          <Link
            href="/contact"
            className={cn(
              "px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-1",
              isLight
                ? "bg-slate-900 text-white hover:bg-black shadow-md shadow-slate-900/20"
                : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/30"
            )}
          >
            Book Table
            <ChevronRight className="w-4 h-4 opacity-70" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn(
            "md:hidden p-2.5 rounded-full transition-transform active:scale-90 ml-auto focus:outline-none",
            isLight
              ? "bg-slate-100 hover:bg-slate-200 text-slate-900"
              : "bg-white/20 hover:bg-white/30 text-white"
          )}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Slick iOS-style Mobile Menu */}
      {isOpen && (
        <div className={cn(
          "pointer-events-auto absolute top-[calc(100%+8px)] left-4 right-4 rounded-3xl p-2 shadow-2xl md:hidden transform origin-top animate-in slide-in-from-top-4 fade-in duration-300 border",
          isLight ? "bg-white/95 backdrop-blur-xl border-black/5" : "bg-black/95 backdrop-blur-xl border-white/10 text-white"
        )}>
          <div className="flex flex-col p-2 space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "px-4 py-3 rounded-2xl text-base outline-none font-bold transition-all flex items-center justify-between",
                    isActive
                      ? isLight ? "bg-slate-100 text-slate-900" : "bg-white/20 text-white"
                      : isLight ? "text-slate-600 hover:bg-slate-50" : "text-white/70 hover:bg-white/10"
                  )}
                >
                  {link.label}
                  {isActive && <ChevronRight className="w-5 h-5 opacity-50" />}
                </Link>
              )
            })}
            <div className="pt-2 mt-2 border-t border-border/50">
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className={cn(
                  "w-full py-4 mt-2 flex justify-center items-center gap-2 rounded-2xl font-bold transition-all shadow-md active:scale-95",
                  isLight ? "bg-slate-900 text-white" : "bg-primary text-primary-foreground"
                )}
              >
                Book a Table
                <ChevronRight className="w-5 h-5 opacity-70" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
