'use client'

import { useRef } from 'react'
import Image from 'next/image' // 🛠️ FIXED: Imported the required next/image component for local assets

const CAROUSEL_PRODUCTS = [
  {
    id: 1,
    title: 'Single-Origin Box',
    tag: 'Limited Release',
    price: '$32.00',
    stat: 'Notes: Jasmine & Bergamot',
    // 📁 FIXED: Points directly to your local public/images folder asset paths
    imgSrc: '/images/single origin origin box.jpg' 
  },
  {
    id: 2,
    title: 'Cold Brew Infusion Set',
    tag: 'Slow Bar Kit',
    price: '$45.00',
    stat: 'Includes: Kyoto Mesh Filter',
    imgSrc: '/images/Cold Brew Infusion Set.jpg' 
  },
  {
    id: 3,
    title: 'Aura Artisan Kettle',
    tag: 'Custom Brass Hardware',
    price: '$120.00',
    stat: 'Precision: 0.1mm Gooseneck',
    imgSrc: '/images/Aura Artisan Kettle.jpg' 
  },
  {
    id: 4,
    title: 'Ceramic Extraction Set',
    tag: 'Hand-Thrown Clay',
    price: '$58.00',
    stat: 'Material: Volcanic Ash Glaze',
    imgSrc: '/images/ceramic extraction set.jpg' 
  }
]

export default function ProductCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current
      const scrollAmount = clientWidth * 0.75
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section className="bg-cream text-espresso py-20 md:py-28 border-t border-espresso/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 space-y-12">
        
        {/* Carousel Headers */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-accent-gold font-bold block">
              Curated Goods
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight">
              Signature Objects
            </h2>
          </div>
          
          {/* Arrow Buttons */}
          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button 
              onClick={() => handleScroll('left')}
              className="w-10 h-10 border border-espresso/20 hover:border-espresso flex items-center justify-center text-sm transition-colors duration-300 cursor-pointer"
              aria-label="Scroll left"
            >
              ←
            </button>
            <button 
              onClick={() => handleScroll('right')}
              className="w-10 h-10 border border-espresso/20 hover:border-espresso flex items-center justify-center text-sm transition-colors duration-300 cursor-pointer"
              aria-label="Scroll right"
            >
              →
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Track */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory pb-6 pt-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {CAROUSEL_PRODUCTS.map((product) => (
            <div 
              key={product.id}
              className="min-w-[80%] sm:min-w-[45%] lg:min-w-[31%] snap-start group flex flex-col justify-between aspect-[3/4] p-8 border border-espresso/5 shadow-lg relative overflow-hidden transition-all duration-500 hover:-translate-y-1 bg-espresso"
            >
              {/* 🛠️ NEW: Premium Next.js background image alignment wrapper layer */}
              <div className="absolute inset-0 z-0">
                <Image 
                  src={product.imgSrc} 
                  alt={product.title}
                  fill
                  sizes="(max-w-7xl) 100vw, 33vw"
                  className="object-cover opacity-40 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700 ease-out grayscale-[20%] group-hover:grayscale-0"
                />
                {/* Dark gradient mapping to make sure white overlay texts remain legible */}
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/40 to-black/20 pointer-events-none" />
              </div>

              {/* Geometric Grid Texture Background Overlay */}
              <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#FDFBF7_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none z-10" />
              
              {/* Product Top Metadata Banner */}
              <div className="relative z-20 flex items-start justify-between gap-4">
                <span className="text-[9px] uppercase tracking-[0.2em] font-bold px-2 py-0.5 border border-white/20 bg-black/10 backdrop-blur-xs text-cream">
                  {product.tag}
                </span>
                <span className="font-sans text-xs sm:text-sm font-semibold tracking-wider text-accent-gold">
                  {product.price}
                </span>
              </div>

              {/* Product Bottom Title Card Area */}
              <div className="relative z-20 space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl sm:text-2xl font-medium tracking-wide leading-tight text-cream">
                    {product.title}
                  </h3>
                  <p className="font-sans text-[10px] text-latte uppercase tracking-wider opacity-90">
                    {product.stat}
                  </p>
                </div>
                
                {/* Interactive Action Accordion Button */}
                <div className="pt-2 border-t border-white/10 flex justify-between items-center opacity-70 group-hover:opacity-100 transition-opacity duration-300 text-cream">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">
                    Acquire Object
                  </span>
                  <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
