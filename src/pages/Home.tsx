import { Layout } from '../components/Layout'

export const HomePage = () => (
  <Layout 
    title="Entretien piscine Bandol - Vincent Piscines | Votre piscine nickel !"
    description="Entretien et nettoyage de piscines à Bandol, Sanary-sur-Mer, Six-Fours. Tarifs transparents, intervention sous 24h, disponible 7j/7. Devis gratuit !"
    currentPage="/"
  >
    {/* ===== HERO ===== */}
    <section class="hero-bg min-h-screen flex items-center relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-b from-transparent to-pool-900/20"></div>
      
      {/* Animated wave */}
      <div class="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" style="display:block">
          <path fill="white" fill-opacity="1" d="M0,40L48,45C96,50,192,60,288,58C384,56,480,42,576,38C672,34,768,40,864,45C960,50,1056,54,1152,50C1248,46,1344,34,1392,28L1440,22L1440,80L1392,80C1344,80,1248,80,1152,80C1056,80,960,80,864,80C768,80,672,80,576,80C480,80,384,80,288,80C192,80,96,80,48,80L0,80Z"></path>
        </svg>
      </div>

      <div class="max-w-6xl mx-auto px-4 py-20 relative z-10">
        <div class="max-w-3xl">
          {/* Badge */}
          <div class="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
            <i class="fas fa-map-marker-alt text-pool-300"></i>
            <span>Bandol · Sanary · Six-Fours · Le Beausset</span>
          </div>

          <h1 class="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
            Entretien piscine<br/>
            <span class="text-pool-300">à Bandol</span>
          </h1>
          
          <p class="text-xl md:text-2xl text-white font-semibold mb-3">
            Votre piscine nickel, on s'occupe de tout !
          </p>
          
          <p class="text-white/90 text-lg mb-8 max-w-xl">
            Spécialiste local · Tarifs transparents · Réponse sous 2h · Disponible 7j/7
          </p>

          <div class="flex flex-col sm:flex-row gap-4 mb-10">
            <a href="/contact" class="btn-primary text-white px-8 py-4 rounded-xl font-bold text-lg text-center flex items-center justify-center gap-2">
              <i class="fas fa-file-alt"></i>
              Devis gratuit en 24h
            </a>
            <a href="/tarifs" class="btn-secondary text-white px-8 py-4 rounded-xl font-bold text-lg text-center flex items-center justify-center gap-2">
              <i class="fas fa-tag"></i>
              Voir nos tarifs
            </a>
          </div>

          {/* Stats */}
          <div class="flex flex-wrap gap-6">
            <div class="flex items-center gap-2 text-white">
              <div class="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <i class="fas fa-check text-pool-300"></i>
              </div>
              <span class="font-semibold">Devis gratuit</span>
            </div>
            <div class="flex items-center gap-2 text-white">
              <div class="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <i class="fas fa-clock text-pool-300"></i>
              </div>
              <span class="font-semibold">Réponse sous 2h</span>
            </div>
            <div class="flex items-center gap-2 text-white">
              <div class="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <i class="fas fa-shield-alt text-pool-300"></i>
              </div>
              <span class="font-semibold">RC Pro assurée</span>
            </div>
            <div class="flex items-center gap-2 text-white">
              <div class="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <i class="fas fa-star text-yellow-400"></i>
              </div>
              <span class="font-semibold">Tarifs transparents</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ===== OFFRE DE LANCEMENT ===== */}
    <section class="bg-gradient-to-r from-amber-500 to-orange-500 py-4 px-4">
      <div class="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 text-white text-center">
        <div class="flex items-center gap-2 font-bold text-lg">
          <i class="fas fa-gift"></i>
          <span>🎁 Offre de lancement</span>
        </div>
        <span class="text-white/80">—</span>
        <span class="font-medium">-15% sur votre 1er contrat annuel pour les 20 premiers clients !</span>
        <a href="/contact" class="bg-white text-orange-600 px-4 py-1.5 rounded-full font-bold text-sm hover:bg-orange-50 transition-colors">
          J'en profite →
        </a>
      </div>
    </section>

    {/* ===== POURQUOI NOUS CHOISIR ===== */}
    <section class="py-20 px-4 bg-white">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-14 reveal">
          <div class="inline-flex items-center gap-2 bg-pool-50 text-pool-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <i class="fas fa-thumbs-up"></i>
            <span>Pourquoi nous choisir ?</span>
          </div>
          <h2 class="text-3xl md:text-4xl font-black text-gray-900 mb-4">
            La différence qui fait la <span class="gradient-text">différence</span>
          </h2>
          <p class="text-gray-500 max-w-xl mx-auto">Auto-entrepreneur local, je m'engage personnellement sur chaque piscine que j'entretiens.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: "fas fa-euro-sign",
              color: "bg-green-50 text-green-600",
              title: "Transparence totale",
              desc: "Tous nos tarifs affichés publiquement. Pas de surprise, pas de frais cachés."
            },
            {
              icon: "fas fa-bolt",
              color: "bg-yellow-50 text-yellow-600", 
              title: "Réactivité maximale",
              desc: "Réponse sous 2h, intervention sous 24h. En urgence ? Sous 4h !"
            },
            {
              icon: "fas fa-map-marker-alt",
              color: "bg-pool-50 text-pool-600",
              title: "Proximité locale",
              desc: "Basé à Bandol, je connais les piscines locales et les spécificités du Var."
            },
            {
              icon: "fas fa-trophy",
              color: "bg-purple-50 text-purple-600",
              title: "Prix justes",
              desc: "Qualité professionnelle à tarif auto-entrepreneur. Le meilleur rapport qualité/prix."
            }
          ].map((item) => (
            <div class="card-hover reveal bg-white border border-gray-100 rounded-2xl p-6 shadow-sm text-center">
              <div class={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <i class={`${item.icon} text-2xl`}></i>
              </div>
              <h3 class="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
              <p class="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ===== NOS FORMULES ===== */}
    <section class="py-20 px-4 bg-gray-50">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-14 reveal">
          <div class="inline-flex items-center gap-2 bg-pool-50 text-pool-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <i class="fas fa-list-alt"></i>
            <span>Nos formules</span>
          </div>
          <h2 class="text-3xl md:text-4xl font-black text-gray-900 mb-4">
            Une formule pour <span class="gradient-text">chaque besoin</span>
          </h2>
          <p class="text-gray-500 max-w-xl mx-auto">De la tranquillité absolue au minimum essentiel, choisissez ce qui vous correspond.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { emoji: "🏆", name: "Tout Inclus", price: "2 190€", period: "/an", visits: "26 visites", color: "from-pool-600 to-pool-800", featured: true },
            { emoji: "😌", name: "Sérénité", price: "1 890€", period: "/an", visits: "20 visites", color: "from-indigo-500 to-indigo-700", featured: false },
            { emoji: "🗓️", name: "Liberté", price: "1 390€", period: "/an", visits: "14 visites", color: "from-blue-500 to-blue-700", featured: false },
            { emoji: "✨", name: "Essentiel", price: "990€", period: "/an", visits: "6 visites", color: "from-teal-500 to-teal-700", featured: false },
            { emoji: "✈️", name: "Vacances", price: "450€", period: "/mois", visits: "3 visites", color: "from-cyan-500 to-cyan-700", featured: false },
          ].map((offer) => (
            <div class={`offer-card reveal rounded-2xl overflow-hidden shadow-md ${offer.featured ? 'ring-4 ring-pool-400' : ''}`}>
              {offer.featured && (
                <div class="bg-pool-400 text-white text-xs font-bold py-1.5 text-center">
                  ⭐ PLUS POPULAIRE
                </div>
              )}
              <div class={`bg-gradient-to-br ${offer.color} p-5 text-white text-center`}>
                <div class="text-3xl mb-2">{offer.emoji}</div>
                <div class="font-bold text-lg">{offer.name}</div>
                <div class="text-3xl font-black mt-2">{offer.price}</div>
                <div class="text-white/70 text-sm">{offer.period}</div>
              </div>
              <div class="bg-white p-4 text-center">
                <div class="text-pool-600 font-semibold text-sm mb-3">{offer.visits}</div>
                <a href="/offres" class="block bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-pool-600 transition-colors">
                  Voir détails →
                </a>
              </div>
            </div>
          ))}
        </div>

        <div class="text-center mt-10">
          <a href="/offres" class="btn-primary text-white px-8 py-4 rounded-xl font-bold text-lg inline-flex items-center gap-2">
            <i class="fas fa-arrow-right"></i>
            Voir toutes nos formules en détail
          </a>
        </div>
      </div>
    </section>

    {/* ===== COMMENT ÇA MARCHE ===== */}
    <section class="py-20 px-4 bg-white">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-14 reveal">
          <div class="inline-flex items-center gap-2 bg-pool-50 text-pool-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <i class="fas fa-route"></i>
            <span>Comment ça marche ?</span>
          </div>
          <h2 class="text-3xl md:text-4xl font-black text-gray-900 mb-4">
            Simple comme <span class="gradient-text">bonjour</span>
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Line connector - desktop */}
          <div class="hidden md:block absolute top-16 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-pool-300 to-pool-500 z-0"></div>
          
          {[
            {
              step: "01",
              icon: "fas fa-phone",
              color: "bg-pool-500",
              title: "Vous nous contactez",
              desc: "Appelez, envoyez un WhatsApp ou remplissez le formulaire. Je réponds sous 2h pour convenir d'un rendez-vous."
            },
            {
              step: "02",
              icon: "fas fa-search",
              color: "bg-indigo-500",
              title: "On évalue vos besoins",
              desc: "Je visite votre piscine, évalue son état et vous propose la formule la plus adaptée avec un devis clair."
            },
            {
              step: "03",
              icon: "fas fa-swimmer",
              color: "bg-green-500",
              title: "Vous profitez !",
              desc: "Je m'occupe de tout. Votre piscine est toujours propre, équilibrée et prête à plonger !"
            }
          ].map((step) => (
            <div class="reveal text-center relative z-10">
              <div class={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                <i class={`${step.icon} text-white text-2xl`}></i>
              </div>
              <div class="text-5xl font-black text-gray-100 mb-2">{step.step}</div>
              <h3 class="text-xl font-bold text-gray-900 mb-3 -mt-4">{step.title}</h3>
              <p class="text-gray-500 leading-relaxed max-w-xs mx-auto">{step.desc}</p>
            </div>
          ))}
        </div>

        <div class="text-center mt-12">
          <a href="/contact" class="btn-primary text-white px-8 py-4 rounded-xl font-bold text-lg inline-flex items-center gap-2">
            <i class="fas fa-file-alt"></i>
            Demander un devis gratuit
          </a>
        </div>
      </div>
    </section>

    {/* ===== RÉASSURANCE ===== */}
    <section class="py-14 px-4 bg-pool-50">
      <div class="max-w-6xl mx-auto">
        <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { icon: "fas fa-file-contract", label: "Auto-entrepreneur déclaré" },
            { icon: "fas fa-shield-alt", label: "Assurance RC Pro" },
            { icon: "fas fa-calendar-check", label: "Disponible 7j/7" },
            { icon: "fas fa-bolt", label: "Intervention rapide" },
            { icon: "fas fa-tag", label: "Tarifs transparents" }
          ].map((item) => (
            <div class="reveal flex flex-col items-center text-center gap-2 p-4 bg-white rounded-xl shadow-sm">
              <div class="w-12 h-12 bg-pool-100 rounded-xl flex items-center justify-center">
                <i class={`${item.icon} text-pool-600 text-xl`}></i>
              </div>
              <span class="text-sm font-semibold text-gray-700">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ===== ZONE D'INTERVENTION ===== */}
    <section class="py-20 px-4 bg-white">
      <div class="max-w-6xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div class="reveal">
            <div class="inline-flex items-center gap-2 bg-pool-50 text-pool-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <i class="fas fa-map-marked-alt"></i>
              <span>Zone d'intervention</span>
            </div>
            <h2 class="text-3xl md:text-4xl font-black text-gray-900 mb-6">
              J'interviens dans <span class="gradient-text">toute la région</span>
            </h2>
            <p class="text-gray-500 mb-8 leading-relaxed">
              Basé à Bandol, j'interviens dans un rayon de 20km autour. Contactez-moi pour confirmer si votre commune est couverte.
            </p>
            <div class="grid grid-cols-2 gap-3">
              {[
                "📍 Bandol",
                "📍 Sanary-sur-Mer",
                "📍 Six-Fours-les-Plages",
                "📍 Le Beausset",
                "📍 La Cadière-d'Azur",
                "📍 Le Castellet"
              ].map((city) => (
                <div class="flex items-center gap-2 bg-gray-50 rounded-xl p-3 font-medium text-gray-700">
                  <span>{city}</span>
                </div>
              ))}
            </div>
            <p class="text-sm text-gray-400 mt-4">Et toutes les communes proches — contactez-moi pour vérifier</p>
            <a href="/contact" class="btn-primary text-white px-6 py-3 rounded-xl font-semibold mt-6 inline-flex items-center gap-2">
              <i class="fas fa-phone"></i>
              Vérifier ma zone
            </a>
          </div>

          <div class="reveal">
            <div class="bg-gradient-to-br from-pool-50 to-pool-100 rounded-3xl p-8 text-center shadow-inner">
              <div class="text-8xl mb-4">🗺️</div>
              <div class="text-2xl font-black text-pool-800 mb-2">Var (83)</div>
              <div class="text-pool-600 font-semibold mb-6">Côte méditerranéenne</div>
              <div class="bg-white rounded-2xl p-6 shadow-md">
                <div class="text-4xl font-black text-pool-600 mb-1">~20km</div>
                <div class="text-gray-500 text-sm">Rayon d'intervention autour de Bandol</div>
                <div class="mt-4 h-1 bg-gradient-to-r from-pool-300 to-pool-600 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ===== AVIS CLIENTS ===== */}
    <section class="py-20 px-4 bg-gray-50">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-14 reveal">
          <div class="inline-flex items-center gap-2 bg-yellow-50 text-yellow-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <i class="fas fa-star"></i>
            <span>Avis clients</span>
          </div>
          <h2 class="text-3xl md:text-4xl font-black text-gray-900 mb-4">
            Ils nous font <span class="gradient-text">confiance</span>
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Marie-Claire B.",
              city: "Bandol",
              rating: 5,
              text: "Super service ! Vincent est ponctuel, professionnel et ma piscine est impeccable. Tarifs très corrects. Je recommande sans hésiter !"
            },
            {
              name: "Pierre M.",
              city: "Sanary-sur-Mer",
              rating: 5,
              text: "Enfin un pisciniste réactif ! Il répond rapidement et s'occupe de tout. La formule Sérénité est parfaite pour nous."
            },
            {
              name: "Sophie et Luc T.",
              city: "Six-Fours",
              rating: 5,
              text: "Nous avons une résidence secondaire et la formule Vacances est exactement ce qu'il nous fallait. Piscine parfaite à chaque retour !"
            }
          ].map((review) => (
            <div class="card-hover reveal bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div class="flex gap-1 mb-4">
                {[1,2,3,4,5].map(() => <i class="fas fa-star star text-lg"></i>)}
              </div>
              <p class="text-gray-600 italic leading-relaxed mb-6">"{review.text}"</p>
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-pool-100 rounded-full flex items-center justify-center">
                  <i class="fas fa-user text-pool-500"></i>
                </div>
                <div>
                  <div class="font-bold text-gray-900 text-sm">{review.name}</div>
                  <div class="text-xs text-gray-400">{review.city}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div class="text-center mt-10">
          <p class="text-gray-400 text-sm">⭐ Les avis seront mis à jour régulièrement avec vos retours clients</p>
        </div>
      </div>
    </section>

    {/* ===== CTA FINAL ===== */}
    <section class="py-24 px-4 bg-gradient-to-br from-pool-700 to-navy-600 relative overflow-hidden" style="background: linear-gradient(135deg, #0369a1, #1e3a8a)">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-10 left-10 w-40 h-40 bg-white rounded-full"></div>
        <div class="absolute bottom-10 right-10 w-60 h-60 bg-white rounded-full"></div>
      </div>
      <div class="max-w-3xl mx-auto text-center relative z-10">
        <div class="text-5xl mb-6">🏊‍♂️</div>
        <h2 class="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
          Prêt à profiter d'une piscine impeccable ?
        </h2>
        <p class="text-pool-200 text-xl mb-10">
          Devis gratuit · Réponse sous 2h · Pas d'engagement
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/contact" class="bg-white text-pool-700 px-10 py-5 rounded-2xl font-black text-xl hover:bg-pool-50 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-3">
            <i class="fas fa-file-alt"></i>
            Demander un devis gratuit
          </a>
          <a href="tel:+33600000000" class="bg-green-500 text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-green-400 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-3">
            <i class="fas fa-phone"></i>
            Appeler Vincent
          </a>
        </div>
        <div class="mt-8 flex flex-wrap justify-center gap-6 text-white/70 text-sm">
          <span><i class="fas fa-check text-green-400 mr-1"></i>Devis 100% gratuit</span>
          <span><i class="fas fa-check text-green-400 mr-1"></i>Sans engagement</span>
          <span><i class="fas fa-check text-green-400 mr-1"></i>Réponse sous 2h</span>
          <span><i class="fas fa-check text-green-400 mr-1"></i>-15% offre lancement</span>
        </div>
      </div>
    </section>
  </Layout>
)
