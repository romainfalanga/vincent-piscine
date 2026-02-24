import { Layout } from '../components/Layout'

export const TarifsPage = () => (
  <Layout
    title="Offres & Tarifs entretien piscine Bandol — Transparents & Sans surprise"
    description="5 formules d'entretien piscine à Bandol avec tarifs complets : contrats annuels, interventions ponctuelles, remise en service, hivernage. Aucun frais caché."
    currentPage="/tarifs"
  >
    {/* ===== HERO PAGE ===== */}
    <section class="bg-white pt-14 pb-10 px-4 border-b border-gray-100">
      <div class="max-w-5xl mx-auto text-center">
        <div class="inline-flex items-center gap-2 bg-pool-50 text-pool-600 px-4 py-2 rounded-full text-sm font-semibold mb-5">
          <i class="fas fa-tag"></i>
          <span>Tarifs 100% transparents — Aucun frais caché</span>
        </div>
        <h1 class="text-4xl md:text-5xl font-black text-gray-900 mb-4">
          Nos offres & <span class="gradient-text">tarifs</span>
        </h1>
        <p class="text-gray-500 text-lg max-w-2xl mx-auto mb-6">
          Des formules claires adaptées à vos besoins. Déplacement inclus · Sans mauvaise surprise · Devis gratuit en 24h
        </p>
        {/* Ancres rapides */}
        <div class="flex flex-wrap justify-center gap-3 text-sm">
          {[
            { href: "#formules", label: "Formules annuelles", icon: "fas fa-calendar-alt" },
            { href: "#visite", label: "Détail d'une visite", icon: "fas fa-clipboard-check" },
            { href: "#ponctuel", label: "Interventions à la carte", icon: "fas fa-tools" },
            { href: "#promos", label: "Offres spéciales", icon: "fas fa-gift" },
          ].map(a => (
            <a href={a.href} class="flex items-center gap-1.5 border border-gray-200 text-gray-600 px-4 py-2 rounded-xl hover:border-pool-400 hover:text-pool-600 transition-all">
              <i class={a.icon}></i>{a.label}
            </a>
          ))}
        </div>
      </div>
    </section>

    {/* ===== OFFRE LANCEMENT ===== */}
    <div class="bg-gradient-to-r from-amber-500 to-orange-500 py-3 px-4">
      <div class="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 text-white text-center text-sm">
        <span class="font-bold text-base flex items-center gap-2"><i class="fas fa-gift"></i>Offre de lancement</span>
        <span class="text-white/80">—</span>
        <span>-15% sur le 1er contrat annuel pour les 20 premiers clients !</span>
        <a href="/contact" class="bg-white text-orange-600 px-4 py-1 rounded-full font-bold hover:bg-orange-50 transition-colors flex-shrink-0">
          J'en profite →
        </a>
      </div>
    </div>

    {/* ===== 5 FORMULES ANNUELLES ===== */}
    <section id="formules" class="py-20 px-4 bg-gray-50">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-14">
          <h2 class="text-3xl md:text-4xl font-black text-gray-900 mb-3">Formules d'entretien <span class="gradient-text">annuel</span></h2>
          <p class="text-gray-500 max-w-xl mx-auto">Choisissez la formule qui correspond à vos habitudes. Remise en service + hivernage inclus dans toutes les formules annuelles.</p>
        </div>

        {/* Grille des 5 formules */}
        <div class="space-y-6">

          {/* ---- TOUT INCLUS ---- */}
          <div class="offer-card bg-white rounded-3xl shadow-lg overflow-hidden ring-4 ring-pool-400 relative">
            <div class="absolute top-0 right-0 bg-pool-500 text-white text-xs font-bold px-4 py-1.5 rounded-bl-2xl tracking-wide">
              ⭐ PLUS POPULAIRE
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3">
              {/* Colonne prix */}
              <div class="bg-gradient-to-br from-pool-600 to-pool-800 p-8 flex flex-col justify-center text-white text-center md:text-left">
                <div class="text-4xl mb-3">🏆</div>
                <h3 class="text-2xl font-black mb-1">Tout Inclus</h3>
                <p class="text-pool-200 text-sm mb-5">"La tranquillité absolue toute l'année"</p>
                <div class="text-5xl font-black leading-none">2 190€</div>
                <div class="text-pool-200 text-sm mt-1">TTC/an · bassin ≤5×10m</div>
                <div class="text-pool-300 text-xs mt-0.5">soit 182,50€/mois</div>
                <div class="mt-3 text-sm text-pool-100 bg-pool-700/40 rounded-xl px-3 py-2">2 490€/an pour bassin &gt;5×10m</div>
                <a href="/contact" class="mt-6 bg-white text-pool-700 px-5 py-3 rounded-xl font-bold text-sm text-center hover:bg-pool-50 transition-colors">
                  Choisir cette formule →
                </a>
              </div>
              {/* Colonne inclus */}
              <div class="p-7 border-r border-gray-100">
                <h4 class="font-bold text-gray-700 text-xs uppercase tracking-widest mb-4">Ce qui est inclus</h4>
                <ul class="space-y-2.5">
                  {[
                    "24 visites d'entretien et contrôle",
                    "1 remise en service printemps",
                    "1 hivernage automne",
                    "1 visite d'urgence offerte",
                  ].map(i => (
                    <li class="flex items-start gap-2.5">
                      <i class="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0 text-sm"></i>
                      <span class="text-gray-700 text-sm">{i}</span>
                    </li>
                  ))}
                </ul>
                <div class="mt-5 bg-pool-50 rounded-xl px-4 py-2.5 text-center">
                  <span class="text-pool-700 font-bold text-lg">26 visites</span>
                  <span class="text-pool-500 text-sm"> / an</span>
                </div>
              </div>
              {/* Colonne planning */}
              <div class="p-7">
                <h4 class="font-bold text-gray-700 text-xs uppercase tracking-widest mb-4">Planning</h4>
                <div class="space-y-2.5 text-sm">
                  {[
                    ["🍂", "Oct – Mar", "1 visite / mois"],
                    ["🌸", "Avr – Mai", "2 visites / mois"],
                    ["☀️", "Juin – Sep", "1 visite / semaine"],
                  ].map(([icon, period, freq]) => (
                    <div class="flex justify-between items-center bg-gray-50 rounded-xl px-3 py-2">
                      <span class="text-gray-600">{icon} {period}</span>
                      <span class="font-semibold text-gray-800">{freq}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ---- SÉRÉNITÉ ---- */}
          <div class="offer-card bg-white rounded-3xl shadow-md overflow-hidden">
            <div class="grid grid-cols-1 md:grid-cols-3">
              <div class="bg-gradient-to-br from-indigo-600 to-indigo-800 p-8 flex flex-col justify-center text-white text-center md:text-left">
                <div class="text-4xl mb-3">😌</div>
                <h3 class="text-2xl font-black mb-1">Sérénité</h3>
                <p class="text-indigo-200 text-sm mb-5">"Profitez de l'été sans y penser"</p>
                <div class="text-5xl font-black leading-none">1 890€</div>
                <div class="text-indigo-200 text-sm mt-1">TTC/an · bassin ≤5×10m</div>
                <div class="text-indigo-300 text-xs mt-0.5">soit 157,50€/mois</div>
                <div class="mt-3 text-sm text-indigo-100 bg-indigo-700/40 rounded-xl px-3 py-2">2 190€/an pour bassin &gt;5×10m</div>
                <a href="/contact" class="mt-6 bg-white text-indigo-700 px-5 py-3 rounded-xl font-bold text-sm text-center hover:bg-indigo-50 transition-colors">
                  Choisir cette formule →
                </a>
              </div>
              <div class="p-7 border-r border-gray-100">
                <h4 class="font-bold text-gray-700 text-xs uppercase tracking-widest mb-4">Ce qui est inclus</h4>
                <ul class="space-y-2.5">
                  {[
                    "18 visites d'entretien et contrôle",
                    "1 remise en service printemps",
                    "1 hivernage automne",
                  ].map(i => (
                    <li class="flex items-start gap-2.5">
                      <i class="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0 text-sm"></i>
                      <span class="text-gray-700 text-sm">{i}</span>
                    </li>
                  ))}
                </ul>
                <div class="mt-5 bg-indigo-50 rounded-xl px-4 py-2.5 text-center">
                  <span class="text-indigo-700 font-bold text-lg">20 visites</span>
                  <span class="text-indigo-500 text-sm"> / an</span>
                </div>
              </div>
              <div class="p-7">
                <h4 class="font-bold text-gray-700 text-xs uppercase tracking-widest mb-4">Planning</h4>
                <div class="space-y-2.5 text-sm">
                  {[
                    ["❄️", "Hiver", "1 contrôle"],
                    ["🌸", "Avr – Mai", "2 visites / mois"],
                    ["☀️", "Juin – Sep", "1 visite / semaine"],
                  ].map(([icon, period, freq]) => (
                    <div class="flex justify-between items-center bg-gray-50 rounded-xl px-3 py-2">
                      <span class="text-gray-600">{icon} {period}</span>
                      <span class="font-semibold text-gray-800">{freq}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ---- LIBERTÉ ---- */}
          <div class="offer-card bg-white rounded-3xl shadow-md overflow-hidden">
            <div class="grid grid-cols-1 md:grid-cols-3">
              <div class="bg-gradient-to-br from-blue-500 to-blue-700 p-8 flex flex-col justify-center text-white text-center md:text-left">
                <div class="text-4xl mb-3">🗓️</div>
                <h3 class="text-2xl font-black mb-1">Liberté</h3>
                <p class="text-blue-200 text-sm mb-5">"L'essentiel pour une saison réussie"</p>
                <div class="text-5xl font-black leading-none">1 390€</div>
                <div class="text-blue-200 text-sm mt-1">TTC/an · bassin ≤5×10m</div>
                <div class="text-blue-300 text-xs mt-0.5">soit 115,83€/mois</div>
                <div class="mt-3 text-sm text-blue-100 bg-blue-700/40 rounded-xl px-3 py-2">1 590€/an pour bassin &gt;5×10m</div>
                <a href="/contact" class="mt-6 bg-white text-blue-700 px-5 py-3 rounded-xl font-bold text-sm text-center hover:bg-blue-50 transition-colors">
                  Choisir cette formule →
                </a>
              </div>
              <div class="p-7 border-r border-gray-100">
                <h4 class="font-bold text-gray-700 text-xs uppercase tracking-widest mb-4">Ce qui est inclus</h4>
                <ul class="space-y-2.5">
                  {[
                    "12 visites d'entretien (saison estivale)",
                    "1 remise en service printemps",
                    "1 hivernage automne",
                  ].map(i => (
                    <li class="flex items-start gap-2.5">
                      <i class="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0 text-sm"></i>
                      <span class="text-gray-700 text-sm">{i}</span>
                    </li>
                  ))}
                </ul>
                <div class="mt-5 bg-blue-50 rounded-xl px-4 py-2.5 text-center">
                  <span class="text-blue-700 font-bold text-lg">14 visites</span>
                  <span class="text-blue-500 text-sm"> / an</span>
                </div>
              </div>
              <div class="p-7">
                <h4 class="font-bold text-gray-700 text-xs uppercase tracking-widest mb-4">Planning</h4>
                <div class="space-y-2.5 text-sm">
                  {[
                    ["🌸", "Printemps", "Remise en service"],
                    ["☀️", "Juin – Août", "1 visite / semaine"],
                    ["🍂", "Automne", "Hivernage"],
                  ].map(([icon, period, freq]) => (
                    <div class="flex justify-between items-center bg-gray-50 rounded-xl px-3 py-2">
                      <span class="text-gray-600">{icon} {period}</span>
                      <span class="font-semibold text-gray-800">{freq}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ---- ESSENTIEL + VACANCES côte à côte ---- */}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Essentiel */}
            <div class="offer-card bg-white rounded-3xl shadow-md overflow-hidden flex flex-col">
              <div class="bg-gradient-to-br from-teal-500 to-teal-700 p-7 text-white">
                <div class="flex items-center justify-between">
                  <div>
                    <div class="text-3xl mb-2">✨</div>
                    <h3 class="text-xl font-black mb-0.5">Essentiel</h3>
                    <p class="text-teal-200 text-xs">"Le compromis malin"</p>
                  </div>
                  <div class="text-right">
                    <div class="text-4xl font-black">990€</div>
                    <div class="text-teal-200 text-xs">TTC/an · ≤5×10m</div>
                    <div class="text-teal-300 text-xs mt-0.5">soit 82,50€/mois</div>
                  </div>
                </div>
                <div class="mt-3 text-xs text-teal-100 bg-teal-700/40 rounded-lg px-3 py-1.5">1 090€/an pour bassin &gt;5×10m</div>
              </div>
              <div class="p-6 flex-grow">
                <ul class="space-y-2 mb-5">
                  {[
                    "4 visites (mai, juin, juillet, août)",
                    "1 remise en service printemps",
                    "1 hivernage automne",
                  ].map(i => (
                    <li class="flex items-start gap-2">
                      <i class="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0 text-xs"></i>
                      <span class="text-gray-700 text-sm">{i}</span>
                    </li>
                  ))}
                </ul>
                <div class="bg-teal-50 rounded-xl px-4 py-2 text-center text-sm font-semibold text-teal-700 mb-4">
                  📅 6 visites au total / an
                </div>
              </div>
              <div class="px-6 pb-6">
                <a href="/contact" class="bg-teal-600 hover:bg-teal-700 text-white w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors">
                  Choisir cette formule →
                </a>
              </div>
            </div>

            {/* Vacances */}
            <div class="offer-card bg-white rounded-3xl shadow-md overflow-hidden flex flex-col">
              <div class="bg-gradient-to-br from-cyan-500 to-cyan-700 p-7 text-white">
                <div class="flex items-center justify-between">
                  <div>
                    <div class="text-3xl mb-2">✈️</div>
                    <h3 class="text-xl font-black mb-0.5">Vacances</h3>
                    <p class="text-cyan-200 text-xs">"Partez l'esprit tranquille"</p>
                  </div>
                  <div class="text-right">
                    <div class="text-4xl font-black">450€</div>
                    <div class="text-cyan-200 text-xs">TTC · ≤5×10m</div>
                    <div class="text-cyan-300 text-xs mt-0.5">forfait 1 mois</div>
                  </div>
                </div>
                <div class="mt-3 text-xs text-cyan-100 bg-cyan-700/40 rounded-lg px-3 py-1.5">490€ pour bassin &gt;5×10m</div>
              </div>
              <div class="p-6 flex-grow">
                <ul class="space-y-2 mb-5">
                  {[
                    "3 entretiens programmés sur 1 mois",
                    "Surveillance de la propriété",
                    "Arrosage des plantes inclus",
                  ].map(i => (
                    <li class="flex items-start gap-2">
                      <i class="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0 text-xs"></i>
                      <span class="text-gray-700 text-sm">{i}</span>
                    </li>
                  ))}
                </ul>
                <div class="bg-cyan-50 rounded-xl px-4 py-2 text-center text-sm font-semibold text-cyan-700 mb-4">
                  🏖️ Idéal résidence secondaire &amp; Airbnb
                </div>
              </div>
              <div class="px-6 pb-6">
                <a href="/contact" class="bg-cyan-600 hover:bg-cyan-700 text-white w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors">
                  Choisir cette formule →
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Tableau récap compact */}
        <div class="mt-12 overflow-hidden rounded-2xl shadow border border-gray-100 bg-white">
          <div class="bg-gray-800 text-white px-6 py-4">
            <h3 class="font-bold text-lg">📊 Récapitulatif rapide des formules</h3>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead class="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <tr>
                  <th class="text-left px-5 py-3 font-semibold">Formule</th>
                  <th class="text-center px-5 py-3 font-semibold">≤5×10m</th>
                  <th class="text-center px-5 py-3 font-semibold">&gt;5×10m</th>
                  <th class="text-center px-5 py-3 font-semibold">Visites/an</th>
                  <th class="text-center px-5 py-3 font-semibold hidden md:table-cell">Mensuel *</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100">
                {[
                  { e: "🏆", n: "Tout Inclus", p1: "2 190€", p2: "2 490€", v: "26", m: "182,50€", top: true },
                  { e: "😌", n: "Sérénité",    p1: "1 890€", p2: "2 190€", v: "20", m: "157,50€", top: false },
                  { e: "🗓️", n: "Liberté",     p1: "1 390€", p2: "1 590€", v: "14", m: "115,83€", top: false },
                  { e: "✨", n: "Essentiel",   p1: "990€",   p2: "1 090€", v: "6",  m: "82,50€",  top: false },
                  { e: "✈️", n: "Vacances",    p1: "450€",   p2: "490€",   v: "3",  m: "—",        top: false },
                ].map((r, i) => (
                  <tr class={`${r.top ? 'bg-pool-50' : i % 2 !== 0 ? 'bg-gray-50/50' : 'bg-white'} hover:bg-pool-50/60 transition-colors`}>
                    <td class="px-5 py-3.5 font-semibold text-gray-900">
                      <span class="mr-1.5">{r.e}</span>{r.n}
                      {r.top && <span class="ml-2 bg-pool-500 text-white text-xs px-1.5 py-0.5 rounded-md">✦ Pop</span>}
                    </td>
                    <td class="px-5 py-3.5 text-center font-bold text-gray-900">{r.p1}</td>
                    <td class="px-5 py-3.5 text-center text-gray-600">{r.p2}</td>
                    <td class="px-5 py-3.5 text-center">
                      <span class="bg-pool-100 text-pool-700 font-bold px-2.5 py-1 rounded-full text-xs">{r.v}</span>
                    </td>
                    <td class="px-5 py-3.5 text-center text-gray-400 hidden md:table-cell">{r.m}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div class="px-5 py-3 bg-gray-50 text-xs text-gray-400">
            * Mensualisation possible sur les contrats annuels · Déplacement inclus partout
          </div>
        </div>
      </div>
    </section>

    {/* ===== CE QUE COMPREND CHAQUE VISITE ===== */}
    <section id="visite" class="py-20 px-4 bg-white">
      <div class="max-w-5xl mx-auto">
        <div class="text-center mb-12">
          <div class="inline-flex items-center gap-2 bg-green-50 text-green-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <i class="fas fa-clipboard-check"></i>
            <span>Ce qui est fait à chaque passage</span>
          </div>
          <h2 class="text-3xl font-black text-gray-900 mb-3">Un entretien <span class="gradient-text">manuel & complet</span></h2>
          <p class="text-gray-500 max-w-xl mx-auto">Je ne passe pas en mode express — chaque visite suit un protocole soigné.</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
          {[
            { icon: "fas fa-brush",        label: "Brossage manuel des parois" },
            { icon: "fas fa-water",        label: "Passage de l'épuisette" },
            { icon: "fas fa-arrows-alt-v", label: "Aspiration du fond" },
            { icon: "fas fa-filter",       label: "Nettoyage des skimmers" },
            { icon: "fas fa-cog",          label: "Nettoyage du filtre (sable ou cartouche)" },
            { icon: "fas fa-vial",         label: "Contrôle pH, chlore, alcalinité" },
            { icon: "fas fa-flask",        label: "Remise à niveau des produits" },
            { icon: "fas fa-toolbox",      label: "Contrôle du local technique" },
            { icon: "fas fa-wrench",       label: "Vérification pompe & filtration" },
          ].map(item => (
            <div class="flex items-center gap-3 bg-green-50/70 border border-green-100 rounded-xl p-3.5">
              <div class="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <i class={`${item.icon} text-green-600 text-sm`}></i>
              </div>
              <span class="text-gray-700 font-medium text-sm">{item.label}</span>
            </div>
          ))}
        </div>
        <div class="bg-orange-50 border border-orange-200 rounded-2xl p-5 flex items-start gap-4 max-w-2xl mx-auto">
          <i class="fas fa-exclamation-triangle text-orange-500 text-xl mt-0.5 flex-shrink-0"></i>
          <div>
            <span class="font-bold text-orange-800">Produits chimiques non inclus</span>
            <p class="text-orange-700 text-sm mt-0.5">Fournis par le client ou facturés séparément au prix coûtant +10%.</p>
          </div>
        </div>
      </div>
    </section>

    {/* ===== INTERVENTIONS PONCTUELLES ===== */}
    <section id="ponctuel" class="py-20 px-4 bg-gray-50">
      <div class="max-w-5xl mx-auto">
        <div class="text-center mb-12">
          <div class="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <i class="fas fa-tools"></i>
            <span>Sans contrat</span>
          </div>
          <h2 class="text-3xl font-black text-gray-900 mb-3">Interventions <span class="gradient-text">à la carte</span></h2>
          <p class="text-gray-500">Pas d'abonnement ? J'interviens aussi ponctuellement.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { icon: "fas fa-sync-alt",          color: "text-pool-500 bg-pool-50",     label: "Remise en service complète",           price: "150€",    note: "170€ pour >5×10m" },
            { icon: "fas fa-snowflake",         color: "text-indigo-500 bg-indigo-50", label: "Hivernage complet",                    price: "150€",    note: "170€ pour >5×10m" },
            { icon: "fas fa-percentage",        color: "text-green-500 bg-green-50",   label: "Pack Remise + Hivernage",              price: "270€",    note: "310€ pour >5×10m · -10%" },
            { icon: "fas fa-exclamation-circle",color: "text-yellow-500 bg-yellow-50", label: "Traitement eau verte (légère)",        price: "+100€",   note: "En supplément visite" },
            { icon: "fas fa-exclamation-triangle",color:"text-red-500 bg-red-50",      label: "Traitement eau verte (fond invisible)", price: "+200€",   note: "En supplément visite" },
            { icon: "fas fa-cogs",              color: "text-gray-500 bg-gray-100",    label: "Remplacement sable filtration",        price: "330€",    note: "+ prix du sable" },
            { icon: "fas fa-filter",            color: "text-purple-500 bg-purple-50", label: "Remplacement filtre complet",          price: "420€",    note: "+ prix du filtre" },
            { icon: "fas fa-search",            color: "text-teal-500 bg-teal-50",     label: "Diagnostic panne",                    price: "60€",     note: "Déduit si réparation" },
            { icon: "fas fa-bolt",              color: "text-orange-500 bg-orange-50", label: "Dépannage d'urgence",                  price: "120€/h",  note: "Intervention sous 4h" },
            { icon: "fas fa-microscope",        color: "text-pink-500 bg-pink-50",     label: "Analyse eau complète",                 price: "40€",     note: "Rapport détaillé" },
            { icon: "fas fa-broom",             color: "text-cyan-500 bg-cyan-50",     label: "Nettoyage ponctuel",                   price: "70€",     note: "90€ pour >5×10m" },
          ].map(item => (
            <div class="bg-white rounded-xl p-4 flex items-center gap-4 shadow-sm border border-gray-100 hover:border-pool-200 transition-colors">
              <div class={`w-11 h-11 ${item.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                <i class={`${item.icon} text-lg`}></i>
              </div>
              <div class="flex-grow min-w-0">
                <div class="font-semibold text-gray-900 text-sm leading-tight">{item.label}</div>
                <div class="text-xs text-gray-400 mt-0.5">{item.note}</div>
              </div>
              <div class="text-right flex-shrink-0">
                <div class="text-xl font-black text-gray-900">{item.price}</div>
                <div class="text-xs text-gray-400">TTC</div>
              </div>
            </div>
          ))}
        </div>

        {/* Options additionnelles */}
        <div class="mt-8 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 class="font-bold text-gray-900 mb-4 text-sm uppercase tracking-widest text-gray-500">Options additionnelles</h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: "fas fa-camera",  label: "Rapport photo après visite",  price: "+5€/visite",        color: "bg-pool-50 text-pool-600" },
              { icon: "fas fa-flask",   label: "Fourniture produits chimiques", price: "Prix coûtant +10%", color: "bg-green-50 text-green-600" },
              { icon: "fas fa-tint",    label: "Nettoyage HP plages piscine",  price: "150€ (≤50m²)",     color: "bg-blue-50 text-blue-600" },
            ].map(o => (
              <div class={`${o.color} rounded-xl p-4 flex items-center gap-3`}>
                <i class={`${o.icon} text-xl`}></i>
                <div>
                  <div class="font-semibold text-sm text-gray-900">{o.label}</div>
                  <div class="font-bold text-base">{o.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* ===== OFFRES SPÉCIALES ===== */}
    <section id="promos" class="py-20 px-4 bg-gradient-to-br from-amber-50 to-orange-50">
      <div class="max-w-5xl mx-auto">
        <div class="text-center mb-12">
          <div class="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <i class="fas fa-gift"></i>
            <span>Encore moins cher</span>
          </div>
          <h2 class="text-3xl font-black text-gray-900 mb-3">Offres <span class="gradient-text">spéciales</span></h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Lancement */}
          <div class="bg-white rounded-2xl p-6 shadow-lg border-2 border-amber-400">
            <div class="flex items-center gap-3 mb-5">
              <div class="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <i class="fas fa-rocket text-amber-600 text-xl"></i>
              </div>
              <div>
                <div class="font-black text-gray-900 text-lg">Offre de lancement</div>
                <div class="text-amber-600 text-sm">20 premiers clients seulement</div>
              </div>
            </div>
            <div class="text-center py-4 bg-amber-50 rounded-xl mb-5">
              <div class="text-5xl font-black text-amber-600">-15%</div>
              <div class="text-gray-500 text-sm">sur votre 1er contrat annuel</div>
            </div>
            <div class="space-y-2 text-sm text-gray-600">
              {[
                ["Liberté", "1 390€", "1 181,50€"],
                ["Sérénité", "1 890€", "1 606,50€"],
                ["Tout Inclus", "2 190€", "1 861,50€"],
              ].map(([n, old, new_]) => (
                <div class="flex justify-between items-center py-1.5 border-b border-gray-100">
                  <span class="font-medium">{n}</span>
                  <span>
                    <s class="text-gray-300 mr-2">{old}</s>
                    <strong class="text-green-600">{new_}</strong>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Autres réductions */}
          <div class="space-y-3">
            {[
              { icon: "fas fa-users",         badge: "-10%", bcolor: "bg-blue-500",   title: "Parrainage",       desc: "-10% sur renouvellement parrain · -10% sur 1er contrat filleul" },
              { icon: "fas fa-home",          badge: "-8%",  bcolor: "bg-green-500",  title: "Offre voisinage",  desc: "2 piscines+ dans la même rue ou résidence : -8% chaque contrat" },
              { icon: "fas fa-calendar-check",badge: "-5%",  bcolor: "bg-purple-500", title: "Paiement anticipé",desc: "Règlement comptant en début de saison : -5% supplémentaires" },
            ].map(r => (
              <div class="bg-white rounded-2xl p-5 flex items-center gap-4 shadow-sm border border-gray-100">
                <div class="w-11 h-11 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i class={`${r.icon} text-gray-500 text-lg`}></i>
                </div>
                <div class="flex-grow">
                  <div class="font-bold text-gray-900 text-sm">{r.title}</div>
                  <div class="text-xs text-gray-500 mt-0.5">{r.desc}</div>
                </div>
                <div class={`${r.bcolor} text-white text-lg font-black px-3 py-1.5 rounded-xl flex-shrink-0`}>{r.badge}</div>
              </div>
            ))}
            <div class="bg-white rounded-xl p-4 border border-gray-100 text-xs text-gray-400 text-center">
              <i class="fas fa-info-circle text-amber-400 mr-1"></i>
              Réductions non cumulables (sauf offre lancement + paiement anticipé)
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ===== CTA FINALE ===== */}
    <section class="py-20 px-4 text-white text-center" style="background: linear-gradient(135deg, #0369a1, #1e3a8a)">
      <div class="max-w-2xl mx-auto">
        <div class="text-5xl mb-5">🏊‍♂️</div>
        <h2 class="text-3xl md:text-4xl font-black mb-4">Prêt à démarrer ?</h2>
        <p class="text-pool-200 text-lg mb-10">Devis personnalisé gratuit · Réponse sous 2h · Sans engagement</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/contact" class="bg-white text-pool-700 px-10 py-5 rounded-2xl font-black text-lg hover:bg-pool-50 transition-colors flex items-center justify-center gap-2 shadow-xl">
            <i class="fas fa-file-alt"></i>
            Demander un devis gratuit
          </a>
          <a href="tel:+33600000000" class="bg-green-500 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-green-400 transition-colors flex items-center justify-center gap-2 shadow-xl">
            <i class="fas fa-phone"></i>
            Appeler Vincent
          </a>
        </div>
      </div>
    </section>
  </Layout>
)
