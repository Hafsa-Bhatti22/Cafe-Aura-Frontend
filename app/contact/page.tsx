'use client'

import { useState } from 'react'

const LOCATIONS = [
  {
    id: 1,
    neighborhood: 'Downtown Salon',
    address: '124 Aesthetic Lane, District 4',
    phone: '+1 (555) 234-AURA',
    hours: 'Mon — Sun: 7am — 6pm',
    coordinates: 'lat: 40.7128, lng: -74.0060',
    // FIXED: Uses complete, static Tailwind CSS v4 class utility tokens
    mapAccent: 'bg-gradient-to-br from-[#1A0F0A] to-[#2D1B14]'
  },
  {
    id: 2,
    neighborhood: 'The Roastery Yards',
    address: '890 Artisan Wharf, Pier 11',
    phone: '+1 (555) 897-AURA',
    hours: 'Thu — Sun: 8am — 8pm',
    coordinates: 'lat: 40.7484, lng: -73.9857',
    // FIXED: Uses complete, static Tailwind CSS v4 class utility tokens
    mapAccent: 'bg-gradient-to-br from-[#2A1E17] to-[#3A2A20]'
  }
]

export default function ContactPage() {
  const [activeVenue, setActiveVenue] = useState(LOCATIONS[0])

  return (
    <main className="min-h-screen bg-cream text-espresso px-6 sm:px-12 lg:px-24 py-16 md:py-24">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Typography Title */}
        <div className="text-center space-y-4 max-w-xl mx-auto">
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent-gold font-bold block">
            Physical Sanctuaries
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
            Find Our Spaces
          </h1>
          <div className="h-[1px] w-12 bg-accent-gold mx-auto my-4" />
          <p className="font-sans text-xs sm:text-sm text-stone-500 leading-relaxed uppercase tracking-wider">
            Explore our architectural brewing environments and small-batch roasting headquarters.
          </p>
        </div>

        {/* Dual Column Dynamic Grid Framework */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch pt-6">
          
          {/* Left Column: Architectural Selection Toggle Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-center">
            {LOCATIONS.map((venue) => {
              const isSelected = activeVenue.id === venue.id
              return (
                <div 
                  key={venue.id}
                  onClick={() => setActiveVenue(venue)}
                  className={`border p-8 transition-all duration-500 cursor-pointer relative group rounded-none flex flex-col justify-between ${
                    isSelected 
                      ? 'border-espresso bg-white shadow-xl translate-x-1' 
                      : 'border-espresso/10 bg-transparent hover:border-espresso/40 shadow-sm'
                  }`}
                >
                  {/* Selected Indicator Bar */}
                  <span className={`absolute top-0 left-0 w-[4px] h-full bg-accent-gold transition-transform duration-300 ${
                    isSelected ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-50'
                  }`} />
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-baseline gap-4">
                      <h3 className="font-serif text-xl font-medium tracking-wide">
                        {venue.neighborhood}
                      </h3>
                      <span className="font-sans text-[9px] tracking-widest text-stone-400 uppercase font-bold">
                        {venue.id === 1 ? 'Active Flagship' : 'Roastery Lab'}
                      </span>
                    </div>

                    <div className="space-y-1.5 font-sans text-xs text-stone-600 leading-relaxed">
                      <p className="text-espresso font-medium">{venue.address}</p>
                      <p>{venue.hours}</p>
                      <p className="text-stone-400 text-[11px]">{venue.phone}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-espresso/5 mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.15em] font-semibold text-stone-400 group-hover:text-espresso transition-colors">
                    <span>Inspect Topography</span>
                    <span className="text-accent-gold">{isSelected ? '● View Map' : '○ Select'}</span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Right Column: Abstract Minimalist CSS Map Projection Anchor */}
          <div className="lg:col-span-7 flex items-center justify-center">
            {/* FIXED: Uses clean string concatenation for flawless Tailwind v4 compiler mapping */}
            <div className={`w-full aspect-[4/3] p-10 border border-espresso/15 shadow-2xl relative overflow-hidden transition-all duration-700 flex flex-col justify-between text-cream ${activeVenue.mapAccent}`}>
              
              {/* Fine Map Coordinate Crosshair Lines */}
              <div className="absolute top-1/3 left-0 w-full h-[1px] bg-cream/10 border-dashed border-t" />
              <div className="absolute top-0 left-2/3 w-[1px] h-full bg-cream/10 border-dashed border-l" />
              <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#FDFBF7_1px,transparent_1px),linear-gradient(to_bottom,#FDFBF7_1px,transparent_1px)] [background-size:20px_20px]" />

              {/* Dynamic Coordinate Blueprint Tag */}
              <div className="relative z-10 flex justify-between items-center text-[9px] font-mono tracking-widest text-latte uppercase">
                <span>Map Projection Alpha</span>
                <span className="bg-cream/10 px-2 py-0.5 backdrop-blur-md text-accent-gold">{activeVenue.coordinates}</span>
              </div>

              {/* Central Abstract Interactive Radar Pointer */}
              <div className="relative z-10 self-center flex flex-col items-center gap-4 py-8">
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <span className="absolute inset-0 rounded-full bg-accent-gold/30 animate-ping" />
                  <span className="absolute w-6 h-6 rounded-full bg-accent-gold/40 animate-pulse" />
                  <span className="w-3 h-3 rounded-full bg-cream shadow-md relative z-10" />
                </div>
                <div className="text-center space-y-1">
                  <h4 className="font-serif text-lg tracking-wide font-medium text-cream">{activeVenue.neighborhood}</h4>
                  <p className="font-sans text-[10px] tracking-widest text-latte uppercase font-light">Sanctuary Lock Established</p>
                </div>
              </div>

              {/* External Mapping Launch Triggers */}
              <div className="relative z-10 pt-4 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-widest text-latte">
                <span className="font-serif italic tracking-normal text-stone-400">Scale: Micro-Lot Domain</span>
                <button className="px-5 py-2 bg-cream text-espresso hover:bg-accent-gold hover:text-cream transition-all duration-300 font-semibold text-[9px] cursor-pointer">
                  Launch Navigation API →
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </main>
  )
}
