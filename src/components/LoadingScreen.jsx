import { useState, useEffect } from 'react'
import { House, Crown } from '@phosphor-icons/react'

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div className="loading-screen">
      <div className="text-center">
        {/* Logo animé */}
        <div className="loading-logo mb-8">
          <div className="relative inline-block">
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-600 to-brand-700 text-white shadow-2xl">
              <House size={32} weight="fill" />
            </div>
            {/* Badge couronne */}
            <div className="absolute -top-2 -right-2 h-8 w-8 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center">
              <Crown size={16} weight="fill" className="text-white" />
            </div>
          </div>
        </div>

        {/* Texte */}
        <div className="text-white">
          <h1 className="font-serif text-4xl font-bold mb-2">ImmoLab</h1>
          <p className="text-gold-400 text-sm tracking-wider uppercase">Premium Real Estate</p>
        </div>

        {/* Barre de progression */}
        <div className="mt-8 w-64 h-1 bg-white/20 rounded-full mx-auto overflow-hidden">
          <div className="h-full bg-gradient-to-r from-brand-500 to-gold-500 rounded-full animate-[loading_2s_ease-in-out]"></div>
        </div>

        {/* Particules de fond */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-gold-400/30 rounded-full animate-float"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-white/40 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-gold-300/20 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/6 w-1 h-1 bg-brand-400/30 rounded-full animate-float" style={{animationDelay: '3s'}}></div>
          <div className="absolute bottom-1/4 right-1/4 w-1.5 h-1.5 bg-white/20 rounded-full animate-float" style={{animationDelay: '0.5s'}}></div>
        </div>
      </div>


    </div>
  )
}
