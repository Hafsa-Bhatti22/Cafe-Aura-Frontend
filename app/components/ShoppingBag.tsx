'use client'

import { useState, useEffect } from 'react'

interface BagItem {
  id: number
  name: string
  price: string
  quantity: number
}

export default function ShoppingBag() {
  const [isOpen, setIsOpen] = useState(false)
  const [checkoutSuccess, setCheckoutSuccess] = useState(false)
  const [cart, setCart] = useState<BagItem[]>([])

  useEffect(() => {
    const handleOpenBag = () => setIsOpen(true)
    
    const handleAddToCart = (e: Event) => {
      const item = (e as CustomEvent).detail
      setCheckoutSuccess(false)
      
      let updatedCart: BagItem[] = []
      setCart(prev => {
        const existing = prev.find(i => i.id === item.id)
        if (existing) {
          updatedCart = prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)
        } else {
          updatedCart = [...prev, { ...item, quantity: 1 }]
        }
        
        // 🛠️ FIXED: Wrapped inside a setTimeout to decouple the state scheduling and clear the error
        const totalCount = updatedCart.reduce((sum, i) => sum + i.quantity, 0)
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('update-bag-count', { detail: totalCount }))
        }, 0)
        
        return updatedCart
      })
      setIsOpen(true)
    }

    window.addEventListener('open-bag', handleOpenBag)
    window.addEventListener('add-to-cart', handleAddToCart)
    return () => {
      window.removeEventListener('open-bag', handleOpenBag)
      window.removeEventListener('add-to-cart', handleAddToCart)
    }
  }, [])

  const removeItem = (id: number) => {
    setCart(prev => {
      const updatedCart = prev.filter(item => item.id !== id)
      
      // 🛠️ FIXED: Wrapped inside a setTimeout to decouple state tracking safely
      const totalCount = updatedCart.reduce((sum, i) => sum + i.quantity, 0)
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('update-bag-count', { detail: totalCount }))
      }, 0)
      
      return updatedCart
    })
  }

  const handleProceedToCheckout = () => {
    setCheckoutSuccess(true)
    setCart([])
    // 🛠️ FIXED: Scheduled the checkout clearing action to execute cleanly
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('update-bag-count', { detail: 0 }))
    }, 0)
  }

  const totalPrice = cart.reduce((acc, item) => {
    const numPrice = parseFloat(item.price.replace('$', ''))
    return acc + (numPrice * item.quantity)
  }, 0)

  return (
    <>
      <div 
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-espresso/40 backdrop-blur-xs z-50 transition-opacity duration-500 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`} 
      />

      <div className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-cream z-50 shadow-2xl border-l border-espresso/10 p-6 flex flex-col justify-between transition-transform duration-500 ease-in-out text-espresso ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        
        <div className="space-y-6 flex-1 overflow-y-auto scrollbar-none">
          <div className="flex items-center justify-between border-b border-espresso/5 pb-4">
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-[0.25em] text-accent-gold font-bold">Your Selection</span>
              <h3 className="font-serif text-lg tracking-wide uppercase">Shopping Bag</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-stone-400 hover:text-espresso text-xs font-bold uppercase tracking-widest cursor-pointer">
              Close [✕]
            </button>
          </div>

          {checkoutSuccess ? (
            <div className="py-24 text-center space-y-4 fade-up-load">
              <span className="text-5xl block text-accent-gold animate-bounce">☕</span>
              <h3 className="font-serif text-2xl tracking-wide font-medium">Your order has been placed!</h3>
              <div className="h-[1px] w-8 bg-accent-gold mx-auto my-2" />
              <p className="font-sans text-[11px] text-stone-500 uppercase tracking-[0.2em] max-w-xs mx-auto leading-relaxed">
                Our roasting extraction lab is compounding your artisan batch now. Prepare your cup.
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-20 text-center font-serif italic text-stone-400 text-sm">
              Your bag is currently empty.
            </div>
          ) : (
            <div className="divide-y divide-espresso/5">
              {cart.map((item) => (
                <div key={item.id} className="py-4 flex items-center justify-between gap-4 font-sans text-xs">
                  <div className="space-y-1 flex-1">
                    <h4 className="font-serif text-sm font-medium text-espresso">{item.name}</h4>
                    <p className="text-accent-gold font-semibold">{item.price} <span className="text-stone-400 font-normal">x {item.quantity}</span></p>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-rose-500 hover:text-rose-700 text-[10px] uppercase font-bold tracking-wider cursor-pointer">
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {!checkoutSuccess && cart.length > 0 && (
          <div className="border-t border-espresso/10 pt-6 space-y-4 bg-cream">
            <div className="flex justify-between items-baseline font-sans text-xs uppercase tracking-widest font-bold">
              <span>Subtotal Ledger</span>
              <span className="text-base font-serif text-espresso">${totalPrice.toFixed(2)}</span>
            </div>
            <button 
              onClick={handleProceedToCheckout}
              className="w-full py-4 bg-espresso text-cream hover:bg-accent-gold hover:text-espresso transition-colors duration-500 text-xs uppercase tracking-[0.25em] font-bold rounded-none shadow-md cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  )
}
