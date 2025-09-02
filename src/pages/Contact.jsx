import { useState } from 'react'
import { Phone, Envelope, MapPin, Clock, PaperPlaneTilt, Chat, WhatsappLogo, InstagramLogo, LinkedinLogo, Star, Crown, Calendar, Users, CheckCircle, Shield, Headset, Globe, Sparkle, Lightning, Trophy, Target } from '@phosphor-icons/react'

// Configurez votre identifiant Formspree dans un .env : VITE_FORMSPREE_ID=xxxxx
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID
const FORMSPREE_ENDPOINT = FORMSPREE_ID ? `https://formspree.io/f/${FORMSPREE_ID}` : null

export default function Contact() {
  const [status, setStatus] = useState('idle') // 'idle' | 'loading' | 'success' | 'error'
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')
    setError('')

    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

    try {
      if (!FORMSPREE_ENDPOINT) {
        window.location.href = `mailto:doumass124@gmail.com?subject=${encodeURIComponent(data.subject)}&body=Nom:%20${encodeURIComponent(
          data.name
        )}%0D%0AEmail:%20${encodeURIComponent(data.email)}%0D%0ATéléphone:%20${encodeURIComponent(data.phone)}%0D%0AType%20de%20projet:%20${encodeURIComponent(data.projectType)}%0D%0ABudget:%20${encodeURIComponent(data.budget)}%0D%0AQuartier:%20${encodeURIComponent(data.neighborhood)}%0D%0AMessage:%0D%0A${encodeURIComponent(
          data.message
        )}`
        setStatus('success')
        form.reset()
        return
      }

      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          _replyto: data.email,
          subject: data.subject,
          projectType: data.projectType,
          budget: data.budget,
          neighborhood: data.neighborhood,
          message: data.message,
        }),
      })

      if (!res.ok) throw new Error('Une erreur est survenue. Réessayez plus tard.')
      setStatus('success')
      form.reset()
    } catch (err) {
      setStatus('error')
      setError(err.message || 'Erreur inconnue')
    }
  }

  return (
    <>
      {/* Hero Section Ultra-Moderne */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        {/* Background sophistiqué avec parallax */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-fixed opacity-20"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=2400&auto=format&fit=crop')"
            }}
          />
          {/* Pattern géométrique moderne */}
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M50 50L25 25L50 0L75 25L50 50L75 75L50 100L25 75L50 50Z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
          {/* Gradient overlay premium */}
          <div className="absolute inset-0 bg-gradient-to-r from-senegal-green/5 via-transparent to-senegal-sahel/5"></div>
        </div>

        {/* Particules flottantes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-senegal-sahel/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>

        <div className="container relative z-10 max-w-6xl mx-auto px-4">
          <div className="text-center text-white">
            
            {/* Badge Corporate Premium */}
            <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/5 backdrop-blur-2xl border border-white/10 mb-12 shadow-2xl">
              <div className="w-3 h-3 bg-senegal-sahel rounded-full animate-pulse"></div>
              <span className="text-sm font-bold tracking-[0.2em] uppercase">Contact Premium</span>
              <Crown size={18} weight="fill" className="text-senegal-sahel" />
            </div>

            {/* Titre Monumental */}
            <h1 className="font-serif text-5xl lg:text-7xl font-bold mb-8 leading-tight">
              <span className="block bg-gradient-to-r from-white via-senegal-sahel to-white bg-clip-text text-transparent">
                Transformons Ensemble
              </span>
              <span className="block text-3xl lg:text-4xl font-light text-white/80 mt-6">
                Vos Ambitions en Réalité
              </span>
            </h1>

            {/* Description Premium */}
            <p className="text-xl lg:text-2xl text-white/70 max-w-4xl mx-auto mb-16 leading-relaxed font-light">
              Une expertise d'exception, un service sur-mesure et des résultats qui dépassent vos attentes. 
              Découvrez pourquoi les leaders font confiance à ImmoSénégal.
            </p>

            {/* Actions Rapides Premium */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <a 
                href="tel:+221768230803"
                className="group relative inline-flex items-center gap-4 px-8 py-5 rounded-2xl bg-gradient-to-r from-senegal-green via-senegal-sahel to-senegal-green text-white font-bold shadow-2xl hover:shadow-senegal-green/25 transition-all duration-500 hover:scale-105 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-senegal-green/20 to-senegal-sahel/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <Phone size={24} weight="bold" className="relative z-10" />
                <div className="relative z-10 text-left">
                  <div className="text-lg font-bold">Ligne Directe VIP</div>
                  <div className="text-sm opacity-90">Réponse immédiate</div>
                </div>
              </a>
              
              <a 
                href="https://wa.me/221768230803?text=Bonjour%20ImmoSénégal,%20je%20souhaite%20discuter%20d'un%20projet%20immobilier."
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-4 px-8 py-5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white font-bold shadow-2xl hover:shadow-white/10 transition-all duration-500 hover:scale-105 hover:bg-white/20"
              >
                <WhatsappLogo size={24} weight="bold" />
                <div className="text-left">
                  <div className="text-lg font-bold">WhatsApp Business</div>
                  <div className="text-sm opacity-90">Chat instantané</div>
                </div>
              </a>
            </div>

            {/* Métriques de Confiance */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { number: "2h", label: "Temps de réponse", icon: Lightning },
                { number: "98%", label: "Clients satisfaits", icon: Star },
                { number: "24/7", label: "Service disponible", icon: Shield },
                { number: "15ans", label: "D'expertise", icon: Trophy }
              ].map((metric, index) => {
                const IconComponent = metric.icon
                return (
                  <div key={index} className="text-center group">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors duration-300">
                      <IconComponent size={24} className="text-senegal-sahel" weight="fill" />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{metric.number}</div>
                    <div className="text-sm text-white/60 font-medium">{metric.label}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section Formulaire Ultra-Premium */}
      <section className="py-32 bg-gradient-to-b from-white to-slate-50">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            
            {/* Formulaire Principal */}
            <div className="lg:col-span-7">
              <div className="max-w-2xl">
                {/* En-tête du formulaire */}
                <div className="mb-12">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-senegal-green/5 border border-senegal-green/10 mb-6">
                    <Users size={16} weight="fill" className="text-senegal-green" />
                    <span className="text-sm font-bold text-senegal-green uppercase tracking-wide">Consultation Exclusive</span>
                  </div>
                  
                  <h2 className="font-serif text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                    Partagez Votre Vision
                  </h2>
                  
                  <p className="text-xl text-slate-600 leading-relaxed">
                    Nos experts analysent votre projet avec précision pour vous proposer 
                    des solutions sur-mesure adaptées à vos objectifs.
                  </p>
                </div>

                {/* Formulaire Moderne */}
                <form onSubmit={handleSubmit} className="space-y-8">
                  
                  {/* Section Coordonnées */}
                  <div className="p-8 bg-white rounded-3xl shadow-lg border border-slate-100">
                    <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-senegal-green/10 flex items-center justify-center">
                        <Users size={18} weight="fill" className="text-senegal-green" />
                      </div>
                      Vos Coordonnées
                    </h3>
                    
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-3">
                          Nom complet *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          className="w-full px-6 py-4 rounded-2xl border-2 border-slate-200 focus:border-senegal-green focus:ring-4 focus:ring-senegal-green/10 transition-all duration-300 text-lg bg-slate-50/50 hover:bg-white hover:shadow-lg"
                          placeholder="Prénom Nom"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-3">
                          Email professionnel *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          className="w-full px-6 py-4 rounded-2xl border-2 border-slate-200 focus:border-senegal-green focus:ring-4 focus:ring-senegal-green/10 transition-all duration-300 text-lg bg-slate-50/50 hover:bg-white hover:shadow-lg"
                          placeholder="contact@entreprise.com"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="phone" className="block text-sm font-bold text-slate-700 mb-3">
                          Téléphone *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          className="w-full px-6 py-4 rounded-2xl border-2 border-slate-200 focus:border-senegal-green focus:ring-4 focus:ring-senegal-green/10 transition-all duration-300 text-lg bg-slate-50/50 hover:bg-white hover:shadow-lg"
                          placeholder="+221 77 123 45 67"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section Projet */}
                  <div className="p-8 bg-white rounded-3xl shadow-lg border border-slate-100">
                    <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-senegal-sahel/10 flex items-center justify-center">
                        <Target size={18} weight="fill" className="text-senegal-sahel" />
                      </div>
                      Votre Projet
                    </h3>
                    
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="projectType" className="block text-sm font-bold text-slate-700 mb-3">
                          Type de projet *
                        </label>
                        <select
                          id="projectType"
                          name="projectType"
                          required
                          className="w-full px-6 py-4 rounded-2xl border-2 border-slate-200 focus:border-senegal-green focus:ring-4 focus:ring-senegal-green/10 transition-all duration-300 text-lg bg-slate-50/50 hover:bg-white hover:shadow-lg"
                        >
                          <option value="">Sélectionnez votre projet</option>
                          <option value="achat-villa-prestige">🏖️ Achat Villa de Prestige</option>
                          <option value="achat-appartement-luxe">🏙️ Achat Appartement de Luxe</option>
                          <option value="investissement-locatif">💰 Investissement Locatif</option>
                          <option value="vente-propriete">🏡 Vente de Propriété</option>
                          <option value="estimation-bien">📊 Estimation de Bien</option>
                          <option value="gestion-patrimoine">💎 Gestion de Patrimoine</option>
                          <option value="autre">✨ Autre (préciser)</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="budget" className="block text-sm font-bold text-slate-700 mb-3">
                          Budget estimé (CFA) *
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          required
                          className="w-full px-6 py-4 rounded-2xl border-2 border-slate-200 focus:border-senegal-green focus:ring-4 focus:ring-senegal-green/10 transition-all duration-300 text-lg bg-slate-50/50 hover:bg-white hover:shadow-lg"
                        >
                          <option value="">Sélectionnez votre budget</option>
                          <option value="25-50M">💰 25M - 50M CFA</option>
                          <option value="50-100M">💎 50M - 100M CFA</option>
                          <option value="100-250M">👑 100M - 250M CFA</option>
                          <option value="250-500M">🏆 250M - 500M CFA</option>
                          <option value="500M+">💫 500M+ CFA</option>
                          <option value="confidentiel">🔒 Budget confidentiel</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="neighborhood" className="block text-sm font-bold text-slate-700 mb-3">
                          Quartier(s) souhaité(s)
                        </label>
                        <input
                          id="neighborhood"
                          name="neighborhood"
                          type="text"
                          className="w-full px-6 py-4 rounded-2xl border-2 border-slate-200 focus:border-senegal-green focus:ring-4 focus:ring-senegal-green/10 transition-all duration-300 text-lg bg-slate-50/50 hover:bg-white hover:shadow-lg"
                          placeholder="Ex: Almadies, Fann Résidence, Plateau, Corniche..."
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section Message */}
                  <div className="p-8 bg-white rounded-3xl shadow-lg border border-slate-100">
                    <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-senegal-green/10 flex items-center justify-center">
                        <Chat size={18} weight="fill" className="text-senegal-green" />
                      </div>
                      Votre Message
                    </h3>
                    
                    <textarea
                      id="message"
                      name="message"
                      rows="6"
                      required
                      className="w-full px-6 py-4 rounded-2xl border-2 border-slate-200 focus:border-senegal-green focus:ring-4 focus:ring-senegal-green/10 transition-all duration-300 text-lg bg-slate-50/50 hover:bg-white hover:shadow-lg resize-none"
                      placeholder="Décrivez-nous votre projet en détail : vos objectifs, vos préférences, vos contraintes, vos questions... Plus vous nous en direz, mieux nous pourrons vous accompagner."
                    ></textarea>
                  </div>

                  {/* Bouton d'envoi Premium */}
                  <div className="text-center">
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="group relative inline-flex items-center gap-4 px-12 py-6 rounded-2xl bg-gradient-to-r from-senegal-green via-senegal-sahel to-senegal-green text-white font-bold text-xl shadow-2xl hover:shadow-senegal-green/30 transition-all duration-500 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-senegal-green/20 to-senegal-sahel/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                      
                      {status === 'loading' ? (
                        <>
                          <Sparkle size={24} weight="fill" className="relative z-10 animate-spin" />
                          <span className="relative z-10">Envoi en cours...</span>
                        </>
                      ) : (
                        <>
                          <PaperPlaneTilt size={24} weight="bold" className="relative z-10" />
                          <span className="relative z-10">Envoyer ma Demande</span>
                        </>
                      )}
                    </button>
                    
                    <p className="text-sm text-slate-500 mt-4">
                      ⚡ Réponse garantie sous 2h • 🔒 Données sécurisées
                    </p>
                  </div>

                  {/* Messages de statut */}
                  {status === 'success' && (
                    <div className="p-8 bg-gradient-to-r from-senegal-green/5 to-senegal-sahel/5 border-2 border-senegal-green/20 rounded-3xl">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-senegal-green rounded-2xl flex items-center justify-center flex-shrink-0">
                          <CheckCircle size={24} weight="fill" className="text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-senegal-green text-xl mb-2">🎉 Demande reçue avec succès !</h4>
                          <p className="text-slate-700 leading-relaxed">
                            Votre demande a été transmise à notre équipe d'experts. Un conseiller dédié vous contactera 
                            dans les 2 heures ouvrées pour un premier échange personnalisé et confidentiel.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {status === 'error' && (
                    <div className="p-8 bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-3xl">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-red-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                          <X size={24} weight="bold" className="text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-red-700 text-xl mb-2">Erreur d'envoi</h4>
                          <p className="text-red-600">{error}</p>
                          <p className="text-sm text-red-500 mt-2">Veuillez réessayer ou nous contacter directement.</p>
                        </div>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* Informations de Contact Premium */}
            <div className="lg:col-span-5">
              <div className="sticky top-8">
                
                {/* En-tête Contact */}
                <div className="mb-12">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-senegal-sahel/5 border border-senegal-sahel/10 mb-6">
                    <Shield size={16} weight="fill" className="text-senegal-sahel" />
                    <span className="text-sm font-bold text-senegal-sahel uppercase tracking-wide">Service VIP</span>
                  </div>
                  
                  <h2 className="font-serif text-4xl font-bold text-slate-900 mb-6">
                    Contactez nos Experts
                  </h2>
                  
                  <p className="text-xl text-slate-600 leading-relaxed">
                    Une équipe dédiée à votre service pour transformer vos projets en succès.
                  </p>
                </div>

                {/* Contact Cards Premium */}
                <div className="space-y-6 mb-12">
                  
                  {/* Téléphone VIP */}
                  <div className="group p-8 bg-white rounded-3xl shadow-lg border border-slate-100 hover:shadow-xl hover:border-senegal-green/20 transition-all duration-300">
                    <div className="flex items-start gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-senegal-green to-senegal-sahel flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Phone size={24} weight="fill" className="text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Ligne Directe VIP</h3>
                        <p className="text-slate-600 mb-4">Nos experts vous répondent immédiatement</p>
                        <a 
                          href="tel:+221768230803"
                          className="inline-flex items-center gap-2 text-senegal-green font-bold hover:text-senegal-sahel transition-colors text-lg"
                        >
                          <span>+221 76 823 08 03</span>
                          <Lightning size={16} weight="fill" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Email Premium */}
                  <div className="group p-8 bg-white rounded-3xl shadow-lg border border-slate-100 hover:shadow-xl hover:border-senegal-sahel/20 transition-all duration-300">
                    <div className="flex items-start gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-senegal-sahel to-senegal-yellow flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Envelope size={24} weight="fill" className="text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Email Prioritaire</h3>
                        <p className="text-slate-600 mb-4">Réponse garantie sous 2h ouvrées</p>
                        <a 
                          href="mailto:doumass124@gmail.com"
                          className="inline-flex items-center gap-2 text-senegal-sahel font-bold hover:text-senegal-green transition-colors text-lg"
                        >
                          <span>doumass124@gmail.com</span>
                          <Star size={16} weight="fill" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp Business */}
                  <div className="group p-8 bg-white rounded-3xl shadow-lg border border-slate-100 hover:shadow-xl hover:border-green-200 transition-all duration-300">
                    <div className="flex items-start gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <WhatsappLogo size={24} weight="fill" className="text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-slate-900 mb-2">WhatsApp Business</h3>
                        <p className="text-slate-600 mb-4">Chat instantané avec nos conseillers</p>
                        <a 
                          href="https://wa.me/221768230803?text=Bonjour%20ImmoSénégal,%20je%20souhaite%20discuter%20d'un%20projet%20immobilier."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-green-600 font-bold hover:text-green-700 transition-colors text-lg"
                        >
                          <span>Démarrer le chat</span>
                          <Chat size={16} weight="fill" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Bureaux */}
                  <div className="group p-8 bg-white rounded-3xl shadow-lg border border-slate-100 hover:shadow-xl hover:border-slate-200 transition-all duration-300">
                    <div className="flex items-start gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <MapPin size={24} weight="fill" className="text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Nos Bureaux</h3>
                        <div className="text-slate-600 space-y-2">
                          <div>📍 <strong>Siège:</strong> Immeuble Fahd, Plateau, Dakar</div>
                          <div>🏖️ <strong>Almadies:</strong> Résidence Les Palmiers</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Horaires */}
                  <div className="group p-8 bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl shadow-lg text-white">
                    <div className="flex items-start gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-xl flex items-center justify-center flex-shrink-0">
                        <Clock size={24} weight="fill" className="text-senegal-sahel" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2">Disponibilité</h3>
                        <div className="text-white/80 space-y-1">
                          <div>🌅 <strong>Lun-Ven:</strong> 8h00 - 20h00</div>
                          <div>🌅 <strong>Samedi:</strong> 9h00 - 18h00</div>
                          <div>🚨 <strong>Urgences:</strong> 24h/7j</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Réseaux Sociaux */}
                <div className="text-center">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">Suivez-nous</h3>
                  <div className="flex justify-center gap-4">
                    <a 
                      href="https://linkedin.com/company/immosenegal"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 shadow-lg hover:shadow-blue-500/25"
                    >
                      <LinkedinLogo size={24} weight="fill" />
                    </a>
                    <a 
                      href="https://instagram.com/immosenegal"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 shadow-lg hover:shadow-pink-500/25"
                    >
                      <InstagramLogo size={24} weight="fill" />
                    </a>
                    <a 
                      href="https://wa.me/221768230803"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 shadow-lg hover:shadow-green-500/25"
                    >
                      <WhatsappLogo size={24} weight="fill" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final Ultra-Premium */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        <div className="container max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 mb-8">
            <Calendar size={18} weight="fill" className="text-senegal-sahel" />
            <span className="text-sm font-bold tracking-wide uppercase">Consultation Gratuite</span>
            <Crown size={18} weight="fill" className="text-senegal-sahel" />
          </div>
          
          <h2 className="font-serif text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-senegal-sahel to-white bg-clip-text text-transparent">
              Prêt à Concrétiser Votre Vision ?
            </span>
          </h2>
          
          <p className="text-xl text-white/80 max-w-3xl mx-auto mb-12 leading-relaxed">
            Réservez dès maintenant votre consultation stratégique gratuite de 60 minutes 
            avec l'un de nos experts senior. Analyse personnalisée et recommandations exclusives.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href="tel:+221768230803"
              className="group relative inline-flex items-center gap-4 px-8 py-5 rounded-2xl bg-gradient-to-r from-senegal-green via-senegal-sahel to-senegal-green text-white font-bold text-lg shadow-2xl hover:shadow-senegal-green/25 transition-all duration-500 hover:scale-105 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-senegal-green/20 to-senegal-sahel/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              <Phone size={24} weight="bold" className="relative z-10" />
              <span className="relative z-10">Réserver Maintenant</span>
            </a>
            
            <a 
              href="#contact-form"
              className="group inline-flex items-center gap-4 px-8 py-5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white font-bold text-lg hover:bg-white/20 transition-all duration-300 hover:scale-105"
            >
              <Sparkle size={24} weight="bold" />
              <span>Formulaire Premium</span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}