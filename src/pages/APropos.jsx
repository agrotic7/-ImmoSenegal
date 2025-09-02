import { Trophy, Star, Heart, Users, Medal, Shield, Crown, Sparkle, Lightning, Globe, Certificate, Target, CheckCircle, TrendUp, Buildings } from '@phosphor-icons/react'

export default function APropos() {
  return (
    <>
      {/* Hero Section Ultra-Professionnel */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        {/* Background sophistiqué */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-40" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
          <div className="absolute inset-0 bg-gradient-to-r from-senegal-green/10 via-transparent to-senegal-sahel/10"></div>
        </div>

        <div className="container relative z-10">
          <div className="max-w-5xl mx-auto text-center text-white">
            
            {/* Badge Corporate */}
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 mb-8">
              <div className="w-2 h-2 bg-senegal-green rounded-full animate-pulse"></div>
              <span className="text-sm font-medium tracking-wide">IMMOBILIER DE PRESTIGE DEPUIS 2008</span>
              <Crown size={16} weight="fill" className="text-senegal-sahel" />
            </div>

            {/* Titre Corporate */}
            <h1 className="font-serif text-6xl lg:text-7xl font-light mb-8 leading-tight">
              <span className="block font-bold bg-gradient-to-r from-white via-senegal-sahel to-white bg-clip-text text-transparent">
                ImmoSénégal
              </span>
              <span className="block text-3xl lg:text-4xl text-white/80 font-light mt-4">
                Excellence • Innovation • Confiance
              </span>
            </h1>

            {/* Sous-titre professionnel */}
            <p className="text-xl lg:text-2xl text-white/70 max-w-4xl mx-auto mb-12 leading-relaxed font-light">
              Leader incontesté de l'immobilier de prestige au Sénégal, nous façonnons 
              l'avenir du secteur avec une approche alliant expertise locale et standards internationaux.
            </p>

            {/* Métriques de performance */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { value: "15+", label: "Années d'Excellence", icon: Trophy },
                { value: "2.8K+", label: "Transactions Réalisées", icon: CheckCircle },
                { value: "99.2%", label: "Taux de Satisfaction", icon: Star },
                { value: "€2.1B", label: "Volume d'Affaires", icon: TrendUp }
              ].map((metric, index) => {
                const IconComponent = metric.icon
                return (
                  <div key={index} className="text-center group">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 mb-4 group-hover:bg-senegal-sahel/20 transition-all duration-300">
                      <IconComponent size={20} weight="fill" className="text-senegal-sahel" />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{metric.value}</div>
                    <div className="text-sm text-white/60 font-medium">{metric.label}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section Expertise Corporate */}
      <section className="py-24 bg-white">
        <div className="container max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Contenu */}
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-senegal-green/5 border border-senegal-green/10 mb-8">
                <Globe size={16} className="text-senegal-green" />
                <span className="text-sm font-semibold text-senegal-green tracking-wide">NOTRE EXPERTISE</span>
              </div>

              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-slate-900 mb-8 leading-tight">
                Redéfinir les Standards de l'Excellence Immobilière
              </h2>

              <div className="space-y-8 text-slate-600 text-lg leading-relaxed">
                <p>
                  Depuis notre création en 2008, ImmoSénégal s'est imposé comme le référent incontournable 
                  de l'immobilier haut de gamme au Sénégal. Notre vision stratégique et notre approche 
                  innovante ont révolutionné les pratiques du secteur.
                </p>
                
                <p>
                  Nous combinons une connaissance approfondie du marché local avec les méthodologies 
                  les plus avancées du secteur international, garantissant à nos clients un service 
                  d'exception et des résultats optimaux.
                </p>
              </div>

              {/* Points clés */}
              <div className="grid sm:grid-cols-2 gap-6 mt-12">
                {[
                  { title: "Expertise Reconnue", desc: "15 années d'expérience confirmée", icon: Medal },
                  { title: "Réseau Premium", desc: "Partenariats internationaux", icon: Globe },
                  { title: "Innovation Technologique", desc: "Outils de pointe", icon: Lightning },
                  { title: "Service Personnalisé", desc: "Accompagnement sur-mesure", icon: Heart }
                ].map((item, index) => {
                  const IconComponent = item.icon
                  return (
                    <div key={index} className="flex items-start gap-4 p-6 rounded-2xl bg-slate-50/50 border border-slate-100 hover:shadow-lg transition-all duration-300">
                      <div className="w-12 h-12 rounded-xl bg-senegal-green/10 flex items-center justify-center flex-shrink-0">
                        <IconComponent size={20} className="text-senegal-green" weight="fill" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                        <p className="text-sm text-slate-600">{item.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Visuel Corporate */}
            <div className="order-1 lg:order-2 relative">
              <div className="relative">
                {/* Image principale */}
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop"
                    alt="Bureau ImmoSénégal"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=1600&auto=format&fit=crop'
                    }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent"></div>
                </div>

                {/* Overlay statistique */}
                <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl shadow-2xl p-8 border border-slate-100">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-senegal-green mb-2">99.2%</div>
                    <div className="text-sm font-medium text-slate-600">Taux de Satisfaction</div>
                    <div className="flex justify-center mt-3 gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} weight="fill" className="text-senegal-sahel" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Badge certifié */}
                <div className="absolute -top-4 -right-4 bg-senegal-sahel rounded-full p-4 shadow-xl">
                  <Certificate size={24} weight="fill" className="text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Zones d'Excellence */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-white">
        <div className="container">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-senegal-sahel/5 border border-senegal-sahel/10 mb-8">
              <Target size={16} className="text-senegal-sahel" />
              <span className="text-sm font-semibold text-senegal-sahel tracking-wide">ZONES D'EXCELLENCE</span>
            </div>
            
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-slate-900 mb-8">
              Présence Stratégique sur le Territoire
            </h2>
            
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Une couverture complète des secteurs les plus prestigieux de Dakar, 
              avec une expertise spécialisée pour chaque zone géographique.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                zone: "Plateau Business District", 
                type: "Commercial & Bureaux Premium", 
                highlight: "Centre d'Affaires",
                stats: "200+ bureaux",
                color: "senegal-green"
              },
              { 
                zone: "Almadies Résidentiel", 
                type: "Villas de Luxe & Penthouses", 
                highlight: "Quartier Diplomatique",
                stats: "150+ propriétés",
                color: "senegal-sahel"
              },
              { 
                zone: "Fann Hock & Point E", 
                type: "Résidences Familiales Premium", 
                highlight: "Zone Résidentielle",
                stats: "300+ logements",
                color: "senegal-yellow"
              },
              { 
                zone: "Corniche Ouest", 
                type: "Appartements Vue Mer", 
                highlight: "Front de Mer",
                stats: "80+ penthouses",
                color: "senegal-green"
              },
              { 
                zone: "Mermoz & Sacré-Cœur", 
                type: "Complexes Résidentiels", 
                highlight: "Développements Modernes",
                stats: "250+ unités",
                color: "senegal-sahel"
              },
              { 
                zone: "Ouakam & Ngor", 
                type: "Propriétés d'Exception", 
                highlight: "Cadre Exclusif",
                stats: "120+ villas",
                color: "senegal-yellow"
              }
            ].map((zone, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-${zone.color}/10 border border-${zone.color}/20 mb-6`}>
                    <div className={`w-2 h-2 bg-${zone.color} rounded-full`}></div>
                    <span className={`text-xs font-semibold text-${zone.color} tracking-wide`}>{zone.highlight}</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-slate-900 mb-3">{zone.zone}</h3>
                  <p className="text-slate-600 mb-4">{zone.type}</p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-sm font-medium text-slate-500">{zone.stats}</span>
                    <div className={`w-8 h-8 rounded-lg bg-${zone.color}/10 flex items-center justify-center`}>
                      <Buildings size={16} className={`text-${zone.color}`} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Leadership */}
      <section className="py-24 bg-white">
        <div className="container max-w-6xl">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/5 border border-brand-500/10 mb-8">
              <Users size={16} className="text-brand-600" />
              <span className="text-sm font-semibold text-brand-600 tracking-wide">LEADERSHIP</span>
            </div>
            
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-slate-900 mb-8">
              Une Équipe d'Exception
            </h2>
            
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Des professionnels reconnus, alliant expertise internationale 
              et connaissance approfondie du marché sénégalais.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { 
                nom: "Amadou DIOP", 
                poste: "Président Directeur Général", 
                experience: "MBA HEC Paris • 20 ans d'expérience",
                specialite: "Stratégie & Développement International"
              },
              { 
                nom: "Fatou NDIAYE", 
                poste: "Directrice Générale Adjointe", 
                experience: "Master Sciences Po • 15 ans d'expérience",
                specialite: "Ventes de Prestige & Relations Clients VIP"
              },
              { 
                nom: "Mamadou FALL", 
                poste: "Directeur Technique & Innovation", 
                experience: "Ingénieur Polytechnique • 18 ans d'expérience",
                specialite: "Architecture & Technologies Immobilières"
              }
            ].map((membre, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-8">
                  <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-4xl font-bold text-slate-600 shadow-xl group-hover:shadow-2xl transition-all duration-300">
                    {membre.nom.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-senegal-sahel rounded-full p-2 shadow-lg">
                    <Crown size={16} weight="fill" className="text-white" />
                  </div>
                </div>
                
                <h3 className="font-serif text-2xl font-bold text-slate-900 mb-2">{membre.nom}</h3>
                <p className="text-senegal-sahel font-semibold mb-3">{membre.poste}</p>
                <p className="text-sm text-slate-500 mb-4">{membre.experience}</p>
                <p className="text-slate-600">{membre.specialite}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Engagement Corporate */}
      <section className="py-24 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="container max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8">
            <Heart size={16} weight="fill" />
            <span className="text-sm font-semibold tracking-wide">ENGAGEMENT CORPORATE</span>
          </div>
          
          <h2 className="font-serif text-4xl lg:text-5xl font-bold mb-8">
            Responsabilité Sociétale & Excellence Durable
          </h2>
          
          <p className="text-xl text-white/80 max-w-4xl mx-auto mb-16 leading-relaxed">
            Notre engagement dépasse la performance commerciale. Nous contribuons activement 
            au développement socio-économique du Sénégal à travers des initiatives durables 
            et responsables, créant de la valeur partagée pour toutes nos parties prenantes.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: "750M", unit: "CFA", label: "Investissement Local Annuel" },
              { value: "150+", unit: "", label: "Emplois Directs Créés" },
              { value: "35", unit: "Projets", label: "Initiatives Communautaires" },
              { value: "12", unit: "Bourses", label: "Programme d'Excellence Étudiante" }
            ].map((metric, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-senegal-sahel mb-2">
                  {metric.value}<span className="text-2xl text-white/60 ml-1">{metric.unit}</span>
                </div>
                <div className="text-white/70 font-medium">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}