import { Layout } from '../components/Layout'

export const AProposPage = () => (
  <Layout
    title="À propos - Vincent, votre pisciniste à Bandol"
    description="Découvrez Vincent, spécialiste de l'entretien de piscines à Bandol. Professionnel passionné, basé localement, disponible 7j/7."
    currentPage="/a-propos"
  >
    {/* Hero */}
    <section class="bg-gradient-to-br from-pool-700 to-navy-700 py-20 px-4" style="background: linear-gradient(135deg, #0369a1, #1e3a8a)">
      <div class="max-w-4xl mx-auto text-center">
        <div class="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
          <i class="fas fa-user"></i>
          <span>À propos</span>
        </div>
        <h1 class="text-4xl md:text-5xl font-black text-white mb-4">
          Bonjour, je suis <span class="text-pool-300">Vincent</span>
        </h1>
        <p class="text-pool-100 text-xl">Votre pisciniste à Bandol</p>
      </div>
    </section>

    {/* Présentation principale */}
    <section class="py-20 px-4 bg-white">
      <div class="max-w-5xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          
          {/* Photo */}
          <div class="text-center">
            <div class="relative inline-block">
              <div class="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-pool-100 to-pool-200 rounded-3xl mx-auto flex items-center justify-center shadow-2xl overflow-hidden">
                {/* Photo placeholder - à remplacer par vraie photo */}
                <div class="text-center p-8">
                  <div class="w-32 h-32 bg-pool-300 rounded-full mx-auto flex items-center justify-center mb-4">
                    <i class="fas fa-user text-white text-5xl"></i>
                  </div>
                  <div class="text-pool-700 font-bold text-lg">Vincent</div>
                  <div class="text-pool-500 text-sm">Pisciniste à Bandol</div>
                  <div class="text-xs text-pool-400 mt-2 italic">Photo à venir</div>
                </div>
              </div>
              {/* Badge */}
              <div class="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-white shadow-lg rounded-2xl px-5 py-2 flex items-center gap-2 border border-gray-100">
                <i class="fas fa-map-marker-alt text-pool-500"></i>
                <span class="font-bold text-gray-800 text-sm whitespace-nowrap">Bandol, Var (83)</span>
              </div>
            </div>

            {/* Réseaux */}
            <div class="flex justify-center gap-3 mt-10">
              <a href="#" class="w-11 h-11 bg-pool-600 rounded-xl flex items-center justify-center hover:bg-pool-500 transition-colors">
                <i class="fab fa-facebook-f text-white"></i>
              </a>
              <a href="#" class="w-11 h-11 bg-pink-500 rounded-xl flex items-center justify-center hover:bg-pink-400 transition-colors">
                <i class="fab fa-instagram text-white"></i>
              </a>
              <a href="https://wa.me/33600000000" class="w-11 h-11 bg-green-500 rounded-xl flex items-center justify-center hover:bg-green-400 transition-colors">
                <i class="fab fa-whatsapp text-white"></i>
              </a>
            </div>
          </div>

          {/* Texte */}
          <div>
            <h2 class="text-3xl font-black text-gray-900 mb-6">Vincent, votre pisciniste à Bandol</h2>
            
            <div class="prose text-gray-600 leading-relaxed space-y-4 mb-8">
              <p>
                Bonjour ! Je suis Vincent, passionné par mon métier et fier de vous accompagner dans l'entretien de votre piscine sur le secteur de Bandol et ses environs.
              </p>

              <div>
                <h3 class="font-bold text-gray-900 text-lg mb-2 flex items-center gap-2">
                  <i class="fas fa-route text-pool-500"></i>
                  Mon parcours
                </h3>
                <p class="text-gray-500 italic">
                  [À compléter avec les vraies informations de Vincent : formation, expériences professionnelles, pourquoi il a choisi ce métier, ancrage à Bandol...]
                </p>
              </div>

              <div>
                <h3 class="font-bold text-gray-900 text-lg mb-2 flex items-center gap-2">
                  <i class="fas fa-heart text-red-500"></i>
                  Ma philosophie
                </h3>
                <p>
                  Pour moi, une piscine bien entretenue, c'est avant tout votre tranquillité d'esprit et votre plaisir de baignade. Je m'engage à vous offrir un service de qualité, transparent et réactif. Basé à Bandol, je connais parfaitement les spécificités de notre région et les besoins des propriétaires de piscines locaux.
                </p>
              </div>
            </div>

            {/* Contact rapide */}
            <div class="bg-pool-50 rounded-2xl p-6 space-y-3">
              <h3 class="font-bold text-gray-900 mb-3">Me contacter directement</h3>
              <a href="tel:+33600000000" class="flex items-center gap-3 text-gray-700 hover:text-pool-600 transition-colors">
                <div class="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center">
                  <i class="fas fa-phone text-green-600"></i>
                </div>
                <span class="font-semibold">06 XX XX XX XX</span>
              </a>
              <a href="mailto:vincent@piscines-bandol.fr" class="flex items-center gap-3 text-gray-700 hover:text-pool-600 transition-colors">
                <div class="w-9 h-9 bg-pool-100 rounded-lg flex items-center justify-center">
                  <i class="fas fa-envelope text-pool-600"></i>
                </div>
                <span class="font-semibold">vincent@piscines-bandol.fr</span>
              </a>
              <a href="https://wa.me/33600000000" class="flex items-center gap-3 text-gray-700 hover:text-green-600 transition-colors">
                <div class="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center">
                  <i class="fab fa-whatsapp text-green-600"></i>
                </div>
                <span class="font-semibold">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Mes engagements */}
    <section class="py-20 px-4 bg-gray-50">
      <div class="max-w-5xl mx-auto">
        <div class="text-center mb-12">
          <div class="inline-flex items-center gap-2 bg-pool-50 text-pool-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <i class="fas fa-handshake"></i>
            <span>Mon engagement</span>
          </div>
          <h2 class="text-3xl font-black text-gray-900 mb-4">Ce que je vous promets</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              icon: "fas fa-bolt",
              color: "bg-yellow-100 text-yellow-600",
              title: "Réactivité",
              desc: "Je réponds sous 2h à chaque message ou appel. Pour les urgences, j'interviens sous 4h en haute saison."
            },
            {
              icon: "fas fa-award",
              color: "bg-pool-100 text-pool-600",
              title: "Qualité sans compromis",
              desc: "Entretien manuel soigné à chaque visite. Je ne passe pas en mode express — votre piscine mérite mieux."
            },
            {
              icon: "fas fa-handshake",
              color: "bg-green-100 text-green-600",
              title: "Relation de proximité",
              desc: "Je suis toujours disponible pour mes clients. Votre satisfaction est ma priorité absolue."
            },
            {
              icon: "fas fa-euro-sign",
              color: "bg-orange-100 text-orange-600",
              title: "Transparence totale",
              desc: "Mes tarifs sont clairs et affichés. Pas de surprise à la facturation, jamais."
            }
          ].map(item => (
            <div class="bg-white rounded-2xl p-6 shadow-sm flex items-start gap-4">
              <div class={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                <i class={`${item.icon} text-2xl`}></i>
              </div>
              <div>
                <h3 class="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
                <p class="text-gray-500 leading-relaxed text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Mes valeurs */}
    <section class="py-20 px-4 bg-white">
      <div class="max-w-5xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-black text-gray-900 mb-4">Mes <span class="gradient-text">valeurs</span></h2>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { emoji: "💪", title: "Professionnalisme", desc: "Sérieux et ponctuel à chaque intervention" },
            { emoji: "❤️", title: "Passion", desc: "Je fais ce métier parce que je l'aime vraiment" },
            { emoji: "🏠", title: "Ancrage local", desc: "Fier d'être un entrepreneur du territoire" },
            { emoji: "🤝", title: "Confiance", desc: "Relation durable avec chacun de mes clients" }
          ].map(val => (
            <div class="bg-gray-50 rounded-2xl p-6">
              <div class="text-4xl mb-3">{val.emoji}</div>
              <div class="font-bold text-gray-900 mb-2">{val.title}</div>
              <div class="text-gray-500 text-sm">{val.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Zone d'intervention */}
    <section class="py-16 px-4 bg-pool-50">
      <div class="max-w-4xl mx-auto text-center">
        <div class="inline-flex items-center gap-2 bg-white text-pool-600 px-4 py-2 rounded-full text-sm font-semibold mb-6 shadow-sm">
          <i class="fas fa-map-marked-alt"></i>
          <span>Zone d'intervention</span>
        </div>
        <h2 class="text-2xl font-black text-gray-900 mb-6">J'interviens autour de Bandol</h2>
        <div class="flex flex-wrap justify-center gap-3 mb-8">
          {[
            "📍 Bandol",
            "📍 Sanary-sur-Mer",
            "📍 Six-Fours-les-Plages",
            "📍 Le Beausset",
            "📍 La Cadière-d'Azur",
            "📍 Le Castellet"
          ].map(city => (
            <span class="bg-white border border-pool-200 text-gray-700 font-medium px-4 py-2 rounded-xl shadow-sm">{city}</span>
          ))}
        </div>
        <p class="text-gray-500 text-sm mb-8">Et toute la région proche — Contactez-moi pour confirmer votre commune</p>
        <a href="/contact" class="btn-primary text-white px-8 py-4 rounded-xl font-bold text-lg inline-flex items-center gap-2">
          <i class="fas fa-comments"></i>
          Discutons de votre projet !
        </a>
      </div>
    </section>
  </Layout>
)
