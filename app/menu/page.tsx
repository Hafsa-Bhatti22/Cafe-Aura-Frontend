'use client'

import Image from 'next/image'
import { useState } from 'react'

const MENU_CATEGORIES = ['All', 'Espresso', 'Slow Bar', 'Botanical Tea', 'Pastry']

const MENU_ITEMS = [
  {
    id: 1,
    name: 'Aura Gold Latte',
    category: 'Espresso',
    price: '$8.50',
    image: '/images/Aura Gold Latte.jpg', 
    description: 'Double espresso pulled over hot milk infused with organic honey, lavender blossom essence, and finished with real 24k gold leaf flakes.',
  },
  {
    id: 2,
    name: 'Kyoto Cold Drip',
    category: 'Slow Bar',
    price: '$9.00',
    image: '/images/Kyoto Cold Drip.jpg',
    description: 'Single-origin Ethiopian beans slowly extracted drop-by-drop through an ice tower for 12 hours. Bright citrus notes with a tea-like clarity.',
  },
  {
    id: 4,
    name: 'Rose-Infused Matcha Latte',
    category: 'Botanical Tea',
    price: '$7.50',
    image: '/images/Rose-Infused Matcha Latte.jpg',
    description: 'Ceremonial stone-ground Uji matcha whisked gently with creamy oat milk and a delicate wash of culinary crimson rose water.',
  },
  {
    id: 3,
    name: 'Velvet Flat White',
    category: 'Espresso',
    price: '$6.50',
    image: '/images/Velvet Flat White.jpg',
    description: 'Ristretto shots paired with tightly micro-foamed milk to create a velvety texture that highlights deep dark chocolate flavor profiles.',
  },
  {
    id: 5,
    name: 'Smoked Sea Salt Croissant',
    category: 'Pastry',
    price: '$6.00',
    image: '/images/Smoked Sea Salt Croissant.jpg',
    description: 'Flaky 81-layer French pastry laminated with grass-fed butter, lightly torched and dusted with hand-harvested flaky smoked sea salt.',
  },
    {
    id: 6,
    name: 'Cardamom Espresso Tonic',
    category: 'Espresso',
    price: '$8.00',
    image: '/images/Cardamom Espresso Tonic.jpg', // 🛠️ FIXED: Updated to matching web-safe file path
    description: 'Chilled artisanal tonic water combined with cold espresso, crushed cardamom pods, and a fresh expression of orange peel essence.',
  },

]

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredItems = activeCategory === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory)

  return (
    <main className="min-h-screen bg-cream text-espresso px-6 sm:px-12 lg:px-24 py-24 md:py-32 transition-colors duration-500">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Editorial Page Header */}
        <div className="text-center space-y-4 max-w-xl mx-auto hash-fade-up fade-up-load">
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent-gold font-bold block">
            The Journal
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
            Our Offerings
          </h1>
          <div className="h-[1px] w-12 bg-accent-gold mx-auto my-4" />
          <p className="font-sans text-xs sm:text-sm text-stone-500 dark:text-stone-400 leading-relaxed uppercase tracking-wider">
            A carefully curated selection of single-origin extracts, architectural bakes, and botanical infusions.
          </p>
        </div>

        {/* Minimalist Tab Navigation Bar */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border-b border-espresso/5 pb-4 max-w-2xl mx-auto fade-up-load delay-1">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`font-sans text-[11px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 relative py-2 cursor-pointer ${
                activeCategory === category ? 'text-espresso' : 'text-stone-400 hover:text-espresso'
              }`}
            >
              {category}
              {activeCategory === category && (
                <span className="absolute bottom-[-5px] left-0 w-full h-[1.5px] bg-accent-gold" />
              )}
            </button>
          ))}
        </div>

        {/* Product List Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 pt-8 fade-up-load delay-2">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              // ☕ FIXED: Added a premium light-brown latte tint to the base card container
              className="group flex flex-col justify-between border border-espresso/5 bg-[#E6D5C3]/40 dark:bg-white/5 p-5 transition-all duration-500 shadow-sm hover:shadow-[0_20px_50px_rgba(26,15,10,0.08)] hover:bg-[#E6D5C3]/70"
            >
              <div className="space-y-4">
                {/* Aspect-Ratio Locked Image Box Container */}
                <div className="overflow-hidden relative aspect-[4/3] w-full border border-espresso/5 shadow-xs bg-espresso/5">
                  <Image 
                    src={item.image} 
                    alt={item.name}
                    fill
                    sizes="(max-w-7xl) 33vw, 100vw"
                    className="object-cover grayscale-[10%] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                    priority={item.id <= 3} 
                  />
                  <div className="absolute inset-0 bg-espresso/5 mix-blend-multiply opacity-100 group-hover:opacity-0 transition-opacity duration-500" />
                </div>

                <div className="space-y-2 px-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-lg font-medium tracking-wide text-espresso transition-colors duration-300">
                      {item.name}
                    </h3>
                    <span className="font-sans text-xs sm:text-sm font-bold tracking-wider text-espresso">
                      {item.price}
                    </span>
                  </div>
                  
                  <span className="inline-block text-[9px] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 font-bold bg-espresso/10 px-2 py-0.5 rounded-none">
                    {item.category}
                  </span>

                  <p className="font-sans text-xs text-stone-700 dark:text-stone-300 leading-relaxed font-normal pt-1">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Order Button Container */}
              <div className="pt-6 px-1 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                <button 
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent('add-to-cart', { detail: item }))
                  }}
                  className="w-full text-center text-[10px] uppercase tracking-[0.2em] font-bold text-cream bg-espresso hover:bg-white hover:text-espresso transition-all duration-500 py-3.5 cursor-pointer rounded-none shadow-sm"
                >
                  Order Curated Extract
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State Handler */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 font-serif italic text-stone-400 text-lg">
            New seasonal formulations coming soon...
          </div>
        )}

      </div>
    </main>
  )
}
