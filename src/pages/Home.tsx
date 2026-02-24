import { Layout } from '../components/Layout'

export const HomePage = () => (
  <Layout
    title="Entretien piscine Bandol — Vincent Piscines | Votre piscine nickel !"
    description="Pisciniste local à Bandol. Entretien, nettoyage, remise en service, hivernage. Tarifs transparents affichés, réponse sous 2h, disponible 7j/7. Devis gratuit !"
  >

    {/* ══════════════════════════════════════════
        #ACCUEIL — HERO
    ══════════════════════════════════════════ */}
    <section id="accueil" class="hero-bg min-h-[95vh] flex items-center relative overflow-hidden">

      {/* Vague de transition vers le blanc */}
      <div class="absolute bottom-0 left-0 right-0 z-10 pointer-events-none">
        <svg viewBox="0 0 1440 90" xmlns="http://www.w3.org/2000/svg" style="display:block">
          <path fill="white" d="M0,65L80,58C160,51,320,37,480,35C640,33,800,43,960,48C1120,53,1280,41,1360,35L1440,29L1440,90L0,90Z"/>
        </svg>
      </div>

      <div class="relative z-10 max-w-6xl mx-auto px-6 py-32 w-full">
        <div class="max-w-[560px]">

          <div class="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full text-sm font-medium mb-8">
            <i class="fas fa-map-marker-alt" style="color:#7dd3fc;font-size:12px"></i>
            Bandol · Sanary · Six-Fours · Le Beausset
          </div>

          <h1 class="text-4xl md:text-[3.4rem] font-black text-white leading-[1.1] mb-5 drop-shadow-md">
            Entretien<br/>
            <span style="color:#7dd3fc">piscine</span><br/>
            à Bandol
          </h1>

          <p class="text-xl font-semibold text-white mb-2 drop-shadow-sm">
            Votre piscine nickel, on s'occupe de tout !
          </p>
          <p class="text-white/80 text-base mb-10 leading-relaxed">
            Pisciniste local indépendant · Tarifs affichés · Réponse sous 2h · 7j/7 en saison
          </p>

          <div class="flex flex-col sm:flex-row gap-4 mb-10">
            <button onclick="smoothNav('#contact')" class="btn-primary text-white px-8 py-4 rounded-2xl font-bold text-base shadow-xl justify-center">
              <i class="fas fa-file-alt" style="font-size:14px"></i>
              Devis gratuit en 24h
            </button>
            <button onclick="smoothNav('#nos-tarifs')" class="btn-outline-white px-8 py-4 rounded-2xl font-bold text-base justify-center">
              <i class="fas fa-tag" style="font-size:14px"></i>
              Voir nos tarifs
            </button>
          </div>

          <div class="flex flex-wrap gap-2.5">
            {[
              { icon: "fas fa-check-circle", label: "Devis gratuit",       c: "#7dd3fc" },
              { icon: "fas fa-clock",        label: "Réponse sous 2h",     c: "#7dd3fc" },
              { icon: "fas fa-shield-alt",   label: "RC Pro assurée",      c: "#7dd3fc" },
              { icon: "fas fa-star",         label: "Tarifs transparents", c: "#fbbf24" },
            ].map(b => (
              <div class="flex items-center gap-2 bg-black/25 backdrop-blur-sm text-white text-sm px-3 py-1.5 rounded-full border border-white/15">
                <i class={b.icon} style={`color:${b.c};font-size:11px`}></i>
                {b.label}
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>

    {/* ── Bandeau offre de lancement ── */}
    <div class="bg-gradient-to-r from-amber-500 to-orange-500 py-3 px-4">
      <div class="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 text-white text-sm text-center">
        <span class="font-bold flex items-center gap-2 text-base"><i class="fas fa-gift"></i>Offre de lancement</span>
        <span class="text-white/75">—</span>
        <span>-15% sur le 1er contrat annuel pour les 20 premiers clients !</span>
        <button onclick="smoothNav('#contact')" class="bg-white text-orange-600 px-4 py-1 rounded-full font-bold hover:bg-orange-50 transition-colors flex-shrink-0">
          J'en profite →
        </button>
      </div>
    </div>

    {/* ══════════════════════════════════════════
        #SERVICES — Pourquoi + Comment ça marche
    ══════════════════════════════════════════ */}
    <section id="services" class="py-20 px-4 bg-white">
      <div class="max-w-6xl mx-auto">

        {/* Pourquoi nous choisir */}
        <div class="text-center mb-14">
          <div class="reveal section-badge"><i class="fas fa-thumbs-up"></i>Pourquoi nous choisir ?</div>
          <h2 class="reveal text-3xl md:text-4xl font-black text-gray-900 mb-4">
            La différence qui fait la <span class="gradient-text">différence</span>
          </h2>
          <p class="reveal text-gray-500 max-w-xl mx-auto">Auto-entrepreneur local, je m'engage personnellement sur chaque piscine.</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {[
            { icon: "fas fa-euro-sign",      color: "bg-green-50 text-green-600",  title: "Transparence totale",   desc: "Tous les tarifs affichés publiquement. Pas de surprise, jamais." },
            { icon: "fas fa-bolt",           color: "bg-yellow-50 text-yellow-600",title: "Réactivité maximale",  desc: "Réponse sous 2h, intervention sous 24h. Urgence ? Sous 4h !" },
            { icon: "fas fa-map-marker-alt", color: "bg-pool-50 text-pool-600",    title: "Proximité locale",     desc: "Basé à Bandol, je connais les piscines et les spécificités du Var." },
            { icon: "fas fa-trophy",         color: "bg-purple-50 text-purple-600",title: "Prix justes",          desc: "Qualité pro, tarif auto-entrepreneur. Le meilleur rapport qualité/prix." },
          ].map(item => (
            <div class="card-hover reveal bg-white border border-gray-100 rounded-2xl p-6 shadow-sm text-center">
              <div class={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <i class={`${item.icon} text-2xl`}></i>
              </div>
              <h3 class="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
              <p class="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Séparateur */}
        <div class="border-t border-gray-100 mb-20"></div>

        {/* Comment ça marche */}
        <div class="text-center mb-14">
          <div class="reveal section-badge"><i class="fas fa-route"></i>Comment ça marche ?</div>
          <h2 class="reveal text-3xl md:text-4xl font-black text-gray-900 mb-4">
            Simple comme <span class="gradient-text">bonjour</span>
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
          <div class="hidden md:block absolute top-[52px] left-[calc(33%+24px)] right-[calc(33%+24px)] h-px bg-gradient-to-r from-pool-300 to-pool-400 z-0"></div>
          {[
            { n: "01", icon: "fas fa-phone",   color: "bg-pool-500",   title: "Vous nous contactez", desc: "Appelez, WhatsApp ou formulaire. Je réponds sous 2h pour fixer un rendez-vous." },
            { n: "02", icon: "fas fa-search",  color: "bg-indigo-500", title: "On évalue vos besoins", desc: "Je visite, évalue l'état de la piscine et vous propose la formule la mieux adaptée." },
            { n: "03", icon: "fas fa-swimmer", color: "bg-green-500",  title: "Vous profitez !", desc: "Je gère tout. Votre piscine reste propre, équilibrée et prête à l'usage." },
          ].map(s => (
            <div class="reveal text-center relative z-10">
              <div class={`w-[52px] h-[52px] ${s.color} rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg`}>
                <i class={`${s.icon} text-white text-xl`}></i>
              </div>
              <div class="text-5xl font-black text-gray-100 mb-1 leading-none">{s.n}</div>
              <h3 class="text-lg font-bold text-gray-900 mb-2 -mt-3">{s.title}</h3>
              <p class="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">{s.desc}</p>
            </div>
          ))}
        </div>

        <div class="text-center mt-10">
          <button onclick="smoothNav('#contact')" class="btn-primary text-white px-8 py-4 rounded-xl font-bold text-base">
            <i class="fas fa-file-alt" style="font-size:13px"></i>Demander un devis gratuit
          </button>
        </div>
      </div>
    </section>

    {/* Badges réassurance */}
    <div class="py-10 px-4 bg-pool-50">
      <div class="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: "fas fa-file-contract",  label: "Auto-entrepreneur déclaré" },
          { icon: "fas fa-shield-alt",     label: "Assurance RC Pro" },
          { icon: "fas fa-calendar-check", label: "Disponible 7j/7" },
          { icon: "fas fa-bolt",           label: "Intervention rapide" },
          { icon: "fas fa-tag",            label: "Tarifs transparents" },
        ].map(item => (
          <div class="reveal flex flex-col items-center text-center gap-2 p-4 bg-white rounded-xl shadow-sm">
            <div class="w-11 h-11 bg-pool-100 rounded-xl flex items-center justify-center">
              <i class={`${item.icon} text-pool-600 text-lg`}></i>
            </div>
            <span class="text-xs font-semibold text-gray-700 leading-tight">{item.label}</span>
          </div>
        ))}
      </div>
    </div>

    {/* ══════════════════════════════════════════
        #NOS-TARIFS — Formules + Tarifs complets
    ══════════════════════════════════════════ */}
    <section id="nos-tarifs" class="py-20 px-4 bg-gray-50">
      <div class="max-w-6xl mx-auto">

        <div class="text-center mb-14">
          <div class="reveal section-badge"><i class="fas fa-tag"></i>Tarifs 100% transparents</div>
          <h2 class="reveal text-3xl md:text-4xl font-black text-gray-900 mb-4">
            Nos <span class="gradient-text">tarifs</span>
          </h2>
          <p class="reveal text-gray-500 max-w-2xl mx-auto">
            Des formules claires adaptées à vos besoins. Déplacement inclus · Aucun frais caché · Devis gratuit en 24h
          </p>
          {/* Ancres rapides */}
          <div class="flex flex-wrap justify-center gap-3 text-sm mt-6">
            {[
              { href: "#formules",  label: "Formules annuelles",    icon: "fas fa-calendar-alt" },
              { href: "#visite",    label: "Détail d'une visite",   icon: "fas fa-clipboard-check" },
              { href: "#ponctuel",  label: "À la carte",            icon: "fas fa-tools" },
              { href: "#promos",    label: "Offres spéciales",      icon: "fas fa-gift" },
            ].map(a => (
              <button onclick={`smoothNav('${a.href}')`} class="flex items-center gap-1.5 border border-gray-200 text-gray-600 px-4 py-2 rounded-xl hover:border-pool-400 hover:text-pool-600 transition-all bg-white text-sm">
                <i class={a.icon}></i>{a.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Aperçu rapide 5 formules ── */}
        <div id="formules" class="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
          {[
            { e:"🏆", name:"Tout Inclus", price:"2 190€", period:"/an", visits:"26 visites", grad:"from-pool-600 to-pool-800",     top: true  },
            { e:"😌", name:"Sérénité",    price:"1 890€", period:"/an", visits:"20 visites", grad:"from-indigo-500 to-indigo-700", top: false },
            { e:"🗓️", name:"Liberté",     price:"1 390€", period:"/an", visits:"14 visites", grad:"from-blue-500 to-blue-700",     top: false },
            { e:"✨", name:"Essentiel",   price:"990€",   period:"/an", visits:"6 visites",  grad:"from-teal-500 to-teal-700",     top: false },
            { e:"✈️", name:"Vacances",    price:"450€",   period:"/mois",visits:"3 visites", grad:"from-cyan-500 to-cyan-700",     top: false },
          ].map(o => (
            <div class={`offer-card reveal rounded-2xl overflow-hidden shadow-md ${o.top ? 'ring-4 ring-pool-400' : ''}`}>
              {o.top && <div class="bg-pool-400 text-white text-xs font-bold py-1 text-center tracking-wide">⭐ POPULAIRE</div>}
              <div class={`bg-gradient-to-br ${o.grad} p-5 text-white text-center`}>
                <div class="text-3xl mb-1">{o.e}</div>
                <div class="font-bold text-base">{o.name}</div>
                <div class="text-3xl font-black mt-2 leading-none">{o.price}</div>
                <div class="text-white/65 text-xs mt-0.5">{o.period}</div>
              </div>
              <div class="bg-white p-3 text-center">
                <div class="text-pool-600 font-semibold text-sm mb-2">{o.visits}</div>
                <button onclick="document.getElementById('formules-detail').classList.remove('hidden'); document.getElementById('btn-detail-wrap').classList.add('hidden'); smoothNav('#formules-detail');"
                  class="block w-full bg-gray-900 text-white px-3 py-2 rounded-xl text-xs font-semibold hover:bg-pool-600 transition-colors">
                  Voir détails →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bouton pour déplier le détail */}
        <div class="text-center mb-2" id="btn-detail-wrap">
          <button
            onclick="document.getElementById('formules-detail').classList.remove('hidden'); document.getElementById('btn-detail-wrap').classList.add('hidden'); smoothNav('#formules-detail');"
            class="btn-primary text-white px-8 py-3.5 rounded-xl font-bold text-base">
            <i class="fas fa-list-alt" style="font-size:13px"></i>Voir toutes les formules en détail
          </button>
        </div>

        {/* ── DÉTAIL FORMULES (masqué par défaut, affiché au clic) ── */}
        <div id="formules-detail" class="hidden mt-8 space-y-5">

          {/* TOUT INCLUS */}
          <div class="bg-white rounded-3xl shadow-lg overflow-hidden ring-4 ring-pool-400 relative">
            <div class="absolute top-0 right-0 bg-pool-500 text-white text-xs font-bold px-4 py-1.5 rounded-bl-2xl tracking-wide">⭐ PLUS POPULAIRE</div>
            <div class="grid grid-cols-1 md:grid-cols-3">
              <div class="bg-gradient-to-br from-pool-600 to-pool-800 p-7 flex flex-col justify-center text-white">
                <div class="text-3xl mb-2">🏆</div>
                <h3 class="text-2xl font-black mb-1">Tout Inclus</h3>
                <p class="text-pool-200 text-sm mb-4">"La tranquillité absolue toute l'année"</p>
                <div class="text-4xl font-black leading-none">2 190€</div>
                <div class="text-pool-200 text-sm mt-1">TTC/an · bassin ≤5×10m</div>
                <div class="text-pool-300 text-xs mt-0.5">soit 182,50€/mois</div>
                <div class="mt-3 text-xs text-pool-100 bg-pool-700/40 rounded-xl px-3 py-2">2 490€/an pour bassin &gt;5×10m</div>
                <button onclick="smoothNav('#contact')" class="mt-5 bg-white text-pool-700 px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-pool-50 transition-colors">Choisir cette formule →</button>
              </div>
              <div class="p-6 md:border-r border-gray-100">
                <div class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Inclus</div>
                <ul class="space-y-2.5">
                  {["24 visites d'entretien et contrôle","1 remise en service printemps","1 hivernage automne","1 visite d'urgence offerte"].map(i=>(
                    <li class="flex items-start gap-2"><i class="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0 text-sm"></i><span class="text-gray-700 text-sm">{i}</span></li>
                  ))}
                </ul>
                <div class="mt-4 bg-pool-50 rounded-xl px-4 py-2 text-center"><span class="text-pool-700 font-bold text-lg">26 visites</span><span class="text-pool-500 text-sm"> / an</span></div>
              </div>
              <div class="p-6">
                <div class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Planning</div>
                <div class="space-y-2 text-sm">
                  {[["🍂","Oct – Mar","1 visite / mois"],["🌸","Avr – Mai","2 visites / mois"],["☀️","Juin – Sep","1 visite / semaine"]].map(([e,p,f])=>(
                    <div class="flex justify-between items-center bg-gray-50 rounded-xl px-3 py-2"><span class="text-gray-600">{e} {p}</span><span class="font-semibold text-gray-800">{f}</span></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* SÉRÉNITÉ */}
          <div class="bg-white rounded-3xl shadow-md overflow-hidden">
            <div class="grid grid-cols-1 md:grid-cols-3">
              <div class="bg-gradient-to-br from-indigo-600 to-indigo-800 p-7 flex flex-col justify-center text-white">
                <div class="text-3xl mb-2">😌</div>
                <h3 class="text-2xl font-black mb-1">Sérénité</h3>
                <p class="text-indigo-200 text-sm mb-4">"Profitez de l'été sans y penser"</p>
                <div class="text-4xl font-black leading-none">1 890€</div>
                <div class="text-indigo-200 text-sm mt-1">TTC/an · bassin ≤5×10m</div>
                <div class="text-indigo-300 text-xs mt-0.5">soit 157,50€/mois</div>
                <div class="mt-3 text-xs text-indigo-100 bg-indigo-700/40 rounded-xl px-3 py-2">2 190€/an pour bassin &gt;5×10m</div>
                <button onclick="smoothNav('#contact')" class="mt-5 bg-white text-indigo-700 px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors">Choisir cette formule →</button>
              </div>
              <div class="p-6 md:border-r border-gray-100">
                <div class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Inclus</div>
                <ul class="space-y-2.5">
                  {["18 visites d'entretien et contrôle","1 remise en service printemps","1 hivernage automne"].map(i=>(
                    <li class="flex items-start gap-2"><i class="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0 text-sm"></i><span class="text-gray-700 text-sm">{i}</span></li>
                  ))}
                </ul>
                <div class="mt-4 bg-indigo-50 rounded-xl px-4 py-2 text-center"><span class="text-indigo-700 font-bold text-lg">20 visites</span><span class="text-indigo-500 text-sm"> / an</span></div>
              </div>
              <div class="p-6">
                <div class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Planning</div>
                <div class="space-y-2 text-sm">
                  {[["❄️","Hiver","1 contrôle"],["🌸","Avr – Mai","2 visites / mois"],["☀️","Juin – Sep","1 visite / semaine"]].map(([e,p,f])=>(
                    <div class="flex justify-between items-center bg-gray-50 rounded-xl px-3 py-2"><span class="text-gray-600">{e} {p}</span><span class="font-semibold text-gray-800">{f}</span></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* LIBERTÉ */}
          <div class="bg-white rounded-3xl shadow-md overflow-hidden">
            <div class="grid grid-cols-1 md:grid-cols-3">
              <div class="bg-gradient-to-br from-blue-500 to-blue-700 p-7 flex flex-col justify-center text-white">
                <div class="text-3xl mb-2">🗓️</div>
                <h3 class="text-2xl font-black mb-1">Liberté</h3>
                <p class="text-blue-200 text-sm mb-4">"L'essentiel pour une saison réussie"</p>
                <div class="text-4xl font-black leading-none">1 390€</div>
                <div class="text-blue-200 text-sm mt-1">TTC/an · bassin ≤5×10m</div>
                <div class="text-blue-300 text-xs mt-0.5">soit 115,83€/mois</div>
                <div class="mt-3 text-xs text-blue-100 bg-blue-700/40 rounded-xl px-3 py-2">1 590€/an pour bassin &gt;5×10m</div>
                <button onclick="smoothNav('#contact')" class="mt-5 bg-white text-blue-700 px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-50 transition-colors">Choisir cette formule →</button>
              </div>
              <div class="p-6 md:border-r border-gray-100">
                <div class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Inclus</div>
                <ul class="space-y-2.5">
                  {["12 visites d'entretien (saison estivale)","1 remise en service printemps","1 hivernage automne"].map(i=>(
                    <li class="flex items-start gap-2"><i class="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0 text-sm"></i><span class="text-gray-700 text-sm">{i}</span></li>
                  ))}
                </ul>
                <div class="mt-4 bg-blue-50 rounded-xl px-4 py-2 text-center"><span class="text-blue-700 font-bold text-lg">14 visites</span><span class="text-blue-500 text-sm"> / an</span></div>
              </div>
              <div class="p-6">
                <div class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Planning</div>
                <div class="space-y-2 text-sm">
                  {[["🌸","Printemps","Remise en service"],["☀️","Juin – Août","1 visite / semaine"],["🍂","Automne","Hivernage"]].map(([e,p,f])=>(
                    <div class="flex justify-between items-center bg-gray-50 rounded-xl px-3 py-2"><span class="text-gray-600">{e} {p}</span><span class="font-semibold text-gray-800">{f}</span></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ESSENTIEL + VACANCES */}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div class="bg-white rounded-3xl shadow-md overflow-hidden flex flex-col">
              <div class="bg-gradient-to-br from-teal-500 to-teal-700 p-6 text-white">
                <div class="flex justify-between items-start">
                  <div><div class="text-3xl mb-1">✨</div><h3 class="text-xl font-black">Essentiel</h3><p class="text-teal-200 text-xs mt-0.5">"Le compromis malin"</p></div>
                  <div class="text-right"><div class="text-3xl font-black leading-none">990€</div><div class="text-teal-200 text-xs">TTC/an · ≤5×10m</div><div class="text-teal-100 text-xs mt-1">1 090€ pour &gt;5×10m</div></div>
                </div>
              </div>
              <div class="p-5 flex-grow">
                <ul class="space-y-2 mb-4">
                  {["4 visites (mai, juin, juillet, août)","1 remise en service printemps","1 hivernage automne"].map(i=>(
                    <li class="flex items-start gap-2"><i class="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0 text-xs"></i><span class="text-gray-700 text-sm">{i}</span></li>
                  ))}
                </ul>
                <div class="bg-teal-50 rounded-xl px-4 py-2 text-center text-sm font-semibold text-teal-700">📅 6 visites au total / an</div>
              </div>
              <div class="px-5 pb-5"><button onclick="smoothNav('#contact')" class="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-xl font-bold text-sm transition-colors">Choisir →</button></div>
            </div>
            <div class="bg-white rounded-3xl shadow-md overflow-hidden flex flex-col">
              <div class="bg-gradient-to-br from-cyan-500 to-cyan-700 p-6 text-white">
                <div class="flex justify-between items-start">
                  <div><div class="text-3xl mb-1">✈️</div><h3 class="text-xl font-black">Vacances</h3><p class="text-cyan-200 text-xs mt-0.5">"Partez l'esprit tranquille"</p></div>
                  <div class="text-right"><div class="text-3xl font-black leading-none">450€</div><div class="text-cyan-200 text-xs">TTC · ≤5×10m</div><div class="text-cyan-100 text-xs mt-1">490€ pour &gt;5×10m</div></div>
                </div>
              </div>
              <div class="p-5 flex-grow">
                <ul class="space-y-2 mb-4">
                  {["3 entretiens programmés sur 1 mois","Surveillance de la propriété","Arrosage des plantes inclus"].map(i=>(
                    <li class="flex items-start gap-2"><i class="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0 text-xs"></i><span class="text-gray-700 text-sm">{i}</span></li>
                  ))}
                </ul>
                <div class="bg-cyan-50 rounded-xl px-4 py-2 text-center text-sm font-semibold text-cyan-700">🏖️ Idéal résidence secondaire &amp; Airbnb</div>
              </div>
              <div class="px-5 pb-5"><button onclick="smoothNav('#contact')" class="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-xl font-bold text-sm transition-colors">Choisir →</button></div>
            </div>
          </div>

        </div>{/* /formules-detail */}

        {/* ── Tableau récap ── */}
        <div class="mt-10 overflow-hidden rounded-2xl shadow border border-gray-100 bg-white">
          <div class="bg-gray-800 text-white px-5 py-3.5 flex items-center gap-2">
            <i class="fas fa-table text-pool-400"></i>
            <span class="font-bold">Récapitulatif rapide</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead class="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <tr>
                  <th class="text-left px-5 py-3 font-semibold">Formule</th>
                  <th class="text-center px-5 py-3 font-semibold">≤5×10m</th>
                  <th class="text-center px-5 py-3 font-semibold">&gt;5×10m</th>
                  <th class="text-center px-5 py-3 font-semibold">Visites/an</th>
                  <th class="text-center px-5 py-3 font-semibold hidden md:table-cell">Mensuel</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100">
                {[
                  {e:"🏆",n:"Tout Inclus",p1:"2 190€",p2:"2 490€",v:"26",m:"182,50€",top:true },
                  {e:"😌",n:"Sérénité",   p1:"1 890€",p2:"2 190€",v:"20",m:"157,50€",top:false},
                  {e:"🗓️",n:"Liberté",    p1:"1 390€",p2:"1 590€",v:"14",m:"115,83€",top:false},
                  {e:"✨",n:"Essentiel",  p1:"990€",  p2:"1 090€",v:"6", m:"82,50€", top:false},
                  {e:"✈️",n:"Vacances",   p1:"450€",  p2:"490€",  v:"3", m:"—",      top:false},
                ].map((r,i) => (
                  <tr class={`${r.top?'bg-pool-50':i%2!==0?'bg-gray-50/50':'bg-white'} hover:bg-pool-50/60 transition-colors`}>
                    <td class="px-5 py-3.5 font-semibold text-gray-900">{r.e} {r.n}{r.top&&<span class="ml-2 bg-pool-500 text-white text-xs px-1.5 py-0.5 rounded-md">✦ Pop</span>}</td>
                    <td class="px-5 py-3.5 text-center font-bold text-gray-900">{r.p1}</td>
                    <td class="px-5 py-3.5 text-center text-gray-600">{r.p2}</td>
                    <td class="px-5 py-3.5 text-center"><span class="bg-pool-100 text-pool-700 font-bold px-2.5 py-1 rounded-full text-xs">{r.v}</span></td>
                    <td class="px-5 py-3.5 text-center text-gray-400 hidden md:table-cell">{r.m}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div class="px-5 py-2.5 bg-gray-50 text-xs text-gray-400">Déplacement inclus · Mensualisation possible · Produits chimiques non inclus</div>
        </div>

        {/* ── Ce que comprend chaque visite ── */}
        <div id="visite" class="mt-10 bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
          <div class="flex items-center gap-3 mb-5">
            <div class="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <i class="fas fa-clipboard-check text-green-600"></i>
            </div>
            <div>
              <h3 class="font-black text-gray-900 text-lg">Ce que comprend chaque visite</h3>
              <p class="text-gray-500 text-sm">Un entretien manuel complet à chaque passage</p>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {[
              {icon:"fas fa-brush",        label:"Brossage manuel des parois"},
              {icon:"fas fa-water",        label:"Passage de l'épuisette"},
              {icon:"fas fa-arrows-alt-v", label:"Aspiration du fond"},
              {icon:"fas fa-filter",       label:"Nettoyage des skimmers"},
              {icon:"fas fa-cog",          label:"Nettoyage du filtre (sable ou cartouche)"},
              {icon:"fas fa-vial",         label:"Contrôle pH, chlore, alcalinité"},
              {icon:"fas fa-flask",        label:"Remise à niveau des produits"},
              {icon:"fas fa-toolbox",      label:"Contrôle du local technique"},
              {icon:"fas fa-wrench",       label:"Vérification pompe & filtration"},
            ].map(item=>(
              <div class="flex items-center gap-2.5 bg-green-50 border border-green-100 rounded-xl p-3">
                <div class="w-7 h-7 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <i class={`${item.icon} text-green-600 text-xs`}></i>
                </div>
                <span class="text-gray-700 font-medium text-sm">{item.label}</span>
              </div>
            ))}
          </div>
          <div class="mt-4 bg-orange-50 border border-orange-200 rounded-xl p-4 flex items-start gap-3">
            <i class="fas fa-exclamation-triangle text-orange-500 mt-0.5 flex-shrink-0"></i>
            <p class="text-orange-700 text-sm"><strong>Produits chimiques non inclus</strong> — fournis par le client ou facturés au prix coûtant +10%.</p>
          </div>
        </div>

        {/* ── Interventions à la carte ── */}
        <div id="ponctuel" class="mt-10">
          <div class="flex items-center gap-3 mb-5">
            <div class="w-9 h-9 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <i class="fas fa-tools text-orange-600"></i>
            </div>
            <div>
              <h3 class="font-black text-gray-900 text-lg">Interventions à la carte</h3>
              <p class="text-gray-500 text-sm">Pas d'abonnement ? J'interviens aussi ponctuellement.</p>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              {icon:"fas fa-sync-alt",            color:"text-pool-500 bg-pool-50",     label:"Remise en service complète",             price:"150€",   note:"170€ pour >5×10m"},
              {icon:"fas fa-snowflake",           color:"text-indigo-500 bg-indigo-50", label:"Hivernage complet",                      price:"150€",   note:"170€ pour >5×10m"},
              {icon:"fas fa-percentage",          color:"text-green-500 bg-green-50",   label:"Pack Remise + Hivernage",                price:"270€",   note:"310€ pour >5×10m · -10%"},
              {icon:"fas fa-exclamation-circle",  color:"text-yellow-500 bg-yellow-50", label:"Traitement eau verte (légère)",          price:"+100€",  note:"En supplément visite"},
              {icon:"fas fa-exclamation-triangle",color:"text-red-500 bg-red-50",       label:"Traitement eau verte (fond invisible)", price:"+200€",  note:"En supplément visite"},
              {icon:"fas fa-cogs",                color:"text-gray-500 bg-gray-100",    label:"Remplacement sable filtration",          price:"330€",   note:"+ prix du sable"},
              {icon:"fas fa-filter",              color:"text-purple-500 bg-purple-50", label:"Remplacement filtre complet",            price:"420€",   note:"+ prix du filtre"},
              {icon:"fas fa-search",              color:"text-teal-500 bg-teal-50",     label:"Diagnostic panne",                      price:"60€",    note:"Déduit si réparation"},
              {icon:"fas fa-bolt",                color:"text-orange-500 bg-orange-50", label:"Dépannage d'urgence",                    price:"120€/h", note:"Intervention sous 4h"},
              {icon:"fas fa-microscope",          color:"text-pink-500 bg-pink-50",     label:"Analyse eau complète",                   price:"40€",    note:"Rapport détaillé"},
              {icon:"fas fa-broom",               color:"text-cyan-500 bg-cyan-50",     label:"Nettoyage ponctuel",                     price:"70€",    note:"90€ pour >5×10m"},
            ].map(item=>(
              <div class="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm border border-gray-100 hover:border-pool-200 transition-colors">
                <div class={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <i class={`${item.icon} text-base`}></i>
                </div>
                <div class="flex-grow min-w-0">
                  <div class="font-semibold text-gray-900 text-sm leading-tight">{item.label}</div>
                  <div class="text-xs text-gray-400 mt-0.5">{item.note}</div>
                </div>
                <div class="text-right flex-shrink-0">
                  <div class="text-lg font-black text-gray-900">{item.price}</div>
                  <div class="text-xs text-gray-400">TTC</div>
                </div>
              </div>
            ))}
          </div>

          {/* Options additionnelles */}
          <div class="mt-6 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h4 class="font-bold text-gray-500 text-xs uppercase tracking-widest mb-4">Options additionnelles</h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: "fas fa-camera",  label: "Rapport photo après visite",   price: "+5€/visite",        color: "bg-pool-50 text-pool-600" },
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

        {/* ── Offres spéciales ── */}
        <div id="promos" class="mt-10 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-7 border border-amber-100">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-9 h-9 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <i class="fas fa-gift text-amber-600"></i>
            </div>
            <h3 class="font-black text-gray-900 text-lg">Offres spéciales</h3>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div class="bg-white rounded-2xl p-5 border-2 border-amber-400 shadow-sm">
              <div class="text-center py-3 bg-amber-50 rounded-xl mb-4">
                <div class="text-4xl font-black text-amber-600">-15%</div>
                <div class="text-gray-600 text-sm">Offre de lancement · 20 premiers clients</div>
              </div>
              <div class="space-y-1.5 text-sm text-gray-600">
                {[["Liberté","1 390€","1 181,50€"],["Sérénité","1 890€","1 606,50€"],["Tout Inclus","2 190€","1 861,50€"]].map(([n,o,nv])=>(
                  <div class="flex justify-between py-1 border-b border-gray-100"><span>{n}</span><span><s class="text-gray-300 mr-1">{o}</s><strong class="text-green-600">{nv}</strong></span></div>
                ))}
              </div>
            </div>
            <div class="space-y-3">
              {[
                {icon:"fas fa-users",         badge:"-10%",bcolor:"bg-blue-500",  title:"Parrainage",       desc:"-10% sur renouvellement parrain · -10% sur 1er contrat filleul"},
                {icon:"fas fa-home",          badge:"-8%", bcolor:"bg-green-500", title:"Offre voisinage",  desc:"2 piscines+ dans la même rue ou résidence : -8% chaque contrat"},
                {icon:"fas fa-calendar-check",badge:"-5%", bcolor:"bg-purple-500",title:"Paiement anticipé",desc:"Règlement comptant en début de saison : -5% supplémentaires"},
              ].map(r=>(
                <div class="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm border border-gray-100">
                  <i class={`${r.icon} text-gray-400 text-lg w-5 text-center`}></i>
                  <div class="flex-grow"><div class="font-bold text-gray-900 text-sm">{r.title}</div><div class="text-xs text-gray-500">{r.desc}</div></div>
                  <div class={`${r.bcolor} text-white font-black px-3 py-1.5 rounded-xl text-sm`}>{r.badge}</div>
                </div>
              ))}
              <div class="text-xs text-gray-400 text-center py-1">Réductions non cumulables (sauf lancement + anticipé)</div>
            </div>
          </div>
        </div>

        <div class="text-center mt-10">
          <button onclick="smoothNav('#contact')" class="btn-primary text-white px-10 py-4 rounded-2xl font-bold text-base">
            <i class="fas fa-file-alt" style="font-size:13px"></i>Demander un devis personnalisé gratuit
          </button>
        </div>

      </div>
    </section>

    {/* ══════════════════════════════════════════
        #SECTEUR — Zone d'intervention
    ══════════════════════════════════════════ */}
    <section id="secteur" class="py-20 px-4 bg-white">
      <div class="max-w-6xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div class="reveal section-badge"><i class="fas fa-map-marked-alt"></i>Zone d'intervention</div>
            <h2 class="reveal text-3xl md:text-4xl font-black text-gray-900 mb-5">
              J'interviens dans <span class="gradient-text">toute la région</span>
            </h2>
            <p class="reveal text-gray-500 mb-7 leading-relaxed">
              Basé à Bandol, j'interviens dans un rayon de 20 km. Contactez-moi pour confirmer si votre commune est couverte.
            </p>
            <div class="grid grid-cols-2 gap-2.5 mb-5">
              {["📍 Bandol","📍 Sanary-sur-Mer","📍 Six-Fours-les-Plages","📍 Le Beausset","📍 La Cadière-d'Azur","📍 Le Castellet"].map(c=>(
                <div class="reveal flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl p-3 font-medium text-gray-700 text-sm">{c}</div>
              ))}
            </div>
            <p class="text-xs text-gray-400 mb-5">Et toutes les communes proches — contactez-moi pour vérifier</p>
            <button onclick="smoothNav('#contact')" class="btn-primary text-white px-6 py-3 rounded-xl font-semibold">
              <i class="fas fa-phone" style="font-size:12px"></i>Vérifier ma zone
            </button>
          </div>
          <div class="reveal">
            <div class="bg-gradient-to-br from-pool-50 to-pool-100 rounded-3xl p-8 text-center shadow-inner">
              <div class="text-7xl mb-3">🗺️</div>
              <div class="text-2xl font-black text-pool-800 mb-1">Var (83)</div>
              <div class="text-pool-600 font-semibold text-sm mb-6">Côte méditerranéenne</div>
              <div class="bg-white rounded-2xl p-5 shadow-md">
                <div class="text-4xl font-black text-pool-600 mb-1">~20 km</div>
                <div class="text-gray-500 text-sm">Rayon autour de Bandol</div>
                <div class="mt-3 h-1 bg-gradient-to-r from-pool-300 to-pool-600 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ══════════════════════════════════════════
        #AVIS — Témoignages clients
    ══════════════════════════════════════════ */}
    <section id="avis" class="py-20 px-4 bg-gray-50">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <div class="reveal section-badge" style="background:#fefce8;color:#ca8a04"><i class="fas fa-star"></i>Avis clients</div>
          <h2 class="reveal text-3xl md:text-4xl font-black text-gray-900 mb-4">
            Ils nous font <span class="gradient-text">confiance</span>
          </h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {name:"Marie-Claire B.", city:"Bandol",         text:"Super service ! Vincent est ponctuel, professionnel et ma piscine est impeccable. Tarifs très corrects. Je recommande sans hésiter !"},
            {name:"Pierre M.",       city:"Sanary-sur-Mer", text:"Enfin un pisciniste réactif ! Il répond rapidement et s'occupe de tout. La formule Sérénité est parfaite pour nous."},
            {name:"Sophie & Luc T.", city:"Six-Fours",      text:"Résidence secondaire : la formule Vacances est exactement ce qu'il nous fallait. Piscine parfaite à chaque retour !"},
          ].map(r=>(
            <div class="card-hover reveal bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div class="flex gap-1 mb-4">{[1,2,3,4,5].map(()=><i class="fas fa-star star text-base"></i>)}</div>
              <p class="text-gray-600 italic leading-relaxed mb-5 text-sm">"{r.text}"</p>
              <div class="flex items-center gap-3">
                <div class="w-9 h-9 bg-pool-100 rounded-full flex items-center justify-center">
                  <i class="fas fa-user text-pool-500 text-sm"></i>
                </div>
                <div>
                  <div class="font-bold text-gray-900 text-sm">{r.name}</div>
                  <div class="text-xs text-gray-400">{r.city}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p class="text-center text-gray-400 text-xs mt-8">⭐ Avis mis à jour régulièrement avec vos retours</p>
      </div>
    </section>

    {/* ══════════════════════════════════════════
        #CONTACT — Formulaire + Infos
    ══════════════════════════════════════════ */}
    <section id="contact" class="py-20 px-4 bg-white">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <div class="reveal section-badge"><i class="fas fa-envelope"></i>100% gratuit · Sans engagement</div>
          <h2 class="reveal text-3xl md:text-4xl font-black text-gray-900 mb-4">
            Contactez-moi pour un <span class="gradient-text">devis gratuit</span>
          </h2>
          <p class="reveal text-gray-500">Réponse sous 2h · Disponible 7j/7 en haute saison</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Infos contact */}
          <div class="space-y-4">
            <a href="tel:+33600000000" class="flex items-center gap-4 p-4 bg-green-50 rounded-2xl border border-green-100 hover:border-green-300 transition-colors group">
              <div class="w-11 h-11 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <i class="fas fa-phone text-white"></i>
              </div>
              <div>
                <div class="font-bold text-gray-900 text-sm">Téléphone</div>
                <div class="text-green-700 font-bold">06 XX XX XX XX</div>
                <div class="text-gray-400 text-xs">7j/7 en haute saison</div>
              </div>
            </a>
            <a href="mailto:vincent@piscines-bandol.fr" class="flex items-center gap-4 p-4 bg-pool-50 rounded-2xl border border-pool-100 hover:border-pool-300 transition-colors">
              <div class="w-11 h-11 bg-pool-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <i class="fas fa-envelope text-white"></i>
              </div>
              <div>
                <div class="font-bold text-gray-900 text-sm">Email</div>
                <div class="text-pool-700 font-semibold text-sm">vincent@piscines-bandol.fr</div>
                <div class="text-gray-400 text-xs">Réponse sous 24h</div>
              </div>
            </a>
            <a href="https://wa.me/33600000000" target="_blank" class="flex items-center gap-4 p-4 bg-green-50 rounded-2xl border border-green-100 hover:border-green-300 transition-colors">
              <div class="w-11 h-11 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <i class="fab fa-whatsapp text-white text-xl"></i>
              </div>
              <div>
                <div class="font-bold text-gray-900 text-sm">WhatsApp</div>
                <div class="text-green-700 font-semibold text-sm">Messagerie directe</div>
                <div class="text-gray-400 text-xs">Réponse rapide garantie</div>
              </div>
            </a>
            <div class="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <div class="w-11 h-11 bg-gray-200 rounded-xl flex items-center justify-center flex-shrink-0">
                <i class="fas fa-map-marker-alt text-gray-600"></i>
              </div>
              <div>
                <div class="font-bold text-gray-900 text-sm">Zone d'intervention</div>
                <div class="text-gray-600 text-xs mt-1 leading-relaxed">
                  Bandol · Sanary-sur-Mer<br/>
                  Six-Fours · Le Beausset<br/>
                  La Cadière-d'Azur · Le Castellet
                </div>
              </div>
            </div>
            <div class="p-4 bg-pool-50 rounded-2xl border border-pool-100 text-sm text-gray-600 space-y-2">
              <div class="font-bold text-gray-900 flex items-center gap-2"><i class="fas fa-clock text-pool-400"></i>Horaires</div>
              <div class="flex justify-between"><span>Lun – Ven</span><span class="font-semibold text-gray-800">8h – 19h</span></div>
              <div class="flex justify-between"><span>Samedi</span><span class="font-semibold text-gray-800">9h – 18h</span></div>
              <div class="flex justify-between"><span>Dimanche</span><span class="font-semibold text-orange-600 text-xs">Urgences haute saison</span></div>
            </div>
          </div>

          {/* Formulaire */}
          <div class="md:col-span-2">
            <div class="bg-white rounded-3xl shadow-lg p-7 border border-gray-100">
              <h3 class="text-xl font-black text-gray-900 mb-1">Demander un devis</h3>
              <p class="text-gray-400 text-sm mb-6">Je vous réponds sous 2h !</p>

              <form id="contact-form" class="space-y-4" onsubmit="handleSubmit(event)">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-1.5">Prénom et Nom <span class="text-red-400">*</span></label>
                    <input type="text" name="name" required placeholder="Jean Dupont"
                      class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pool-400 focus:border-transparent transition-all"/>
                  </div>
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-1.5">Email <span class="text-red-400">*</span></label>
                    <input type="email" name="email" required placeholder="jean@example.com"
                      class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pool-400 focus:border-transparent transition-all"/>
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-1.5">Téléphone <span class="text-red-400">*</span></label>
                    <input type="tel" name="phone" required placeholder="06 XX XX XX XX"
                      class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pool-400 focus:border-transparent transition-all"/>
                  </div>
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-1.5">Ville <span class="text-red-400">*</span></label>
                    <input type="text" name="city" required placeholder="Bandol"
                      class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pool-400 focus:border-transparent transition-all"/>
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">Type de demande</label>
                  <select name="request_type" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-pool-400 focus:border-transparent transition-all">
                    <option value="">— Sélectionnez —</option>
                    <option value="devis-contrat">Devis contrat annuel</option>
                    <option value="devis-ponctuel">Devis intervention ponctuelle</option>
                    <option value="remise-en-service">Remise en service</option>
                    <option value="hivernage">Hivernage</option>
                    <option value="depannage">Dépannage urgent</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">Votre message <span class="text-red-400">*</span></label>
                  <textarea name="message" required rows={4} placeholder="Décrivez votre piscine (dimensions, type, état actuel) et vos besoins…"
                    class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pool-400 focus:border-transparent transition-all resize-none"></textarea>
                </div>
                <div class="flex items-start gap-3">
                  <input type="checkbox" id="rgpd" name="rgpd" required class="mt-1 w-4 h-4 text-pool-500 border-gray-300 rounded"/>
                  <label for="rgpd" class="text-xs text-gray-500 cursor-pointer leading-relaxed">
                    J'accepte que mes données soient utilisées pour me recontacter dans le cadre de ma demande. Conformément au RGPD, vous pouvez exercer vos droits à l'adresse vincent@piscines-bandol.fr. <span class="text-red-400">*</span>
                  </label>
                </div>

                <div id="form-success" class="hidden bg-green-50 border border-green-200 rounded-xl p-4 text-green-700 text-sm">
                  <i class="fas fa-check-circle mr-2"></i><strong>Merci !</strong> Message envoyé. Je vous réponds sous 2h !
                </div>
                <div id="form-error" class="hidden bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
                  <i class="fas fa-exclamation-circle mr-2"></i>Erreur. Appelez-moi directement au 06 XX XX XX XX.
                </div>

                <button type="submit" id="submit-btn" class="btn-primary text-white w-full py-4 rounded-xl font-bold text-base justify-center">
                  <i class="fas fa-paper-plane" style="font-size:13px"></i>Envoyer ma demande
                </button>
                <p class="text-xs text-gray-400 text-center"><i class="fas fa-lock mr-1"></i>Données protégées · Réponse garantie sous 2h</p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>

    {/* ── CTA finale ── */}
    <section class="py-20 px-4 text-white text-center relative overflow-hidden" style="background:linear-gradient(135deg,#0369a1,#1e3a8a)">
      <div class="absolute inset-0 opacity-5 pointer-events-none">
        <div class="absolute top-8 left-8 w-40 h-40 bg-white rounded-full"></div>
        <div class="absolute bottom-8 right-8 w-60 h-60 bg-white rounded-full"></div>
      </div>
      <div class="max-w-2xl mx-auto relative z-10">
        <div class="text-5xl mb-5">🏊‍♂️</div>
        <h2 class="text-3xl md:text-4xl font-black mb-4">Prêt à profiter d'une piscine impeccable ?</h2>
        <p class="text-pool-200 text-lg mb-10">Devis gratuit · Réponse sous 2h · Sans engagement</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <button onclick="smoothNav('#contact')" class="bg-white text-pool-700 px-10 py-5 rounded-2xl font-black text-lg hover:bg-pool-50 transition-all shadow-xl flex items-center justify-center gap-3">
            <i class="fas fa-file-alt"></i>Demander un devis gratuit
          </button>
          <a href="tel:+33600000000" class="bg-green-500 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-green-400 transition-all shadow-xl flex items-center justify-center gap-3">
            <i class="fas fa-phone"></i>Appeler Vincent
          </a>
        </div>
        <div class="mt-8 flex flex-wrap justify-center gap-5 text-white/65 text-sm">
          <span><i class="fas fa-check text-green-400 mr-1"></i>Devis 100% gratuit</span>
          <span><i class="fas fa-check text-green-400 mr-1"></i>Sans engagement</span>
          <span><i class="fas fa-check text-green-400 mr-1"></i>Réponse sous 2h</span>
          <span><i class="fas fa-check text-green-400 mr-1"></i>-15% offre lancement</span>
        </div>
      </div>
    </section>

  </Layout>
)
