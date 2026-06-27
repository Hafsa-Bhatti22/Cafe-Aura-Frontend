'use client'

import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-espresso text-cream/80 font-sans text-xs tracking-wider border-t border-white/5 py-12 md:py-20 px-6 sm:px-12 lg:px-24">

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6">

        {/* Column 1: Brand & Philosophy */}
        <div className="md:col-span-1 space-y-4 text-center md:text-left">
          <h3 className="font-serif text-xl tracking-widest text-[#FDFBF7] uppercase font-bold">
            Café<span className="text-[#C5A880]">.</span>Aura
          </h3>
          <p className="text-stone-400 leading-relaxed max-w-xs mx-auto md:mx-0">
            A sanctuary dedicated to the precise craft, delicate profiles, and slow culture of artisan roasting.
          </p>
        </div>

        {/* Column 2: Hours of Operation */}
        <div className="text-center md:text-left space-y-3">
          <h4 className="text-[#C5A880] uppercase font-semibold tracking-[0.2em] text-[10px]">Hours</h4>
          <ul className="space-y-1.5 text-stone-300">
            <li>Mon — Fri: 7am — 6pm</li>
            <li>Sat — Sun: 8am — 8pm</li>
          </ul>
        </div>

        {/* Column 3: Quick Navigation */}
        <div className="text-center md:text-left space-y-3">
          <h4 className="text-accent-gold uppercase font-semibold tracking-[0.2em] text-[10px]">Explore</h4>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-accent-gold transition-colors">Home</Link></li>
            <li><Link href="/menu" className="hover:text-accent-gold transition-colors">Our Menu</Link></li>
            <li><Link href="/contact" className="hover:text-accent-gold transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact details */}
        <div className="text-center md:text-left space-y-3">
          <h4 className="text-[#C5A880] uppercase font-semibold tracking-[0.2em] text-[10px]">Location</h4>
          <p className="text-stone-300 leading-relaxed">
            124 Aesthetic Lane<br />
            Downtown Coffee District
          </p>
        </div>

      </div>

      {/* Bottom Copyright line */}
      <div className="max-w-7xl mx-auto border-t border-white/5 mt-12 md:mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
        <p>© {currentYear} Café Aura. All rights reserved.</p>
        <p className="font-serif italic tracking-normal text-stone-400">Handcrafted with intention.</p>
      </div>
    </footer>
  )
}
