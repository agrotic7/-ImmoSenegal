import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { House, List, Phone, X, Star, Crown, Sparkle, Lightning } from '@phosphor-icons/react'

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/nos-biens', label: 'Nos biens' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  // Effet de scroll avancé avec masquage/affichage
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // Glassmorphism effect
      setScrolled(currentScrollY > 20)
      
      // Auto-hide navbar on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }
      setLastScrollY(currentScrollY)
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  // Fermer le menu mobile si on clique ailleurs
  useEffect(() => {
    const handleClickOutside = () => setOpen(false)
    if (open) {
      document.addEventListener('click', handleClickOutside)
      return () => document.removeEventListener('click', handleClickOutside)
    }
  }, [open])

  const baseLink = 'relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 hover:text-brand-600 hover:bg-white/60 hover:shadow-sm group overflow-hidden'
  const activeLink = 'text-brand-600 bg-white/40 shadow-sm'
  const inactiveLink = 'text-slate-700 hover:text-brand-600'

  return (
    <>
      {/* Navbar principale */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-2xl shadow-2xl shadow-slate-900/10 border-b border-white/30' 
          : 'bg-white/80 backdrop-blur-xl border-b border-white/20'
      }`}>
        
        {/* Barre de lumière supérieure */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent"></div>
        
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            
            {/* Logo Premium Ultra */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-brand-500 to-brand-700 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                
                {/* Logo principal */}
                <div className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800 text-white shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:rotate-3">
                  <House size={24} weight="fill" className="relative z-10" />
                  
                  {/* Effet de shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </div>
                
                {/* Badge premium animé */}
                <div className="absolute -top-2 -right-2 h-6 w-6 bg-gradient-to-br from-gold-400 via-gold-500 to-gold-600 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                  <Crown size={12} weight="fill" className="text-white" />
                </div>
                
                {/* Particules flottantes */}
                <div className="absolute -top-1 -left-1 w-2 h-2 bg-gold-400/60 rounded-full animate-ping"></div>
                <div className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-brand-400/60 rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
              </div>
              
              <div className="relative">
                <div className="font-serif text-2xl font-bold bg-gradient-to-r from-slate-900 via-brand-800 to-slate-900 bg-clip-text text-transparent group-hover:from-senegal-green group-hover:via-senegal-sahel group-hover:to-senegal-green transition-all duration-500">
                  ImmoSénégal
                </div>
                <div className="flex items-center gap-1 text-xs text-senegal-sahel font-bold tracking-widest">
                  <Sparkle size={10} weight="fill" />
                  <span>IMMOBILIER PREMIUM</span>
                  <Sparkle size={10} weight="fill" />
                </div>
                
                {/* Underline animée */}
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-gold-400 to-gold-600 group-hover:w-full transition-all duration-500"></div>
              </div>
            </Link>

            {/* Navigation Desktop Ultra */}
            <div className="hidden lg:flex items-center gap-1">
              {links.map((l, index) => {

                return (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    className={({ isActive }) => `${baseLink} ${isActive ? activeLink : inactiveLink}`}
                    style={{animationDelay: `${index * 0.1}s`}}
                  >
                    {({ isActive }) => (
                      <>
                        {/* Background animé */}
                        <div className={`absolute inset-0 rounded-xl transition-all duration-300 ${
                          isActive 
                            ? 'bg-gradient-to-r from-brand-500/10 via-brand-600/15 to-brand-700/10' 
                            : 'bg-transparent group-hover:bg-gradient-to-r group-hover:from-brand-500/5 group-hover:to-brand-600/5'
                        }`}></div>
                        

                        
                        {/* Texte */}
                        <span className="relative z-10 transition-all duration-300">{l.label}</span>
                        
                        {/* Indicateur actif */}
                        {isActive && (
                          <>
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 w-8 bg-gradient-to-r from-brand-500 to-brand-600 rounded-full"></div>
                            <Lightning size={12} weight="fill" className="absolute -top-1 -right-1 text-gold-500 animate-pulse" />
                          </>
                        )}
                        
                        {/* Effet hover */}
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-0 bg-gradient-to-r from-brand-500 to-brand-600 transition-all duration-300 group-hover:w-full rounded-full"></div>
                      </>
                    )}
                  </NavLink>
                )
              })}
            </div>

            {/* CTA Desktop Ultra Premium */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Badge de service */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-gold-50 to-gold-100/50 border border-gold-200/50 backdrop-blur-sm">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={10} weight="fill" className="text-gold-500 animate-pulse" style={{animationDelay: `${i * 0.1}s`}} />
                  ))}
                </div>
                <span className="text-xs font-medium text-gold-700">Service Premium</span>
              </div>
              
              {/* Bouton CTA premium */}
              <Link 
                to="/contact" 
                className="relative group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 via-gold-600 to-gold-700 text-white font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden"
              >
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-gold-400 to-gold-600 rounded-xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                
                <Phone size={18} weight="bold" className="relative z-10" />
                <span className="relative z-10">Contact Expert</span>
                
                {/* Pulse ring */}
                <div className="absolute inset-0 rounded-xl border-2 border-white/30 group-hover:scale-110 group-hover:border-white/50 transition-all duration-300"></div>
              </Link>
            </div>

            {/* Menu Mobile Button Ultra */}
            <button
              className="lg:hidden relative inline-flex items-center justify-center h-12 w-12 rounded-xl bg-white/90 backdrop-blur-sm text-slate-700 hover:text-brand-600 hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 group overflow-hidden"
              onClick={(e) => {
                e.stopPropagation()
                setOpen((v) => !v)
              }}
              aria-label="Menu"
            >
              {/* Background animé */}
              <div className="absolute inset-0 bg-gradient-to-r from-brand-500/10 to-brand-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Icône avec rotation */}
              <div className={`relative z-10 transition-all duration-300 ${open ? 'rotate-90 scale-110' : 'rotate-0'}`}>
                {open ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
              </div>
            </button>
          </div>

          {/* Menu Mobile Ultra Premium */}
          {open && (
            <div className="lg:hidden absolute left-0 right-0 top-full bg-white/98 backdrop-blur-2xl border-b border-white/30 shadow-2xl transition-all duration-500">
              <div className="max-w-7xl mx-auto px-4 py-8">
                
                {/* Navigation mobile */}
                <div className="space-y-2">
                  {links.map((l, index) => {
    
                    return (
                      <NavLink
                        key={l.to}
                        to={l.to}
                        onClick={() => setOpen(false)}
                        className={({ isActive }) => `${baseLink} ${isActive ? activeLink : inactiveLink} justify-start`}
                        style={{animationDelay: `${index * 0.1}s`}}
                      >
                        {({ isActive }) => (
                          <>
                            {/* Background */}
                            <div className={`absolute inset-0 rounded-xl transition-all duration-300 ${
                              isActive 
                                ? 'bg-gradient-to-r from-brand-500/15 to-brand-600/10' 
                                : 'group-hover:bg-gradient-to-r group-hover:from-brand-500/5 group-hover:to-brand-600/5'
                            }`}></div>
                            

                            <span className="relative z-10 text-base">{l.label}</span>
                            
                            {isActive && (
                              <div className="ml-auto">
                                <Lightning size={16} weight="fill" className="text-gold-500 animate-pulse" />
                              </div>
                            )}
                          </>
                        )}
                      </NavLink>
                    )
                  })}
                </div>
                
                {/* Séparateur avec gradient */}
                <div className="my-8 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
                
                {/* CTA Mobile */}
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-2 text-sm text-slate-600">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} weight="fill" className="text-gold-500" />
                      ))}
                    </div>
                    <span>Excellence garantie - Disponible 24h/7j</span>
                  </div>
                  
                  <Link 
                    to="/contact" 
                    onClick={() => setOpen(false)} 
                    className="relative group w-full inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-gradient-to-r from-gold-500 via-gold-600 to-gold-700 text-white font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    <Phone size={20} weight="bold" className="relative z-10" />
                    <span className="relative z-10 text-lg">Contacter un Expert</span>
                    <Sparkle size={16} weight="fill" className="relative z-10 animate-pulse" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </nav>
    </header>
    
    {/* Spacer pour compenser la navbar fixed */}
    <div className="h-20"></div>
    </>
  )
}