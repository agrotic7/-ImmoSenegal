import { Link } from 'react-router-dom'
import { LinkedinLogo, InstagramLogo, Envelope, Phone, MapPin, House, ArrowRight } from '@phosphor-icons/react'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-night to-charcoal text-white relative overflow-hidden">
      {/* Motif architectural en arrière-plan */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" 
             style={{
               backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
             }}
        ></div>
      </div>

      <div className="relative z-10">
        {/* Section Newsletter Premium */}
        <div className="border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
                Restez Informé de nos Exclusivités
              </h3>
              <p className="text-white/80 mb-8">
                Recevez en avant-première nos nouvelles propriétés d'exception et nos conseils d'experts.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Votre adresse email"
                  className="flex-1 px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
                <button className="btn-gold whitespace-nowrap">
                  S'abonner
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer principal */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid gap-12 lg:grid-cols-4">
            {/* Logo et description */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-500 to-gold-700 text-white">
                  <House size={24} weight="fill" />
                </div>
                <div>
                  <div className="font-serif text-2xl font-bold">ImmoLab</div>
                  <div className="text-sm text-gold-400">Premium Real Estate</div>
                </div>
              </div>
              <p className="text-white/80 leading-relaxed mb-6">
                L'art de l'immobilier d'exception. Expertise, discrétion et accompagnement sur-mesure depuis 15 ans.
              </p>
              <div className="flex gap-3">
                <a href="#" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm hover:bg-gold-500 transition-colors" aria-label="LinkedIn">
                  <LinkedinLogo size={18} />
                </a>
                <a href="#" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm hover:bg-gold-500 transition-colors" aria-label="Instagram">
                  <InstagramLogo size={18} />
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="font-semibold text-white mb-6">Navigation</h4>
              <ul className="space-y-3">
                <li><Link to="/" className="text-white/80 hover:text-gold-400 transition-colors flex items-center gap-2 group"><ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />Accueil</Link></li>
                <li><Link to="/nos-biens" className="text-white/80 hover:text-gold-400 transition-colors flex items-center gap-2 group"><ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />Nos biens</Link></li>
                <li><Link to="/a-propos" className="text-white/80 hover:text-gold-400 transition-colors flex items-center gap-2 group"><ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />À propos</Link></li>
                <li><Link to="/contact" className="text-white/80 hover:text-gold-400 transition-colors flex items-center gap-2 group"><ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />Contact</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-white mb-6">Services</h4>
              <ul className="space-y-3 text-white/80">
                <li>Vente de prestige</li>
                <li>Achat accompagné</li>
                <li>Location premium</li>
                <li>Gestion locative</li>
                <li>Investissement conseil</li>
                <li>Estimation gratuite</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-white mb-6">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-white/80">
                  <MapPin size={18} className="text-gold-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div>Immeuble Fahd, Plateau</div>
                    <div>Dakar, Sénégal</div>
                  </div>
                </li>
                <li className="flex items-center gap-3 text-white/80">
                  <Phone size={18} className="text-gold-400 flex-shrink-0" />
                  <a href="tel:+221768230803" className="hover:text-gold-400 transition-colors">+221 76 823 08 03</a>
                </li>
                <li className="flex items-center gap-3 text-white/80">
                  <Envelope size={18} className="text-gold-400 flex-shrink-0" />
                  <a href="mailto:doumass124@gmail.com" className="hover:text-gold-400 transition-colors">doumass124@gmail.com</a>
                </li>
              </ul>
              
              <div className="mt-8 p-4 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="text-sm text-white/60 mb-2">Horaires d'ouverture</div>
                <div className="text-sm text-white/80">
                  <div>Lun - Ven: 9h00 - 19h00</div>
                  <div>Sam: 9h00 - 17h00</div>
                  <div>Dim: Sur rendez-vous</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/60">
              <div>
                © {new Date().getFullYear()} ImmoLab. Tous droits réservés. | Mentions légales | Politique de confidentialité
              </div>
              <div className="flex items-center gap-2">
                <span>Conçu avec</span>
                <span className="text-gold-400">♥</span>
                <span>Madu_Tech</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}


