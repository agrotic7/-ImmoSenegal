import { Link } from 'react-router-dom'
import { ArrowRight, Play, Star, Trophy, CheckCircle, TrendUp, Shield, Crown, Sparkle, Users, Globe, Medal, Phone, Calendar } from '@phosphor-icons/react'
import { properties } from '../data/properties'
import PropertyCard from '../components/PropertyCard'

export default function Home() {
  const featured = properties.slice(0, 3)

  return (
    <>
      {/* Hero Section Ultra-Luxe */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        {/* Background vidéo/image sophistiqué */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-fixed"
            style={{
              backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.5)), url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2400&auto=format&fit=crop')"
            }}
          />
          {/* Pattern géométrique subtil */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>

        <div className="container relative z-10">
          <div className="max-w-5xl mx-auto text-center text-white">
            
            {/* Badge Corporate Premium */}
            <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/10 backdrop-blur-2xl border border-white/20 mb-12 shadow-2xl">
              <div className="flex items-center gap-2">
                <Crown size={20} weight="fill" className="text-yellow-400" />
                <span className="text-sm font-semibold tracking-widest">LEADER IMMOBILIER SÉNÉGAL</span>
                <div className="flex gap-1 ml-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} weight="fill" className="text-yellow-400" />
                  ))}
                </div>
              </div>
            </div>

            {/* Titre Corporate Monumental */}
            <h1 className="font-serif text-6xl lg:text-8xl font-bold mb-8 leading-tight">
              <span className="block bg-gradient-to-r from-white via-yellow-200 to-white bg-clip-text text-transparent">
                L'Excellence
              </span>
              <span className="block text-4xl lg:text-5xl font-light text-white/90 mt-4">
                au Service de Vos Ambitions
              </span>
            </h1>

            {/* Sous-titre Corporate */}
            <p className="text-xl lg:text-2xl text-white/80 max-w-4xl mx-auto mb-16 leading-relaxed font-light">
              Depuis 2008, ImmoSénégal façonne l'avenir de l'immobilier de prestige au Sénégal. 
              Une expertise reconnue, des standards internationaux, une approche sur-mesure.
            </p>

            {/* Métriques de Performance */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16 max-w-4xl mx-auto">
              {[
                { value: "2.8K+", label: "Transactions Réalisées", icon: CheckCircle },
                { value: "€2.1B", label: "Volume d'Affaires", icon: TrendUp },
                { value: "99.2%", label: "Satisfaction Client", icon: Star },
                { value: "15+", label: "Années d'Excellence", icon: Trophy }
              ].map((metric, index) => {
                const IconComponent = metric.icon
                return (
                  <div key={index} className="text-center group">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 mb-4 group-hover:bg-yellow-500/20 transition-all duration-300">
                      <IconComponent size={24} weight="fill" className="text-yellow-400" />
                    </div>
                    <div className="text-4xl font-bold text-white mb-2">{metric.value}</div>
                    <div className="text-sm text-white/70 font-medium leading-tight">{metric.label}</div>
                  </div>
                )
              })}
            </div>

            {/* CTA Premium */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link 
                to="/nos-biens"
                className="group inline-flex items-center gap-4 px-10 py-5 rounded-2xl bg-gradient-to-r from-yellow-500 via-yellow-600 to-yellow-700 text-slate-900 font-bold shadow-2xl hover:shadow-yellow-500/25 transition-all duration-300 hover:scale-105 min-w-[300px] justify-center text-lg"
              >
                <span>Découvrir Notre Portfolio</span>
                <ArrowRight size={24} weight="bold" className="group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                to="/contact"
                className="group inline-flex items-center gap-4 px-10 py-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold hover:bg-white/20 transition-all duration-300 hover:scale-105 min-w-[300px] justify-center text-lg"
              >
                <Phone size={24} weight="bold" />
                <span>Consultation Gratuite</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section Propriétés Sélectionnées */}
      <section className="py-32 bg-gradient-to-br from-white to-slate-50">
        <div className="container">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-yellow-500/5 border border-yellow-500/10 mb-8">
              <Crown size={18} className="text-yellow-600" weight="fill" />
              <span className="text-sm font-bold text-yellow-700 tracking-wide">SÉLECTION EXCLUSIVE</span>
            </div>
            
            <h2 className="font-serif text-4xl lg:text-6xl font-bold text-slate-900 mb-8">
              Propriétés d'Exception
            </h2>
            
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Une sélection rigoureuse des biens les plus prestigieux, 
              choisis pour leur emplacement privilégié et leur qualité architecturale exceptionnelle.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12 mb-16">
            {featured.map((property, index) => (
              <div 
                key={property.id} 
                className="opacity-0 animate-[fadeInUp_0.8s_ease-out_forwards]"
                style={{animationDelay: `${index * 0.2}s`}}
              >
                <PropertyCard property={property} />
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link 
              to="/nos-biens"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-slate-900 text-white font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <span>Voir Tout Notre Portfolio</span>
              <ArrowRight size={20} weight="bold" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section Services Premium */}
      <section className="py-32 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="container">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 border border-white/20 mb-8">
              <Shield size={18} className="text-yellow-400" weight="fill" />
              <span className="text-sm font-bold text-white tracking-wide">SERVICES PREMIUM</span>
            </div>
            
            <h2 className="font-serif text-4xl lg:text-6xl font-bold mb-8">
              Excellence à Chaque Étape
            </h2>
            
            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Un accompagnement intégral par nos experts, de la recherche à la finalisation, 
              avec des services exclusifs pensés pour une clientèle exigeante.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              {
                icon: Users,
                title: "Conseil Patrimonial",
                description: "Stratégie d'investissement personnalisée avec nos experts certifiés",
                features: ["Analyse de marché", "Optimisation fiscale", "Projection ROI"]
              },
              {
                icon: Globe,
                title: "Réseau International",
                description: "Accès privilégié aux opportunités via notre réseau mondial",
                features: ["Partenariats exclusifs", "Veille marché", "Opportunités off-market"]
              },
              {
                icon: Crown,
                title: "Service Concierge",
                description: "Accompagnement VIP pour tous vos besoins immobiliers",
                features: ["Assistant dédié", "Disponibilité 24/7", "Services sur-mesure"]
              },
              {
                icon: Shield,
                title: "Garantie Excellence",
                description: "Engagement qualité avec garantie satisfaction totale",
                features: ["Audit qualité", "Garantie légale", "Support continu"]
              },
              {
                icon: TrendUp,
                title: "Analyse Prédictive",
                description: "Intelligence artificielle pour anticiper les tendances",
                features: ["Big Data immobilier", "Prévisions marché", "Scoring propriétés"]
              },
              {
                icon: Medal,
                title: "Certification Luxury",
                description: "Label qualité reconnu par les institutions internationales",
                features: ["Standards luxury", "Certification ISO", "Audit indépendant"]
              }
            ].map((service, index) => {
              const IconComponent = service.icon
              return (
                <div key={index} className="group">
                  <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-105">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 text-yellow-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent size={32} weight="fill" />
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                    <p className="text-white/70 mb-6 leading-relaxed">{service.description}</p>
                    
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-white/60">
                          <CheckCircle size={14} weight="fill" className="text-yellow-400 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section Témoignages Premium */}
      <section className="py-32 bg-gradient-to-br from-slate-50 to-white">
        <div className="container">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900/5 border border-slate-900/10 mb-8">
              <Star size={18} className="text-slate-700" weight="fill" />
              <span className="text-sm font-bold text-slate-800 tracking-wide">TÉMOIGNAGES CLIENTS</span>
            </div>
            
            <h2 className="font-serif text-4xl lg:text-6xl font-bold text-slate-900 mb-8">
              La Confiance de Nos Clients
            </h2>
            
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Des témoignages authentiques de clients qui ont fait confiance à notre expertise 
              pour leurs projets immobiliers les plus importants.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                name: "Amadou FALL",
                role: "Directeur Général, Groupe SONATEL",
                content: "Une expertise remarquable et un accompagnement d'exception. ImmoSénégal a transformé notre vision en réalité avec un professionnalisme exemplaire.",
                rating: 5,
                project: "Villa de prestige Almadies - 850M CFA"
              },
              {
                name: "Fatou DIAGNE",
                role: "Investisseur International",
                content: "Le niveau de service et l'attention aux détails sont incomparables. Une équipe qui comprend les enjeux du marché international.",
                rating: 5,
                project: "Portfolio immobilier - 2.1B CFA"
              },
              {
                name: "Dr. Cheikh NDIAYE",
                role: "Chirurgien, Clinique de l'Amitié",
                content: "Transparence, réactivité et résultats. Exactement ce qu'on attend d'un partenaire immobilier de confiance.",
                rating: 5,
                project: "Résidence médicale Point E - 450M CFA"
              }
            ].map((testimonial, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  {/* Rating */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} weight="fill" className="text-yellow-500" />
                    ))}
                  </div>
                  
                  {/* Content */}
                  <blockquote className="text-slate-700 mb-6 leading-relaxed italic">
                    "{testimonial.content}"
                  </blockquote>
                  
                  {/* Author */}
                  <div className="border-t border-slate-100 pt-6">
                    <div className="font-bold text-slate-900 mb-1">{testimonial.name}</div>
                    <div className="text-sm text-slate-600 mb-3">{testimonial.role}</div>
                    <div className="text-xs text-slate-500 bg-slate-50 px-3 py-1 rounded-full inline-block">
                      {testimonial.project}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final Premium */}
      <section className="py-32 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="container text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 border border-white/20 mb-12">
            <Calendar size={18} className="text-yellow-400" weight="fill" />
            <span className="text-sm font-bold text-white tracking-wide">CONSULTATION STRATÉGIQUE</span>
          </div>
          
          <h2 className="font-serif text-4xl lg:text-6xl font-bold mb-8">
            Votre Projet Commence Ici
          </h2>
          
          <p className="text-xl text-white/80 max-w-3xl mx-auto mb-12 leading-relaxed">
            Bénéficiez d'une consultation gratuite de 60 minutes avec nos experts senior. 
            Analyse personnalisée, stratégie sur-mesure et recommandations exclusives.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link 
              to="/contact"
              className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-r from-yellow-500 via-yellow-600 to-yellow-700 text-slate-900 font-bold shadow-2xl hover:shadow-yellow-500/25 transition-all duration-300 hover:scale-105 text-lg"
            >
              <Calendar size={24} weight="bold" />
              <span>Réserver ma Consultation</span>
            </Link>
            
            <a 
              href="tel:+221768230803"
              className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-white/10 border border-white/20 text-white font-bold hover:bg-white/20 transition-all duration-300 hover:scale-105 text-lg"
            >
              <Phone size={24} weight="bold" />
              <span>+221 76 823 08 03</span>
            </a>
          </div>
          
          <div className="mt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-2">Gratuit</div>
              <div className="text-white/70 text-sm">Consultation initiale</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-2">60min</div>
              <div className="text-white/70 text-sm">Analyse approfondie</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-2">24h</div>
              <div className="text-white/70 text-sm">Délai de réponse</div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}