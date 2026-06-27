'use client'

import { useState, FormEvent } from 'react'

export default function ReservationForm() {
  const [formData, setFormData] = useState({ name: '', email: '', guests: '2', date: '', notes: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    // The banner clears automatically after 6 seconds
    setTimeout(() => setSubmitted(false), 6000) 
  }

  return (
    <section id="reserve" className="bg-cream text-espresso py-20 md:py-32 border-t border-espresso/10 px-6 sm:px-12 lg:px-24 relative overflow-hidden">
      {/* ⬆️ ANCHOR ID SET HERE */}
      <div className="absolute top-0 right-1/3 w-[1px] h-full bg-espresso/[0.02] hidden lg:block" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
        
        {/* Left Editorial Info Panel */}
        <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-32">
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-accent-gold font-bold block">Conviviality</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
              Secure a <br />
              <span className="text-accent-gold italic font-normal">tasting table.</span>
            </h2>
          </div>
          <p className="font-sans text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
            Whether booking a leather lounge berth or an immersive slow-bar tasting counter, your ritual is prepared with intention.
          </p>
          <div className="h-[1px] w-12 bg-accent-gold" />
          <div className="space-y-6 text-xs font-sans tracking-wide">
            <div>
              <p className="uppercase tracking-[0.2em] text-[9px] font-bold text-accent-gold mb-1">Direct Lines</p>
              <p className="text-espresso font-medium">concierge@cafeaura.com</p>
            </div>
          </div>
        </div>

        {/* Right Input Card with Success Notification Switch */}
        <div className="lg:col-span-8 bg-[#FDFBF7] border border-espresso/10 p-6 sm:p-12 shadow-[0_10px_40px_rgba(26,15,10,0.03)] relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-espresso group-hover:bg-accent-gold transition-colors duration-500" />
          
          {submitted ? (
            /* ✨ ELEGANT frontend success BANNER REVEAL */
            <div className="py-20 text-center space-y-4 fade-up-load">
              <span className="text-5xl block text-accent-gold animate-bounce">✦</span>
              <h3 className="font-serif text-2xl tracking-wide font-medium text-espresso">Your reservation is booked!</h3>
              <div className="h-[1px] w-8 bg-accent-gold mx-auto my-2" />
              <p className="font-sans text-[11px] text-stone-500 uppercase tracking-[0.2em] max-w-sm mx-auto leading-relaxed">
                Thank you, <span className="text-espresso font-bold">{formData.name}</span>. A digital verification card has been securely routed to <span className="text-espresso font-semibold">{formData.email}</span>. We look forward to hosting you.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
                
                {/* Identity Input */}
                <div className="space-y-2">
                  <label className="block text-[9px] uppercase tracking-[0.25em] font-bold text-stone-400">Your Identity</label>
                  <input 
                    type="text" required placeholder="e.g. Alexander Vance"
                    className="w-full bg-transparent border-b border-espresso/10 focus:border-espresso outline-none pb-2 text-sm font-sans transition-colors rounded-none placeholder-stone-300"
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                {/* Digital Mail */}
                <div className="space-y-2">
                  <label className="block text-[9px] uppercase tracking-[0.25em] font-bold text-stone-400">Digital Mail</label>
                  <input 
                    type="email" required placeholder="name@domain.com"
                    className="w-full bg-transparent border-b border-espresso/10 focus:border-espresso outline-none pb-2 text-sm font-sans transition-colors rounded-none placeholder-stone-300"
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                {/* Size Menu */}
                <div className="space-y-2">
                  <label className="block text-[9px] uppercase tracking-[0.25em] font-bold text-stone-400">Party Size</label>
                  <select 
                    className="w-full bg-transparent border-b border-espresso/10 focus:border-espresso outline-none pb-2 text-sm font-sans text-stone-700"
                    onChange={(e) => setFormData({...formData, guests: e.target.value})}
                  >
                    <option value="2">2 Guests (Standard Salon Lounge)</option>
                    <option value="4">4 Guests (Altar Booth)</option>
                    <option value="6">6 Guests (Heritage Table)</option>
                  </select>
                </div>

                {/* Date Picker */}
                <div className="space-y-2">
                  <label className="block text-[9px] uppercase tracking-[0.25em] font-bold text-stone-400">Target Date</label>
                  <input 
                    type="date" required
                    className="w-full bg-transparent border-b border-espresso/10 focus:border-espresso outline-none pb-2 text-sm font-sans text-stone-600 cursor-pointer"
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>

              </div>

              <button type="submit" className="w-full py-4 bg-espresso text-cream hover:bg-accent-gold transition-colors duration-500 text-xs uppercase tracking-[0.25em] font-bold rounded-none cursor-pointer">
                Transmit Allocation Request
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  )
}
