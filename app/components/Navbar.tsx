'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [bagCount, setBagCount] = useState(0)
  const pathname = usePathname()

  useEffect(() => {
    const handleBagCountSync = (e: Event) => {
      const count = (e as CustomEvent).detail
      setBagCount(count)
    }

    window.addEventListener('update-bag-count', handleBagCountSync)
    return () => {
      window.removeEventListener('update-bag-count', handleBagCountSync)
    }
  }, [])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Our Menu', path: '/menu' },
    { name: 'Our Story', path: '/#story' },
    { name: 'Contact', path: '/contact' },
  ]

  const handleScrollToBooking = () => {
    setIsOpen(false)
    if (window.location.pathname !== '/') {
      window.location.href = '/#reserve'
    } else {
      document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    // ☕ LOCKED BLACK THEME: Stays solid black at all times with zero scroll transformations
    <nav className="fixed top-0 left-0 w-full z-50 text-white bg-neutral-950 border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.4)] h-20">
      <div className="max-w-7xl mx-auto h-full px-6 sm:px-12 flex items-center justify-between">
        
        {/* UNIQUE HANDCRAFTED LOGO: Abstract Editorial Geometric Seal */}
        <Link href="/" className="group flex items-center gap-3.5 focus:outline-none select-none">
          <div className="relative w-9 h-9 flex items-center justify-center border border-white/20 group-hover:border-accent-gold transition-colors duration-500 overflow-hidden shadow-2xs">
            <span className="absolute inset-x-0 top-1/2 h-[1px] bg-white/5 group-hover:bg-accent-gold/20 transition-colors" />
            <span className="absolute inset-y-0 left-1/2 w-[1px] bg-white/5 group-hover:bg-accent-gold/20 transition-colors" />
            <span className="font-serif text-xs font-bold text-accent-gold group-hover:text-white tracking-tighter transition-colors relative z-10">
              Æ
            </span>
          </div>
          <span className="font-serif text-base sm:text-lg tracking-[0.25em] uppercase font-bold text-white group-hover:text-accent-gold transition-colors duration-300">
            Café<span className="text-accent-gold font-normal">.</span>Aura
          </span>
        </Link>

        {/* Desktop Links with Animated Gold Underlines */}
        <div className="hidden md:flex items-center space-x-12 font-sans text-[11px] uppercase tracking-[0.25em] font-semibold text-white/70">
          {navLinks.map((link) => {
            const isActive = pathname === link.path
            return (
              <Link 
                key={link.name} 
                href={link.path} 
                className={`relative py-2 transition-colors duration-300 hover:text-white group ${
                  isActive ? 'text-white' : 'text-white/50'
                }`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 h-[1.5px] bg-accent-gold transition-all duration-300 ${
                  isActive ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            )
          })}
        </div>

        {/* Right Interactions Frame */}
        <div className="flex items-center gap-6">

          {/* Shopping Bag Trigger Link */}
          <button 
            onClick={() => window.dispatchEvent(new Event('open-bag'))}
            className="font-sans text-[11px] uppercase tracking-widest font-bold text-white/80 hover:text-accent-gold transition-colors cursor-pointer"
          >
            Bag 
            {bagCount > 0 && (
              <span className="ml-1.5 inline-flex items-center justify-center px-1.5 py-0.5 text-[9px] font-mono bg-accent-gold text-neutral-950 font-bold">
                {bagCount}
              </span>
            )}
          </button>

          {/* Desktop Reserve Table Trigger Button */}
          <div className="hidden md:block">
            <button 
              onClick={handleScrollToBooking}
              className="px-5 py-2.5 border border-white/40 text-white hover:bg-white hover:text-neutral-950 hover:border-white transition-all duration-500 text-[10px] uppercase tracking-[0.2em] font-bold rounded-none cursor-pointer shadow-2xs"
            >
              Reserve Table
            </button>
          </div>

          {/* Mobile Hamburger Layout Drawer Icon */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col justify-center items-center w-6 h-5 gap-1.5 focus:outline-none z-50 cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            <span className={`h-[1.5px] w-6 bg-white transition-all duration-300 origin-center ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`h-[1.5px] w-5 bg-white transition-all duration-200 self-end ${isOpen ? 'opacity-0 w-0' : ''}`} />
            <span className={`h-[1.5px] w-6 bg-white transition-all duration-300 origin-center ${isOpen ? '-rotate-45 -translate-y-[5px]' : ''}`} />
          </button>
        </div>

        {/* Fullscreen Mobile Menu Overlay Drawer */}
        <div className={`fixed inset-0 w-full h-screen bg-neutral-950 flex flex-col justify-between px-8 py-16 transition-all duration-500 ease-in-out md:hidden ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10 pointer-events-none'
        }`}>
          <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
          
          <div className="flex flex-col space-y-8 pt-16 relative z-10">
            <span className="text-[10px] uppercase tracking-[0.3em] text-accent-gold font-bold">Navigation</span>
            {navLinks.map((link) => {
              const isActive = pathname === link.path
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`font-serif text-3xl tracking-wide transition-colors ${
                    isActive ? 'text-accent-gold' : 'text-white/60'
                  }`}
                >
                  {link.name}
                </Link>
              )
            })}
            
            <button
              onClick={handleScrollToBooking}
              className="w-full mt-4 py-4 border border-white/20 text-white text-center uppercase tracking-widest text-[11px] font-bold hover:bg-white hover:text-neutral-950 transition-colors cursor-pointer"
            >
              Reserve Table
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
