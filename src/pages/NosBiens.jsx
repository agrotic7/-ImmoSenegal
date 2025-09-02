import { useMemo, useState } from 'react'
import { MagnifyingGlass, Funnel, MapPin, CurrencyCircleDollar, Bed, Buildings, SortAscending, GridFour, List } from '@phosphor-icons/react'
import PropertyCard from '../components/PropertyCard'
import { properties } from '../data/properties'

export default function NosBiens() {
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState({
    location: '',
    priceRange: '',
    bedrooms: '',
    type: ''
  })
  const [sortBy, setSortBy] = useState('featured')
  const [viewMode, setViewMode] = useState('grid')

  const filtered = useMemo(() => {
    let result = [...properties]
    
    // Recherche textuelle
    if (query.trim()) {
      const q = query.trim().toLowerCase()
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q)
      )
    }
    
    // Filtres
    if (filters.location) {
      result = result.filter(p => p.location.toLowerCase().includes(filters.location.toLowerCase()))
    }
    
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number)
      result = result.filter(p => {
        if (max) return p.price >= min && p.price <= max
        return p.price >= min
      })
    }
    
    if (filters.bedrooms) {
      result = result.filter(p => p.bedrooms >= parseInt(filters.bedrooms))
    }
    
    // Tri
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'area-desc':
        result.sort((a, b) => b.area - a.area)
        break
      case 'bedrooms-desc':
        result.sort((a, b) => b.bedrooms - a.bedrooms)
        break
      default:
        // featured - ordre par défaut
        break
    }
    
    return result
  }, [query, filters, sortBy])

  return (
    <>
      {/* Hero Section Portfolio */}
      <section className="relative py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        {/* Background pattern sophistiqué */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 mb-12">
              <Buildings size={18} className="text-yellow-400" weight="fill" />
              <span className="text-sm font-bold text-white tracking-wide">PORTFOLIO EXCLUSIF</span>
            </div>
            
            <h1 className="font-serif text-5xl lg:text-7xl font-bold mb-8 leading-tight">
              <span className="block bg-gradient-to-r from-white via-yellow-200 to-white bg-clip-text text-transparent">
                Propriétés d'Exception
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-white/80 max-w-3xl mx-auto mb-12 leading-relaxed font-light">
              Découvrez notre sélection exclusive de propriétés de prestige dans les quartiers 
              les plus recherchés de Dakar. Chaque bien est rigoureusement sélectionné pour son excellence.
            </p>
            
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-400 mb-2">{properties.length}</div>
                <div className="text-white/70">Propriétés Exclusives</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-400 mb-2">6</div>
                <div className="text-white/70">Quartiers Premium</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-400 mb-2">24h</div>
                <div className="text-white/70">Réponse Garantie</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Filtres et Recherche Premium */}
      <section className="py-16 bg-gradient-to-br from-white to-slate-50 border-b border-slate-200">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            
            {/* Barre de recherche principale */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 mb-12">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center">
                  <MagnifyingGlass size={24} className="text-white" weight="bold" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Recherche Avancée</h3>
                  <p className="text-slate-600">Trouvez la propriété de vos rêves</p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Recherche textuelle */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Recherche générale
                  </label>
                  <div className="relative">
                    <MagnifyingGlass size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Titre, quartier..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 rounded-xl border-slate-200 focus:border-slate-900 focus:ring-slate-900/20 transition-all duration-200 bg-slate-50/50 hover:bg-white"
                    />
                  </div>
                </div>
                
                {/* Localisation */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Quartier
                  </label>
                  <div className="relative">
                    <MapPin size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select
                      value={filters.location}
                      onChange={(e) => setFilters(prev => ({...prev, location: e.target.value}))}
                      className="w-full pl-12 pr-4 py-4 rounded-xl border-slate-200 focus:border-slate-900 focus:ring-slate-900/20 transition-all duration-200 bg-slate-50/50 hover:bg-white appearance-none"
                    >
                      <option value="">Tous les quartiers</option>
                      <option value="almadies">Almadies</option>
                      <option value="fann">Fann Résidence</option>
                      <option value="point e">Point E</option>
                      <option value="plateau">Plateau</option>
                      <option value="corniche">Corniche Ouest</option>
                      <option value="mermoz">Mermoz</option>
                    </select>
                  </div>
                </div>
                
                {/* Budget */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Budget (CFA)
                  </label>
                  <div className="relative">
                    <CurrencyCircleDollar size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select
                      value={filters.priceRange}
                      onChange={(e) => setFilters(prev => ({...prev, priceRange: e.target.value}))}
                      className="w-full pl-12 pr-4 py-4 rounded-xl border-slate-200 focus:border-slate-900 focus:ring-slate-900/20 transition-all duration-200 bg-slate-50/50 hover:bg-white appearance-none"
                    >
                      <option value="">Tous les prix</option>
                      <option value="0-50000000">Moins de 50M</option>
                      <option value="50000000-100000000">50M - 100M</option>
                      <option value="100000000-200000000">100M - 200M</option>
                      <option value="200000000-500000000">200M - 500M</option>
                      <option value="500000000">Plus de 500M</option>
                    </select>
                  </div>
                </div>
                
                {/* Chambres */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Chambres min.
                  </label>
                  <div className="relative">
                    <Bed size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select
                      value={filters.bedrooms}
                      onChange={(e) => setFilters(prev => ({...prev, bedrooms: e.target.value}))}
                      className="w-full pl-12 pr-4 py-4 rounded-xl border-slate-200 focus:border-slate-900 focus:ring-slate-900/20 transition-all duration-200 bg-slate-50/50 hover:bg-white appearance-none"
                    >
                      <option value="">Indifférent</option>
                      <option value="1">1+ chambre</option>
                      <option value="2">2+ chambres</option>
                      <option value="3">3+ chambres</option>
                      <option value="4">4+ chambres</option>
                      <option value="5">5+ chambres</option>
                    </select>
                  </div>
                </div>
              </div>
              
              {/* Actions et tri */}
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => {
                      setQuery('')
                      setFilters({location: '', priceRange: '', bedrooms: '', type: ''})
                    }}
                    className="px-6 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all duration-200"
                  >
                    Réinitialiser
                  </button>
                  
                  <div className="text-sm text-slate-600">
                    <strong className="text-slate-900">{filtered.length}</strong> propriété{filtered.length > 1 ? 's' : ''} trouvée{filtered.length > 1 ? 's' : ''}
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  {/* Tri */}
                  <div className="flex items-center gap-2">
                    <SortAscending size={20} className="text-slate-400" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-4 py-2 rounded-lg border-slate-200 focus:border-slate-900 focus:ring-slate-900/20 text-sm"
                    >
                      <option value="featured">Recommandées</option>
                      <option value="price-asc">Prix croissant</option>
                      <option value="price-desc">Prix décroissant</option>
                      <option value="area-desc">Plus grandes</option>
                      <option value="bedrooms-desc">Plus de chambres</option>
                    </select>
                  </div>
                  
                  {/* Mode d'affichage */}
                  <div className="flex rounded-lg border border-slate-200 overflow-hidden">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 ${viewMode === 'grid' ? 'bg-slate-900 text-white' : 'bg-white text-slate-400 hover:text-slate-600'} transition-colors`}
                    >
                      <GridFour size={18} />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 ${viewMode === 'list' ? 'bg-slate-900 text-white' : 'bg-white text-slate-400 hover:text-slate-600'} transition-colors`}
                    >
                      <List size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Résultats */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-white">
        <div className="container">
          {filtered.length === 0 ? (
            /* Aucun résultat */
            <div className="text-center py-20">
              <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-8">
                <Buildings size={32} className="text-slate-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Aucune propriété trouvée</h3>
              <p className="text-slate-600 mb-8 max-w-md mx-auto">
                Essayez de modifier vos critères de recherche pour voir plus de résultats.
              </p>
              <button
                onClick={() => {
                  setQuery('')
                  setFilters({location: '', priceRange: '', bedrooms: '', type: ''})
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-800 transition-colors"
              >
                <Funnel size={18} />
                <span>Voir toutes les propriétés</span>
              </button>
            </div>
          ) : (
            /* Grille de résultats */
            <div className={`grid gap-12 ${
              viewMode === 'grid' 
                ? 'lg:grid-cols-2 xl:grid-cols-3' 
                : 'grid-cols-1 max-w-4xl mx-auto'
            }`}>
              {filtered.map((property, index) => (
                <div 
                  key={property.id}
                  className="opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <PropertyCard property={property} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="container text-center max-w-4xl">
          <h2 className="font-serif text-4xl font-bold mb-6">
            Vous ne trouvez pas ce que vous cherchez ?
          </h2>
          
          <p className="text-xl text-white/80 mb-12 leading-relaxed">
            Notre équipe d'experts peut vous aider à trouver la propriété parfaite, 
            même si elle n'est pas encore sur le marché.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-yellow-500 via-yellow-600 to-yellow-700 text-slate-900 font-bold shadow-2xl hover:shadow-yellow-500/25 transition-all duration-300 hover:scale-105"
            >
              <span>Demande Personnalisée</span>
            </a>
            
            <a 
              href="tel:+221768230803"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/10 border border-white/20 text-white font-bold hover:bg-white/20 transition-all duration-300 hover:scale-105"
            >
              <span>+221 76 823 08 03</span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}