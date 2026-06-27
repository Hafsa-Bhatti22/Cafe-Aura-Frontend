'use client'

import Image from 'next/image'

export default function AnimatedHero() {
  return (
    <section className="relative min-h-[calc(100vh-6rem)] bg-cream flex items-center overflow-hidden px-6 sm:px-12 lg:px-24 py-16 text-espresso transition-colors duration-500">
      {/* Absolute Decorative Background Blur Orbs */}
      <div className="absolute top-10 right-[-5%] w-[600px] h-[600px] rounded-full bg-latte/25 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-accent-gold/10 blur-3xl pointer-events-none" />

      {/* Main Container Responsive Layout Grid */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Grid Column: Editorial Typography Fields */}
        <div className="lg:col-span-6 space-y-6 md:space-y-8 text-center lg:text-left order-2 lg:order-1 max-w-xl mx-auto lg:mx-0">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-espresso/15 rounded-none text-[9px] uppercase tracking-[0.25em] font-bold text-stone-500 bg-white/10 dark:bg-black/20 backdrop-blur-sm shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-gold animate-pulse" />
            Artisanal Roastery & Café
          </div>
          
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.12] font-semibold tracking-tight">
            Sip the art of <br />
            <span className="text-accent-gold italic font-normal">slow brewing.</span>
          </h1>
          
          <p className="font-sans text-xs sm:text-sm text-stone-500 dark:text-stone-400 leading-relaxed max-w-md mx-auto lg:mx-0 font-normal">
            Every bean is sustainably harvested, meticulously micro-roasted, and precisely extracted into your cup. Experience unmatched, deliberate espresso quality daily.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <button 
              onClick={() => document.getElementById('offerings-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-8 py-4 bg-espresso text-cream hover:bg-accent-gold hover:text-espresso transition-all duration-500 text-[10px] uppercase tracking-[0.25em] font-bold shadow-md cursor-pointer rounded-none"
            >
              Explore Our Menu
            </button>
            <button 
              onClick={() => document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-8 py-4 border border-espresso/80 text-espresso hover:bg-espresso hover:text-cream transition-all duration-500 text-[10px] uppercase tracking-[0.25em] font-bold shadow-2xs cursor-pointer rounded-none"
            >
              Visit Our Shop
            </button>
          </div>
        </div>

        {/* Right Grid Column: Elegant Image Frame Canvas with Premium Shadow Boxing */}
        <div className="lg:col-span-6 order-1 lg:order-2 w-full flex justify-center">
          <div className="relative w-full aspect-[4/5] max-w-md lg:max-w-none group">
            
            {/* 1. THE BOX SHADOW LAYER */}
            <div className="absolute top-4 left-4 inset-0 bg-latte/30 border border-espresso/10 transition-transform duration-700 ease-out group-hover:translate-x-3 group-hover:translate-y-3 pointer-events-none" />
            
            {/* 2. THE MAIN ARTWORK CANVAS MASK */}
            <div className="relative w-full h-full border border-espresso/15 bg-espresso flex flex-col items-center justify-center shadow-[0_25px_60px_-15px_rgba(26,15,10,0.25)] transition-transform duration-700 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1 overflow-hidden">
              
              <Image 
                src="/images/hero-image.jpg" 
                alt="Artisan specialty coffee preparation"
                fill
                priority
                sizes="(max-w-7xl) 100vw, 50vw"
                className="object-cover transform scale-100 grayscale-[15%] dark:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out opacity-80 group-hover:opacity-95"
              />

              {/* Sophisticated Darkener Overlay for deep editorial contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none z-10" />

              {/* Fine geometric radial grid line texture graphic overlay */}
              <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(var(--foreground)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none z-10" />
              
              {/* Architectural Content Lines inside the Graphic Frame (🛠️ FIXED: REMOVED THE COFFEE CUP ICON CONTAINER) */}
              <div className="relative z-20 space-y-4 pointer-events-none">
                <div className="space-y-1.5">
                  <h3 className="font-serif text-2xl tracking-[0.2em] uppercase font-medium text-cream drop-shadow-xs">CAFÉ AURA</h3>
                  <div className="h-[1px] w-8 bg-accent-gold mx-auto opacity-70" />
                </div>
                <p className="font-sans text-[9px] tracking-[0.25em] text-latte uppercase max-w-[200px] mx-auto font-bold opacity-90 pt-1">
                  Premium Visual Experience
                </p>
              </div>

              {/* Sub-border corner decorative fine alignment markings */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-white/40 pointer-events-none z-20" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-white/40 pointer-events-none z-20" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-white/40 pointer-events-none z-20" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-white/40 pointer-events-none z-20" />
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
