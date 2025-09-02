import { Link } from 'react-router-dom'
import { HeartStraight, Star, MapPin, Bed, Bathtub, Ruler, Eye, Share } from '@phosphor-icons/react'
import { formatPriceCFACustom } from '../data/properties'

export default function PropertyCard({ property }) {
  const { id, image, title, location, price, bedrooms, bathrooms, area } = property

  // Plus besoin de handleViewMore, on utilise maintenant Link

  const handleAddToFavorites = () => {
    alert(`💖 "${title}" ajouté à vos favoris !
    
Dans une vraie application, cette propriété serait sauvegardée dans votre liste de favoris.`)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: title,
        text: `Découvrez cette propriété : ${title} à ${location}`,
        url: window.location.href
      })
    } else {
      // Fallback pour les navigateurs qui ne supportent pas l'API Web Share
      const shareText = `Découvrez cette propriété : ${title} à ${location} - ${formatPriceCFACustom(price)}`
      navigator.clipboard.writeText(shareText).then(() => {
        alert('🔗 Lien copié dans le presse-papier !')
      }).catch(() => {
        alert(`Partagez cette propriété :
        
${title}
${location}
${formatPriceCFACustom(price)}`)
      })
    }
  }

  return (
    <article className="group relative">
      {/* Card container avec effet 3D */}
      <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg ring-1 ring-white/20 overflow-hidden transition-all duration-700 transform group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-brand-500/10">
        
        {/* Image avec overlay graduel */}
        <div className="relative aspect-[4/3] overflow-hidden">
          {/* Badges premium */}
          <div className="absolute left-4 top-4 flex flex-col gap-2 z-20">
            <span className="badge-gold">
              <Star size={12} weight="fill" />
              Exclusif
            </span>
            <span className="badge">
              Nouveau
            </span>
          </div>
          
          {/* Actions rapides */}
          <div className="absolute right-4 top-4 z-20 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button 
              onClick={handleAddToFavorites}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm text-slate-700 hover:text-red-500 hover:bg-white transition-all duration-200 transform hover:scale-110"
              title="Ajouter aux favoris"
            >
              <HeartStraight size={18} weight="bold" />
            </button>
            <button 
              onClick={handleShare}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm text-slate-700 hover:text-brand-600 hover:bg-white transition-all duration-200 transform hover:scale-110"
              title="Partager cette propriété"
            >
              <Share size={18} weight="bold" />
            </button>
          </div>

          {/* Overlay graduel au hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
          
          {/* Bouton "Voir plus" au centre */}
          <div className="absolute inset-0 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-95 group-hover:scale-100">
            <Link 
              to={`/propriete/${id}`}
              className="btn-secondary inline-flex items-center gap-2 hover:scale-105 transition-transform duration-200"
            >
              <Eye size={18} />
              <span>Voir plus</span>
            </Link>
          </div>

          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1600&auto=format&fit=crop'
            }}
            loading="lazy"
          />
        </div>

        {/* Contenu avec espacement premium */}
        <div className="p-6">
          {/* Prix en vedette */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="text-2xl font-bold bg-gradient-to-r from-brand-600 to-brand-800 bg-clip-text text-transparent">
              {formatPriceCFACustom(price)}
            </div>
            <div className="flex items-center gap-1 text-gold-500">
              <Star size={14} weight="fill" />
              <Star size={14} weight="fill" />
              <Star size={14} weight="fill" />
              <Star size={14} weight="fill" />
              <Star size={14} weight="fill" />
            </div>
          </div>

          {/* Titre */}
          <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-brand-700 transition-colors">
            {title}
          </h3>

          {/* Localisation */}
          <p className="text-slate-600 flex items-center gap-2 mb-4">
            <MapPin size={16} className="text-slate-400" />
            <span className="text-sm">{location}</span>
          </p>

          {/* Caractéristiques avec icônes */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50/50">
              <Ruler size={16} className="text-slate-400" />
              <span className="text-sm font-medium text-slate-700">{area} m²</span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50/50">
              <Bed size={16} className="text-slate-400" />
              <span className="text-sm font-medium text-slate-700">{bedrooms} ch.</span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50/50">
              <Bathtub size={16} className="text-slate-400" />
              <span className="text-sm font-medium text-slate-700">{bathrooms} sdb</span>
            </div>
          </div>

          {/* Barre de progression de qualité */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Qualité Premium</span>
              <span>95%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-1.5">
              <div className="bg-gradient-to-r from-gold-400 to-gold-600 h-1.5 rounded-full" style={{width: '95%'}}></div>
            </div>
          </div>
        </div>

        {/* Effet shimmer au hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute inset-0 shimmer"></div>
        </div>
      </div>
    </article>
  )
}


