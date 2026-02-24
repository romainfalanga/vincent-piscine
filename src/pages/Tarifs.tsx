import { Layout } from '../components/Layout'

export const TarifsPage = () => (
  <Layout
    title="Tarifs entretien piscine Bandol - Transparents & Sans surprise | Vincent Piscines"
    description="Tous nos tarifs d'entretien piscine à Bandol : contrats annuels, interventions ponctuelles, remise en service, hivernage. Aucun frais caché."
    currentPage="/tarifs"
  >
    {/* Hero */}
    <section class="bg-gradient-to-br from-green-600 to-pool-700 py-20 px-4" style="background: linear-gradient(135deg, #059669, #0369a1)">
      <div class="max-w-4xl mx-auto text-center">
        <div class="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
          <i class="fas fa-tag"></i>
          <span>100% transparent — Aucun frais caché</span>
        </div>
        <h1 class="text-4xl md:text-5xl font-black text-white mb-6">
          Tarifs transparents
        </h1>
        <p class="text-green-100 text-xl max-w-2xl mx-auto">
          Tous nos prix incluent le déplacement dans la zone Bandol et environs. Ce que vous voyez, c'est ce que vous payez.
        </p>
      </div>
    </section>

    {/* Tableau contrats annuels */}
    <section class="py-20 px-4 bg-white">
      <div class="max-w-5xl mx-auto">
        <div class="text-center mb-12">
          <div class="inline-flex items-center gap-2 bg-pool-50 text-pool-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <i class="fas fa-calendar-alt"></i>
            <span>Contrats annuels</span>
          </div>
          <h2 class="text-3xl font-black text-gray-900 mb-4">Nos formules annuelles</h2>
          <p class="text-gray-500">Déplacement inclus · Résiliation possible</p>
        </div>

        {/* Desktop table */}
        <div class="hidden md:block overflow-hidden rounded-2xl shadow-lg border border-gray-100">
          <table class="w-full">
            <thead>
              <tr class="bg-gradient-to-r from-pool-600 to-pool-800 text-white">
                <th class="text-left px-6 py-4 font-bold">Formule</th>
                <th class="text-center px-6 py-4 font-bold">Bassin ≤5×10m</th>
                <th class="text-center px-6 py-4 font-bold">Bassin &gt;5×10m</th>
                <th class="text-center px-6 py-4 font-bold">Visites/an</th>
                <th class="text-center px-6 py-4 font-bold"></th>
              </tr>
            </thead>
            <tbody>
              {[
                { emoji: "🏆", name: "Tout Inclus", price1: "2 190€", price2: "2 490€", visits: "26", featured: true },
                { emoji: "😌", name: "Sérénité", price1: "1 890€", price2: "2 190€", visits: "20", featured: false },
                { emoji: "🗓️", name: "Liberté", price1: "1 390€", price2: "1 590€", visits: "14", featured: false },
                { emoji: "✨", name: "Essentiel", price1: "990€", price2: "1 090€", visits: "6", featured: false },
                { emoji: "✈️", name: "Vacances", price1: "450€", price2: "490€", visits: "3", featured: false },
              ].map((row, i) => (
                <tr class={`border-b border-gray-100 ${row.featured ? 'bg-pool-50' : i % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-pool-50 transition-colors`}>
                  <td class="px-6 py-4">
                    <span class="mr-2">{row.emoji}</span>
                    <span class={`font-semibold ${row.featured ? 'text-pool-700' : 'text-gray-800'}`}>{row.name}</span>
                    {row.featured && <span class="ml-2 bg-pool-500 text-white text-xs px-2 py-0.5 rounded-full">Populaire</span>}
                  </td>
                  <td class="px-6 py-4 text-center">
                    <span class="text-2xl font-black text-gray-900">{row.price1}</span>
                    <span class="text-gray-400 text-xs ml-1">TTC/an</span>
                  </td>
                  <td class="px-6 py-4 text-center">
                    <span class="text-2xl font-black text-gray-700">{row.price2}</span>
                    <span class="text-gray-400 text-xs ml-1">TTC/an</span>
                  </td>
                  <td class="px-6 py-4 text-center">
                    <span class="bg-pool-100 text-pool-700 font-bold px-3 py-1 rounded-full text-sm">{row.visits} visites</span>
                  </td>
                  <td class="px-6 py-4 text-center">
                    <a href="/contact" class="btn-primary text-white px-4 py-2 rounded-lg font-semibold text-sm">
                      Choisir
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div class="md:hidden space-y-4">
          {[
            { emoji: "🏆", name: "Tout Inclus", price1: "2 190€", price2: "2 490€", visits: "26", featured: true },
            { emoji: "😌", name: "Sérénité", price1: "1 890€", price2: "2 190€", visits: "20", featured: false },
            { emoji: "🗓️", name: "Liberté", price1: "1 390€", price2: "1 590€", visits: "14", featured: false },
            { emoji: "✨", name: "Essentiel", price1: "990€", price2: "1 090€", visits: "6", featured: false },
            { emoji: "✈️", name: "Vacances", price1: "450€", price2: "490€", visits: "3", featured: false },
          ].map(row => (
            <div class={`rounded-2xl p-5 border ${row.featured ? 'border-pool-400 bg-pool-50 shadow-lg' : 'border-gray-200 bg-white shadow-sm'}`}>
              <div class="flex justify-between items-center mb-3">
                <span class="text-lg font-bold text-gray-900">{row.emoji} {row.name}</span>
                <span class="bg-pool-100 text-pool-700 font-bold px-2 py-1 rounded-full text-xs">{row.visits} visites</span>
              </div>
              <div class="flex justify-between text-sm">
                <div><span class="text-gray-400">≤5×10m :</span> <span class="font-black text-xl text-gray-900">{row.price1}</span><span class="text-gray-400 text-xs">/an</span></div>
                <div><span class="text-gray-400">&gt;5×10m :</span> <span class="font-black text-xl text-gray-700">{row.price2}</span><span class="text-gray-400 text-xs">/an</span></div>
              </div>
              <a href="/contact" class="btn-primary text-white w-full py-3 rounded-xl font-bold text-sm mt-3 flex items-center justify-center gap-2">
                Choisir cette formule →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Interventions ponctuelles */}
    <section class="py-20 px-4 bg-gray-50">
      <div class="max-w-5xl mx-auto">
        <div class="text-center mb-12">
          <div class="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <i class="fas fa-tools"></i>
            <span>À la carte</span>
          </div>
          <h2 class="text-3xl font-black text-gray-900 mb-4">Interventions ponctuelles</h2>
          <p class="text-gray-500">Pas de contrat ? Je peux intervenir à la carte.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { icon: "fas fa-sync-alt", color: "text-pool-500 bg-pool-50", label: "Remise en service complète", price: "150€", note: "170€ pour >5×10m" },
            { icon: "fas fa-snowflake", color: "text-indigo-500 bg-indigo-50", label: "Hivernage complet", price: "150€", note: "170€ pour >5×10m" },
            { icon: "fas fa-percentage", color: "text-green-500 bg-green-50", label: "Pack Remise + Hivernage", price: "270€", note: "310€ pour >5×10m · Économie -10%" },
            { icon: "fas fa-exclamation-circle", color: "text-yellow-500 bg-yellow-50", label: "Traitement eau verte (légère)", price: "+100€", note: "En supplément visite" },
            { icon: "fas fa-exclamation-triangle", color: "text-red-500 bg-red-50", label: "Traitement eau verte (fond invisible)", price: "+200€", note: "En supplément visite" },
            { icon: "fas fa-cogs", color: "text-gray-500 bg-gray-100", label: "Remplacement sable filtration", price: "330€", note: "+ prix du sable" },
            { icon: "fas fa-filter", color: "text-purple-500 bg-purple-50", label: "Remplacement filtre complet", price: "420€", note: "+ prix du filtre" },
            { icon: "fas fa-search", color: "text-teal-500 bg-teal-50", label: "Diagnostic panne", price: "60€", note: "Déduit si réparation" },
            { icon: "fas fa-bolt", color: "text-orange-500 bg-orange-50", label: "Dépannage d'urgence", price: "120€/h", note: "Intervention sous 4h" },
            { icon: "fas fa-microscope", color: "text-pink-500 bg-pink-50", label: "Analyse eau complète", price: "40€", note: "Rapport détaillé" },
            { icon: "fas fa-broom", color: "text-cyan-500 bg-cyan-50", label: "Nettoyage ponctuel", price: "70€", note: "90€ pour >5×10m" },
          ].map(item => (
            <div class="bg-white rounded-xl p-4 flex items-center gap-4 shadow-sm border border-gray-100 hover:border-pool-200 transition-colors">
              <div class={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                <i class={`${item.icon} text-xl`}></i>
              </div>
              <div class="flex-grow">
                <div class="font-semibold text-gray-900 text-sm">{item.label}</div>
                <div class="text-xs text-gray-400 mt-0.5">{item.note}</div>
              </div>
              <div class="text-right flex-shrink-0">
                <div class="text-2xl font-black text-gray-900">{item.price}</div>
                <div class="text-xs text-gray-400">TTC</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Options additionnelles */}
    <section class="py-16 px-4 bg-white">
      <div class="max-w-4xl mx-auto">
        <div class="text-center mb-10">
          <h2 class="text-2xl font-black text-gray-900 mb-2">Options & Services additionnels</h2>
          <p class="text-gray-500 text-sm">À ajouter à votre formule</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: "fas fa-camera", color: "text-pool-600 bg-pool-50", label: "Rapport photo après chaque visite", price: "+5€/visite" },
            { icon: "fas fa-flask", color: "text-green-600 bg-green-50", label: "Fourniture produits chimiques", price: "Prix coûtant +10%" },
            { icon: "fas fa-tint", color: "text-blue-600 bg-blue-50", label: "Nettoyage haute pression plages", price: "150€ (≤50m²)" },
          ].map(item => (
            <div class={`${item.color} rounded-2xl p-5 text-center border border-gray-100`}>
              <div class="text-3xl mb-3"><i class={item.icon}></i></div>
              <div class="font-semibold text-gray-900 text-sm mb-2">{item.label}</div>
              <div class="text-lg font-black text-gray-800">{item.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Offres spéciales */}
    <section class="py-20 px-4 bg-gradient-to-br from-amber-50 to-orange-50">
      <div class="max-w-5xl mx-auto">
        <div class="text-center mb-12">
          <div class="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <i class="fas fa-gift"></i>
            <span>Offres spéciales</span>
          </div>
          <h2 class="text-3xl font-black text-gray-900 mb-4">Économisez encore plus !</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Offre de lancement */}
          <div class="bg-white rounded-2xl p-6 shadow-lg border-2 border-amber-400">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <i class="fas fa-rocket text-amber-600 text-xl"></i>
              </div>
              <div>
                <div class="font-black text-gray-900 text-lg">Offre de lancement</div>
                <div class="text-amber-600 text-sm font-medium">20 premiers clients seulement !</div>
              </div>
            </div>
            <div class="text-center py-4 bg-amber-50 rounded-xl mb-4">
              <div class="text-5xl font-black text-amber-600">-15%</div>
              <div class="text-gray-600">sur votre 1er contrat annuel</div>
            </div>
            <div class="space-y-2 text-sm text-gray-600">
              <div class="flex justify-between"><span>Liberté :</span><span><s class="text-gray-400">1 390€</s> → <strong class="text-green-600">1 181,50€</strong></span></div>
              <div class="flex justify-between"><span>Sérénité :</span><span><s class="text-gray-400">1 890€</s> → <strong class="text-green-600">1 606,50€</strong></span></div>
              <div class="flex justify-between"><span>Tout Inclus :</span><span><s class="text-gray-400">2 190€</s> → <strong class="text-green-600">1 861,50€</strong></span></div>
            </div>
          </div>

          {/* Autres offres */}
          <div class="space-y-4">
            {[
              {
                icon: "fas fa-users",
                color: "bg-blue-50 text-blue-600",
                title: "Parrainage",
                badge: "-10%",
                badgeColor: "bg-blue-500",
                desc: "-10% sur renouvellement pour le parrain · -10% sur 1er contrat pour le filleul"
              },
              {
                icon: "fas fa-home",
                color: "bg-green-50 text-green-600",
                title: "Offre voisinage",
                badge: "-8%",
                badgeColor: "bg-green-500",
                desc: "2+ piscines dans la même rue ou résidence : -8% sur chaque contrat"
              },
              {
                icon: "fas fa-calendar-check",
                color: "bg-purple-50 text-purple-600",
                title: "Paiement anticipé",
                badge: "-5%",
                badgeColor: "bg-purple-500",
                desc: "Paiement comptant en début de saison : -5% supplémentaires"
              }
            ].map(offer => (
              <div class="bg-white rounded-xl p-4 flex items-center gap-4 shadow-sm border border-gray-100">
                <div class={`w-12 h-12 ${offer.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <i class={`${offer.icon} text-xl`}></i>
                </div>
                <div class="flex-grow">
                  <div class="font-bold text-gray-900 text-sm mb-1">{offer.title}</div>
                  <div class="text-xs text-gray-500">{offer.desc}</div>
                </div>
                <div class={`${offer.badgeColor} text-white text-lg font-black px-3 py-1.5 rounded-xl flex-shrink-0`}>
                  {offer.badge}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div class="bg-white rounded-2xl p-6 mt-6 border border-amber-200">
          <div class="text-center text-sm text-gray-500">
            <i class="fas fa-info-circle text-amber-500 mr-2"></i>
            Les réductions ne sont pas cumulables entre elles, sauf offre de lancement + paiement anticipé.
          </div>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section class="py-16 px-4 bg-gradient-to-r from-pool-700 to-navy-700 text-white text-center" style="background: linear-gradient(135deg, #0369a1, #1e3a8a)">
      <div class="max-w-2xl mx-auto">
        <h2 class="text-3xl font-black mb-4">Prêt à démarrer ?</h2>
        <p class="text-pool-200 mb-8 text-lg">Devis personnalisé gratuit — Réponse sous 2h</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/contact" class="bg-white text-pool-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-pool-50 transition-colors flex items-center justify-center gap-2">
            <i class="fas fa-file-alt"></i>
            Demander un devis
          </a>
          <a href="tel:+33600000000" class="bg-green-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-400 transition-colors flex items-center justify-center gap-2">
            <i class="fas fa-phone"></i>
            Appeler maintenant
          </a>
        </div>
      </div>
    </section>
  </Layout>
)
