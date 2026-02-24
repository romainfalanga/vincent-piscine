import { Layout } from '../components/Layout'

export const OffresPage = () => (
  <Layout
    title="Nos formules d'entretien piscine - Vincent Piscines Bandol"
    description="5 formules d'entretien piscine à Bandol : Tout Inclus, Sérénité, Liberté, Essentiel, Vacances. Tarifs clairs, déplacement inclus."
    currentPage="/offres"
  >
    {/* Hero */}
    <section class="bg-gradient-to-br from-pool-700 to-navy-700 py-20 px-4 relative overflow-hidden" style="background: linear-gradient(135deg, #0369a1, #1e3a8a)">
      <div class="absolute inset-0 opacity-5">
        <div class="absolute top-5 right-20 w-64 h-64 bg-white rounded-full"></div>
      </div>
      <div class="max-w-4xl mx-auto text-center relative z-10">
        <div class="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
          <i class="fas fa-list-alt"></i>
          <span>5 formules disponibles</span>
        </div>
        <h1 class="text-4xl md:text-5xl font-black text-white mb-6">
          Nos formules d'entretien <span class="text-pool-300">piscine à Bandol</span>
        </h1>
        <p class="text-pool-100 text-xl max-w-2xl mx-auto mb-8">
          Des offres claires et transparentes adaptées à vos besoins. Tous nos tarifs incluent le déplacement.
        </p>
        <div class="flex flex-wrap justify-center gap-3 text-sm text-white/80">
          <span class="flex items-center gap-1"><i class="fas fa-check text-green-400"></i>Déplacement inclus</span>
          <span class="flex items-center gap-1"><i class="fas fa-check text-green-400"></i>Devis gratuit</span>
          <span class="flex items-center gap-1"><i class="fas fa-check text-green-400"></i>Sans engagement</span>
          <span class="flex items-center gap-1"><i class="fas fa-check text-green-400"></i>Offre lancement -15%</span>
        </div>
      </div>
    </section>

    {/* Formules */}
    <section class="py-20 px-4 bg-gray-50">
      <div class="max-w-6xl mx-auto">

        {/* 1 - Tout Inclus */}
        <div class="offer-card bg-white rounded-3xl shadow-xl overflow-hidden mb-8 ring-4 ring-pool-400 relative">
          <div class="absolute top-4 right-4 bg-pool-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
            ⭐ PLUS POPULAIRE
          </div>
          <div class="bg-gradient-to-r from-pool-600 to-pool-800 p-8 text-white">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div class="text-4xl mb-3">🏆</div>
                <h2 class="text-3xl font-black mb-2">Formule Tout Inclus</h2>
                <p class="text-pool-200 text-lg">"La tranquillité absolue toute l'année"</p>
              </div>
              <div class="text-right md:text-right">
                <div class="text-5xl font-black">2 190€</div>
                <div class="text-pool-200 text-lg">TTC/an · bassin ≤5×10m</div>
                <div class="text-pool-300 text-sm mt-1">soit 182,50€/mois</div>
                <div class="mt-2 text-pool-100">2 490€/an pour bassin &gt;5×10m</div>
              </div>
            </div>
          </div>
          <div class="p-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 class="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
                  <i class="fas fa-list-check text-pool-500"></i>
                  Inclus dans la formule
                </h3>
                <ul class="space-y-3">
                  {[
                    "24 visites d'entretien et contrôle",
                    "1 remise en service printemps",
                    "1 hivernage automne",
                    "1 visite d'urgence incluse",
                    "Rapport après chaque visite"
                  ].map(item => (
                    <li class="flex items-start gap-3">
                      <i class="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0"></i>
                      <span class="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 class="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
                  <i class="fas fa-calendar-alt text-pool-500"></i>
                  Planning des visites
                </h3>
                <div class="bg-gray-50 rounded-xl p-4 space-y-2 text-sm text-gray-600">
                  <div class="flex justify-between"><span>🍂 Oct-Mar :</span><span class="font-medium">1 visite/mois</span></div>
                  <div class="flex justify-between"><span>🌸 Avr-Mai :</span><span class="font-medium">2 visites/mois</span></div>
                  <div class="flex justify-between"><span>☀️ Juin-Sep :</span><span class="font-medium">1 visite/semaine</span></div>
                  <div class="mt-3 pt-3 border-t border-gray-200 flex justify-between font-bold text-pool-700">
                    <span>Total annuel</span><span>26 visites</span>
                  </div>
                </div>
                <a href="/contact" class="btn-primary text-white w-full py-4 rounded-xl font-bold text-lg mt-4 flex items-center justify-center gap-2">
                  <i class="fas fa-file-alt"></i>
                  Choisir cette formule
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 2 - Sérénité */}
        <div class="offer-card bg-white rounded-3xl shadow-md overflow-hidden mb-8">
          <div class="bg-gradient-to-r from-indigo-600 to-indigo-800 p-8 text-white">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div class="text-4xl mb-3">😌</div>
                <h2 class="text-3xl font-black mb-2">Formule Sérénité</h2>
                <p class="text-indigo-200 text-lg">"Profitez de l'été sans vous soucier de rien"</p>
              </div>
              <div class="text-right">
                <div class="text-5xl font-black">1 890€</div>
                <div class="text-indigo-200 text-lg">TTC/an · bassin ≤5×10m</div>
                <div class="text-indigo-300 text-sm mt-1">soit 157,50€/mois</div>
                <div class="mt-2 text-indigo-100">2 190€/an pour bassin &gt;5×10m</div>
              </div>
            </div>
          </div>
          <div class="p-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 class="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
                  <i class="fas fa-list-check text-indigo-500"></i>
                  Inclus dans la formule
                </h3>
                <ul class="space-y-3">
                  {[
                    "18 visites d'entretien et contrôle",
                    "1 remise en service printemps",
                    "1 hivernage automne"
                  ].map(item => (
                    <li class="flex items-start gap-3">
                      <i class="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0"></i>
                      <span class="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 class="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
                  <i class="fas fa-calendar-alt text-indigo-500"></i>
                  Planning des visites
                </h3>
                <div class="bg-gray-50 rounded-xl p-4 space-y-2 text-sm text-gray-600">
                  <div class="flex justify-between"><span>❄️ Hiver :</span><span class="font-medium">1 contrôle</span></div>
                  <div class="flex justify-between"><span>🌸 Avr-Mai :</span><span class="font-medium">2 visites/mois</span></div>
                  <div class="flex justify-between"><span>☀️ Juin-Sep :</span><span class="font-medium">1 visite/semaine</span></div>
                  <div class="mt-3 pt-3 border-t border-gray-200 flex justify-between font-bold text-indigo-700">
                    <span>Total annuel</span><span>20 visites</span>
                  </div>
                </div>
                <a href="/contact" class="bg-indigo-600 hover:bg-indigo-700 text-white w-full py-4 rounded-xl font-bold text-lg mt-4 flex items-center justify-center gap-2 transition-colors">
                  <i class="fas fa-file-alt"></i>
                  Choisir cette formule
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3 - Liberté */}
        <div class="offer-card bg-white rounded-3xl shadow-md overflow-hidden mb-8">
          <div class="bg-gradient-to-r from-blue-500 to-blue-700 p-8 text-white">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div class="text-4xl mb-3">🗓️</div>
                <h2 class="text-3xl font-black mb-2">Formule Liberté</h2>
                <p class="text-blue-200 text-lg">"L'essentiel pour une saison réussie"</p>
              </div>
              <div class="text-right">
                <div class="text-5xl font-black">1 390€</div>
                <div class="text-blue-200 text-lg">TTC/an · bassin ≤5×10m</div>
                <div class="text-blue-300 text-sm mt-1">soit 115,83€/mois</div>
                <div class="mt-2 text-blue-100">1 590€/an pour bassin &gt;5×10m</div>
              </div>
            </div>
          </div>
          <div class="p-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 class="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
                  <i class="fas fa-list-check text-blue-500"></i>
                  Inclus dans la formule
                </h3>
                <ul class="space-y-3">
                  {[
                    "12 visites d'entretien et contrôle",
                    "1 remise en service printemps",
                    "1 hivernage automne"
                  ].map(item => (
                    <li class="flex items-start gap-3">
                      <i class="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0"></i>
                      <span class="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 class="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
                  <i class="fas fa-calendar-alt text-blue-500"></i>
                  Planning des visites
                </h3>
                <div class="bg-gray-50 rounded-xl p-4 space-y-2 text-sm text-gray-600">
                  <div class="flex justify-between"><span>☀️ Juin-Juil-Août :</span><span class="font-medium">1 visite/semaine</span></div>
                  <div class="flex justify-between"><span>🌸 Remise en service :</span><span class="font-medium">Printemps</span></div>
                  <div class="flex justify-between"><span>🍂 Hivernage :</span><span class="font-medium">Automne</span></div>
                  <div class="mt-3 pt-3 border-t border-gray-200 flex justify-between font-bold text-blue-700">
                    <span>Total annuel</span><span>14 visites</span>
                  </div>
                </div>
                <a href="/contact" class="bg-blue-600 hover:bg-blue-700 text-white w-full py-4 rounded-xl font-bold text-lg mt-4 flex items-center justify-center gap-2 transition-colors">
                  <i class="fas fa-file-alt"></i>
                  Choisir cette formule
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 4 et 5 en grille */}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* 4 - Essentiel */}
          <div class="offer-card bg-white rounded-3xl shadow-md overflow-hidden">
            <div class="bg-gradient-to-r from-teal-500 to-teal-700 p-6 text-white">
              <div class="text-3xl mb-2">✨</div>
              <h2 class="text-2xl font-black mb-1">Formule Essentiel</h2>
              <p class="text-teal-200 text-sm">"Le compromis malin"</p>
              <div class="mt-4">
                <div class="text-4xl font-black">990€</div>
                <div class="text-teal-200 text-sm">TTC/an · bassin ≤5×10m</div>
                <div class="text-teal-300 text-xs mt-0.5">soit 82,50€/mois · 1 090€ pour &gt;5×10m</div>
              </div>
            </div>
            <div class="p-6">
              <ul class="space-y-2 mb-6">
                {[
                  "4 visites entretien (mai, juin, juillet, août)",
                  "1 remise en service printemps",
                  "1 hivernage automne"
                ].map(item => (
                  <li class="flex items-start gap-2">
                    <i class="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0 text-sm"></i>
                    <span class="text-gray-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <div class="bg-teal-50 rounded-xl p-3 mb-4 text-center text-sm font-semibold text-teal-700">
                📅 6 visites au total /an
              </div>
              <a href="/contact" class="bg-teal-600 hover:bg-teal-700 text-white w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
                <i class="fas fa-file-alt"></i>
                Choisir cette formule
              </a>
            </div>
          </div>

          {/* 5 - Vacances */}
          <div class="offer-card bg-white rounded-3xl shadow-md overflow-hidden">
            <div class="bg-gradient-to-r from-cyan-500 to-cyan-700 p-6 text-white">
              <div class="text-3xl mb-2">✈️</div>
              <h2 class="text-2xl font-black mb-1">Formule Vacances</h2>
              <p class="text-cyan-200 text-sm">"Partez l'esprit tranquille"</p>
              <div class="mt-4">
                <div class="text-4xl font-black">450€</div>
                <div class="text-cyan-200 text-sm">TTC · bassin ≤5×10m</div>
                <div class="text-cyan-300 text-xs mt-0.5">490€ pour bassin &gt;5×10m</div>
              </div>
            </div>
            <div class="p-6">
              <ul class="space-y-2 mb-6">
                {[
                  "3 entretiens programmés sur 1 mois",
                  "Surveillance générale de la propriété",
                  "Arrosage des plantes inclus"
                ].map(item => (
                  <li class="flex items-start gap-2">
                    <i class="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0 text-sm"></i>
                    <span class="text-gray-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <div class="bg-cyan-50 rounded-xl p-3 mb-4 text-center text-sm font-semibold text-cyan-700">
                🏖️ Idéal résidence secondaire & Airbnb
              </div>
              <a href="/contact" class="bg-cyan-600 hover:bg-cyan-700 text-white w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
                <i class="fas fa-file-alt"></i>
                Choisir cette formule
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Ce que comprend chaque visite */}
    <section class="py-20 px-4 bg-white">
      <div class="max-w-4xl mx-auto">
        <div class="text-center mb-12">
          <div class="inline-flex items-center gap-2 bg-pool-50 text-pool-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <i class="fas fa-clipboard-check"></i>
            <span>Détail d'une visite</span>
          </div>
          <h2 class="text-3xl font-black text-gray-900 mb-4">Que comprend <span class="gradient-text">chaque visite ?</span></h2>
          <p class="text-gray-500">Un entretien manuel complet et soigné à chaque passage</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            { icon: "fas fa-brush", text: "Brossage manuel des parois" },
            { icon: "fas fa-water", text: "Passage de l'épuisette" },
            { icon: "fas fa-arrows-alt-v", text: "Aspiration du fond (balai aspirateur)" },
            { icon: "fas fa-filter", text: "Nettoyage des skimmers" },
            { icon: "fas fa-cog", text: "Nettoyage du filtre (sable ou cartouches)" },
            { icon: "fas fa-vial", text: "Contrôle équilibre de l'eau (pH, chlore, alcalinité)" },
            { icon: "fas fa-flask", text: "Remise à niveau des produits de traitement" },
            { icon: "fas fa-toolbox", text: "Contrôle du local technique" },
            { icon: "fas fa-wrench", text: "Vérification équipements (pompe, filtration, régulateurs)" },
          ].map(item => (
            <div class="flex items-center gap-3 bg-green-50 rounded-xl p-4">
              <div class="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <i class={`${item.icon} text-green-600 text-sm`}></i>
              </div>
              <span class="text-gray-700 font-medium text-sm">{item.text}</span>
            </div>
          ))}
        </div>

        <div class="bg-orange-50 border border-orange-200 rounded-2xl p-6 text-center">
          <div class="text-2xl mb-2">⚠️</div>
          <h3 class="font-bold text-orange-800 mb-2">Note importante</h3>
          <p class="text-orange-700">
            <strong>Produits chimiques NON INCLUS</strong> dans les formules.<br/>
            Fournis par le client ou facturés séparément au prix coûtant +10%.
          </p>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section class="py-16 px-4 bg-pool-50">
      <div class="max-w-2xl mx-auto text-center">
        <h2 class="text-2xl md:text-3xl font-black text-gray-900 mb-4">Besoin d'aide pour choisir ?</h2>
        <p class="text-gray-500 mb-8">Contactez-moi pour un conseil personnalisé selon votre piscine et vos habitudes.</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/contact" class="btn-primary text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2">
            <i class="fas fa-file-alt"></i>
            Devis personnalisé gratuit
          </a>
          <a href="/tarifs" class="bg-white border-2 border-pool-500 text-pool-600 px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-pool-50 transition-colors">
            <i class="fas fa-tag"></i>
            Voir tous les tarifs
          </a>
        </div>
      </div>
    </section>
  </Layout>
)
