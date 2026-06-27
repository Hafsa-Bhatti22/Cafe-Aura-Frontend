'use client'

import { useState } from 'react'

const STORY_CHAPTERS = [
  {
    id: 'origin',
    tag: 'Chapter I',
    title: 'The Volcanic Genesis',
    quote: '"We do not rush the bean; we honor its history."',
    text1: 'Café Aura began with a singular, quiet ambition: to detach coffee from modern haste. Our story starts at high-altitude volcanic estates across East Africa and Central America, where micro-lots are nurtured in rich, shaded soil.',
    text2: 'We select small-scale farmers who hand-pick each coffee cherry at the absolute peak of sugar concentration, treating agriculture as an archival art form passed down through generations.',
    metaLeft: 'Micro-Lot Sourcing',
    metaRight: 'Batch No. 042'
  },
  {
    id: 'philosophy',
    tag: 'Chapter II',
    title: 'The Roasting Alchemy',
    quote: '"Precision chemistry meets slow thermal patience."',
    text1: 'Inside our micro-roastery, we listen to the bean. We ignore commercial industrial timers and instead rely on thermal crack analysis, air moisture ratios, and human sensory experience.',
    text2: 'Each seasonal batch is roasted in a vintage, re-engineered drum, slowly drawing out delicate botanical profiles, crisp jasmine aromas, and deep structural chocolate notes without a hint of bitterness.',
    metaLeft: 'Thermal Drum Craft',
    metaRight: 'Single Origin Focus'
  },
  {
    id: 'culture',
    tag: 'Chapter III',
    title: 'The Ritual of Pouring',
    quote: '"A sanctuary crafted in shadows, poured in light."',
    text1: 'When you sit at our slow-bar counter, you are entering a living sanctuary. Every extraction is a performance of physics: water filtered through mineral beds, custom brass kettles pouring at exact flow speeds, and hand-thrown clay mugs.',
    text2: 'Café Aura is not just a place to buy caffeine; it is an architectural landscape designed for deep focus, quiet conversation, and the pure appreciation of deliberate culinary art.',
    metaLeft: 'Slow-Bar Extraction',
    metaRight: 'Architectural Lounges'
  }
]

export default function OurStory() {
  const [activeChapter, setActiveChapter] = useState(STORY_CHAPTERS[0])

  return (
    <section id="story" className="bg-cream text-espresso py-20 md:py-32 px-6 sm:px-12 lg:px-24 border-t border-espresso/5 relative overflow-hidden">
      {/* Decorative vertical background architectural layout lines */}
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-espresso/[0.02] hidden lg:block" />
      <div className="absolute top-0 left-3/4 w-[1px] h-full bg-espresso/[0.02] hidden lg:block" />

      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Chapter Selection Sub-Navigation Tabs */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-3 border-b border-espresso/5 pb-4 max-w-xl">
          {STORY_CHAPTERS.map((chap) => (
            <button
              key={chap.id}
              onClick={() => setActiveChapter(chap)}
              className={`font-sans text-[10px] uppercase tracking-[0.25em] font-bold transition-all duration-300 relative py-2 cursor-pointer ${
                activeChapter.id === chap.id ? 'text-espresso' : 'text-stone-400 hover:text-espresso'
              }`}
            >
              {chap.tag}
              {activeChapter.id === chap.id && (
                <span className="absolute bottom-[-5px] left-0 w-full h-[1.5px] bg-accent-gold" />
              )}
            </button>
          ))}
        </div>

        {/* Asymmetrical Story Display Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Dark Graphic Visual Canvas */}
          <div className="lg:col-span-6 order-2 lg:order-1 space-y-4">
            <div className="relative w-full aspect-[4/5] bg-gradient-to-br from-espresso via-[#251610] to-espresso shadow-2xl p-8 sm:p-12 flex flex-col justify-between overflow-hidden border border-espresso/10 transition-all duration-700">
              {/* Fine geometric grid overlay */}
              <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#FDFBF7_1px,transparent_1px),linear-gradient(to_bottom,#FDFBF7_1px,transparent_1px)] [background-size:24px_24px]" />
              
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <span className="font-serif text-[10px] tracking-[0.4em] text-accent-gold uppercase block mb-2">Est. 2026</span>
                  <div className="h-[1px] w-8 bg-accent-gold" />
                </div>
                <span className="font-mono text-[32px] text-cream/5 font-bold tracking-tighter uppercase select-none">
                  {activeChapter.id}
                </span>
              </div>

              {/* Dynamic Quote Reveal */}
              <div className="relative z-10 space-y-4 max-w-xs transition-all duration-500">
                <p className="font-serif text-xl sm:text-2xl italic text-cream/90 leading-relaxed font-light">
                  {activeChapter.quote}
                </p>
                <p className="font-sans text-[9px] tracking-[0.25em] text-accent-gold uppercase font-bold">
                  — Aura Chronicles
                </p>
              </div>
              
              {/* Soft visual background warm light leak */}
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-accent-gold/10 rounded-full blur-3xl" />
            </div>

            {/* Micro Caption Indicators */}
            <div className="flex justify-between items-center text-[9px] uppercase tracking-[0.2em] text-stone-400 font-bold px-1 transition-all duration-500">
              <span>{activeChapter.metaLeft}</span>
              <span>{activeChapter.metaRight}</span>
            </div>
          </div>

          {/* Right Column: Literary Editorial Content */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6 sm:space-y-8 text-center lg:text-left">
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.3em] text-accent-gold font-bold block">
                {activeChapter.tag} / Our Heritage
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-[1.2] transition-all duration-500">
                {activeChapter.title.split(' ').slice(0, -1).join(' ')}{' '}
                <br className="hidden sm:block" />
                <span className="text-accent-gold italic font-normal">
                  {activeChapter.title.split(' ').pop()}
                </span>
              </h2>
            </div>

            <div className="h-[1px] w-12 bg-accent-gold mx-auto lg:mx-0" />

            {/* Story Paragraph text fields */}
            <div className="space-y-6 font-sans text-xs sm:text-sm text-stone-600 leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal transition-all duration-500">
              <p>{activeChapter.text1}</p>
              <p>{activeChapter.text2}</p>
            </div>

            <div className="pt-2">
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-bag'))}
                className="px-8 py-3.5 border border-espresso text-espresso hover:bg-espresso hover:text-cream transition-all duration-500 text-[10px] uppercase tracking-[0.25em] font-bold rounded-none cursor-pointer shadow-sm"
              >
                Acquire Coffee Journals
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
