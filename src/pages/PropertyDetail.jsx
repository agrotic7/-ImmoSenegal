import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Heart, Share, Phone, Calendar, MapPin, Bed, Bathtub, Ruler, Car, WifiHigh, Shield, Star, Crown, CheckCircle, Camera, Play } from '@phosphor-icons/react'
import { properties, formatPriceCFACustom } from '../data/properties'

export default function PropertyDetail() {
  const { id } = useParams()
  const property = properties.find(p => p.id === parseInt(id))

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Propriété non trouvée</h1>
          <p className="text-slate-600 mb-8">Cette propriété n'existe pas ou a été supprimée.</p>
          <Link 
            to="/nos-biens"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft size={18} />
            <span>Retour aux propriétés</span>
          </Link>
        </div>
      </div>
    )
  }

  const handleShare = () => {
    const shareData = {
      title: property.title,
      text: `Découvrez cette magnifique propriété : ${property.title} à ${property.location}`,
      url: window.location.href
    }

    if (navigator.share) {
      navigator.share(shareData)
    } else {
      navigator.clipboard.writeText(`${shareData.title} - ${shareData.url}`).then(() => {
        alert('Lien copié dans le presse-papier !')
      })
    }
  }

  const handleAddToFavorites = () => {
    alert(`💖 "${property.title}" ajouté à vos favoris !`)
  }

  return (
    <>
      {/* Navigation breadcrumb */}
      <section className="py-8 bg-slate-50 border-b border-slate-200">
        <div className="container">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Link to="/" className="hover:text-slate-900 transition-colors">Accueil</Link>
            <span>/</span>
            <Link to="/nos-biens" className="hover:text-slate-900 transition-colors">Nos biens</Link>
            <span>/</span>
            <span className="text-slate-900 font-medium">{property.title}</span>
          </div>
        </div>
      </section>

      {/* Hero de la propriété */}
      <section className="py-16 bg-gradient-to-br from-white to-slate-50">
        <div className="container max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Galerie d'images */}
            <div className="space-y-4">
              {/* Image principale */}
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-slate-100 group">
                <img 
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay avec actions */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                    <div className="flex gap-2">
                      <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/90 backdrop-blur-sm text-slate-900 font-medium hover:bg-white transition-colors">
                        <Camera size={16} />
                        <span>Voir toutes les photos (12)</span>
                      </button>
                      <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/90 backdrop-blur-sm text-slate-900 font-medium hover:bg-white transition-colors">
                        <Play size={16} />
                        <span>Visite virtuelle</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Badges */}
                <div className="absolute left-6 top-6 flex flex-col gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-yellow-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                    <Crown size={12} weight="fill" />
                    Exclusif
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-green-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                    Nouveau
                  </span>
                </div>

                {/* Actions rapides */}
                <div className="absolute right-6 top-6 flex flex-col gap-2">
                  <button 
                    onClick={handleAddToFavorites}
                    className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-slate-700 hover:text-red-500 hover:bg-white transition-all duration-200 shadow-lg"
                  >
                    <Heart size={20} weight="bold" />
                  </button>
                  <button 
                    onClick={handleShare}
                    className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-slate-700 hover:text-blue-500 hover:bg-white transition-all duration-200 shadow-lg"
                  >
                    <Share size={20} weight="bold" />
                  </button>
                </div>
              </div>

              {/* Miniatures */}
              <div className="grid grid-cols-4 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden bg-slate-100 cursor-pointer hover:opacity-80 transition-opacity">
                    <img 
                      src={property.image}
                      alt={`${property.title} - Photo ${i + 2}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Informations principales */}
            <div className="space-y-8">
              
              {/* En-tête */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <MapPin size={18} className="text-slate-500" />
                  <span className="text-slate-600">{property.location}</span>
                </div>
                
                <h1 className="font-serif text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                  {property.title}
                </h1>
                
                <div className="text-4xl font-bold bg-gradient-to-r from-yellow-600 to-yellow-700 bg-clip-text text-transparent mb-6">
                  {formatPriceCFACustom(property.price)}
                </div>

                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} weight="fill" className="text-yellow-500" />
                  ))}
                  <span className="ml-2 text-slate-600 text-sm">Propriété certifiée premium</span>
                </div>
              </div>

              {/* Caractéristiques principales */}
              <div className="grid grid-cols-3 gap-6 p-8 bg-white rounded-2xl shadow-lg border border-slate-100">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mx-auto mb-3">
                    <Ruler size={20} className="text-slate-600" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mb-1">{property.area} m²</div>
                  <div className="text-sm text-slate-600">Surface</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mx-auto mb-3">
                    <Bed size={20} className="text-slate-600" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mb-1">{property.bedrooms}</div>
                  <div className="text-sm text-slate-600">Chambres</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mx-auto mb-3">
                    <Bathtub size={20} className="text-slate-600" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mb-1">{property.bathrooms}</div>
                  <div className="text-sm text-slate-600">Salles de bain</div>
                </div>
              </div>

              {/* Description */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">À propos de cette propriété</h3>
                <p className="text-slate-700 leading-relaxed mb-6">
                  Découvrez cette magnifique propriété située dans l'un des quartiers les plus prisés de Dakar. 
                  Avec ses {property.area} m² parfaitement agencés, cette résidence offre un cadre de vie exceptionnel 
                  alliant confort moderne et élégance intemporelle. Les {property.bedrooms} chambres spacieuses et 
                  les {property.bathrooms} salles de bain contemporaines créent un environnement de vie raffiné.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    "Vue panoramique",
                    "Finitions haut de gamme", 
                    "Cuisine équipée",
                    "Terrasse privée",
                    "Parking sécurisé",
                    "Gardiennage 24h/24"
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle size={16} weight="fill" className="text-green-500 flex-shrink-0" />
                      <span className="text-slate-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Contact */}
              <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Intéressé par cette propriété ?</h3>
                <p className="text-white/80 mb-6">
                  Contactez notre expert dédié pour organiser une visite ou obtenir plus d'informations.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href="tel:+221768230803"
                    className="inline-flex items-center justify-center gap-3 px-6 py-3 rounded-xl bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold transition-colors flex-1"
                  >
                    <Phone size={18} weight="bold" />
                    <span>Appeler maintenant</span>
                  </a>
                  
                  <Link 
                    to="/contact"
                    className="inline-flex items-center justify-center gap-3 px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-bold hover:bg-white/20 transition-colors flex-1"
                  >
                    <Calendar size={18} weight="bold" />
                    <span>Planifier visite</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Équipements et Services */}
      <section className="py-24 bg-slate-50">
        <div className="container max-w-6xl">
          <h2 className="font-serif text-3xl font-bold text-slate-900 text-center mb-16">
            Équipements et Services
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: WifiHigh, title: "Internet Haut Débit", desc: "Fibre optique incluse" },
              { icon: Shield, title: "Sécurité 24h/24", desc: "Gardiennage et vidéosurveillance" },
              { icon: Car, title: "Parking Privé", desc: "2 places couvertes" },
              { icon: Star, title: "Conciergerie", desc: "Services personnalisés" },
              { icon: CheckCircle, title: "Maintenance", desc: "Service technique inclus" },
              { icon: Crown, title: "Services Premium", desc: "Prestations haut de gamme" }
            ].map((service, index) => {
              const IconComponent = service.icon
              return (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 text-center hover:shadow-xl transition-shadow duration-300">
                  <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
                    <IconComponent size={24} className="text-slate-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{service.title}</h3>
                  <p className="text-slate-600 text-sm">{service.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section Propriétés similaires */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl font-bold text-slate-900 mb-4">
              Propriétés Similaires
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Découvrez d'autres propriétés qui pourraient vous intéresser dans le même quartier ou avec des caractéristiques similaires.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {properties.filter(p => p.id !== property.id).slice(0, 3).map((similarProperty) => (
              <Link 
                key={similarProperty.id}
                to={`/propriete/${similarProperty.id}`}
                className="group block bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={similarProperty.image}
                    alt={similarProperty.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="text-xl font-bold text-yellow-600 mb-2">
                    {formatPriceCFACustom(similarProperty.price)}
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2 group-hover:text-slate-700 transition-colors">
                    {similarProperty.title}
                  </h3>
                  <p className="text-slate-600 text-sm mb-4">{similarProperty.location}</p>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span>{similarProperty.area} m²</span>
                    <span>{similarProperty.bedrooms} ch.</span>
                    <span>{similarProperty.bathrooms} sdb</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
