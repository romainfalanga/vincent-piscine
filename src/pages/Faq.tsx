import { Layout } from '../components/Layout'

const faqs = [
  {
    cat: "Questions générales",
    icon: "fas fa-info-circle",
    color: "text-pool-500 bg-pool-50",
    items: [
      {
        q: "Quelle est votre zone d'intervention ?",
        a: "J'interviens principalement à Bandol et ses environs : Sanary-sur-Mer, Six-Fours-les-Plages, Le Beausset, La Cadière-d'Azur, Le Castellet. Pour les villes limitrophes, contactez-moi pour confirmer !"
      },
      {
        q: "Les devis sont-ils gratuits ?",
        a: "Oui, tous mes devis sont gratuits et sans engagement. La visite d'évaluation chez vous est également offerte."
      },
      {
        q: "Sous quel délai intervenez-vous ?",
        a: "Je m'engage à intervenir sous 24h pour un rendez-vous standard, et sous 4h pour une urgence en haute saison (mai-septembre). Je réponds à chaque message ou appel sous 2h."
      },
      {
        q: "Êtes-vous assuré ?",
        a: "Oui, je dispose d'une assurance responsabilité civile professionnelle. Vous êtes couvert en cas d'incident lors de mes interventions."
      },
      {
        q: "Êtes-vous auto-entrepreneur déclaré ?",
        a: "Oui, je suis auto-entrepreneur officiellement déclaré. Je peux vous fournir mon numéro SIRET sur demande."
      }
    ]
  },
  {
    cat: "Questions sur les contrats",
    icon: "fas fa-file-contract",
    color: "text-indigo-500 bg-indigo-50",
    items: [
      {
        q: "Les produits chimiques sont-ils inclus ?",
        a: "Non, les produits chimiques ne sont pas inclus dans les formules. Vous pouvez les fournir vous-même ou je peux les facturer séparément au prix coûtant +10%. Je vous conseillerai les produits adaptés à votre piscine."
      },
      {
        q: "Puis-je changer de formule en cours d'année ?",
        a: "Oui, c'est possible ! Contactez-moi pour ajuster votre contrat selon l'évolution de vos besoins. Je ferai une régularisation pro-rata."
      },
      {
        q: "Que se passe-t-il si je pars en vacances ?",
        a: "La formule Vacances est spécialement conçue pour ça : 3 passages sur 1 mois avec surveillance de la propriété et arrosage des plantes. Idéal pour les résidences secondaires et les locations Airbnb."
      },
      {
        q: "Proposez-vous des paiements échelonnés ?",
        a: "Oui, les contrats annuels peuvent être mensualisés par prélèvement automatique. Vous pouvez aussi bénéficier de -5% en payant comptant en début de saison."
      },
      {
        q: "Quelle est la durée d'engagement ?",
        a: "Les contrats sont annuels mais résiliables avec un préavis d'un mois. Pas de clause abusive, je joue la transparence."
      }
    ]
  },
  {
    cat: "Questions techniques",
    icon: "fas fa-wrench",
    color: "text-green-500 bg-green-50",
    items: [
      {
        q: "Comment nettoyez-vous les piscines ?",
        a: "Je réalise un entretien manuel complet à chaque visite : brossage des parois, aspiration du fond, nettoyage des skimmers et du filtre, contrôle et équilibrage de l'eau (pH, chlore, alcalinité), vérification du matériel (pompe, filtration, régulateurs)."
      },
      {
        q: "Utilisez-vous un robot nettoyeur ?",
        a: "Non, je privilégie le nettoyage manuel pour une qualité optimale et une vérification détaillée de chaque zone. Le robot ne remplace pas l'œil d'un professionnel !"
      },
      {
        q: "Que faire si mon eau devient verte ?",
        a: "Contactez-moi immédiatement ! J'interviens en urgence avec un traitement choc adapté. +100€ pour une eau verte légère, +200€ si le fond n'est plus visible. Mieux vaut intervenir vite pour éviter d'aggraver la situation."
      },
      {
        q: "Entretenez-vous aussi les piscines au sel ?",
        a: "Oui, j'interviens sur tous types de piscines : chlore, sel, brome, électrolyse, UV, etc. Je m'adapte à votre système de traitement."
      },
      {
        q: "Pouvez-vous diagnostiquer une panne sur ma pompe ou filtration ?",
        a: "Oui, je propose un diagnostic panne à 60€, déduit du montant de la réparation si vous me confiez le travail. Pour les pièces hors de ma compétence, je vous oriente vers le bon prestataire."
      }
    ]
  },
  {
    cat: "Questions tarifaires",
    icon: "fas fa-euro-sign",
    color: "text-amber-500 bg-amber-50",
    items: [
      {
        q: "Pourquoi vos prix sont-ils plus compétitifs que certains concurrents ?",
        a: "En tant qu'auto-entrepreneur local, j'ai moins de charges qu'une entreprise classique. Je répercute cette économie sur mes tarifs tout en maintenant une qualité professionnelle. C'est ma force !"
      },
      {
        q: "Y a-t-il des frais cachés ?",
        a: "Non, jamais. Tous mes tarifs sont affichés publiquement et incluent le déplacement dans ma zone d'intervention. Seuls les produits chimiques et les pièces détachées sont en sus, et je vous en informe toujours à l'avance."
      },
      {
        q: "Proposez-vous des réductions ?",
        a: "Oui, plusieurs ! Offre de lancement -15% (20 premiers clients), parrainage -10%, offre voisinage -8% (2+ piscines même secteur), paiement anticipé -5%."
      },
      {
        q: "Le déplacement est-il facturé ?",
        a: "Non ! Le déplacement est inclus dans tous mes tarifs, que ce soit pour les contrats annuels ou les interventions ponctuelles. Aucun frais de déplacement supplémentaire."
      }
    ]
  }
]

export const FaqPage = () => (
  <Layout
    title="FAQ - Questions fréquentes entretien piscine Bandol | Vincent Piscines"
    description="Toutes les réponses à vos questions sur l'entretien de piscine à Bandol : tarifs, contrats, techniques, interventions. FAQ complète."
    currentPage="/faq"
  >
    {/* Hero */}
    <section class="bg-gradient-to-br from-pool-700 to-navy-700 py-20 px-4" style="background: linear-gradient(135deg, #0369a1, #1e3a8a)">
      <div class="max-w-4xl mx-auto text-center">
        <div class="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
          <i class="fas fa-question-circle"></i>
          <span>Questions fréquentes</span>
        </div>
        <h1 class="text-4xl md:text-5xl font-black text-white mb-6">
          <span class="text-pool-300">FAQ</span> — Vos questions, mes réponses
        </h1>
        <p class="text-pool-100 text-xl max-w-2xl mx-auto">
          Tout ce que vous voulez savoir avant de nous confier votre piscine
        </p>
      </div>
    </section>

    {/* FAQ par catégories */}
    <section class="py-20 px-4 bg-white">
      <div class="max-w-4xl mx-auto">
        
        {/* Navigation catégories */}
        <div class="flex flex-wrap gap-3 justify-center mb-12">
          {faqs.map((cat, i) => (
            <a href={`#cat-${i}`} class={`flex items-center gap-2 px-4 py-2.5 rounded-xl border ${cat.color} border-gray-200 font-semibold text-sm hover:shadow-md transition-all`}>
              <i class={cat.icon}></i>
              {cat.cat}
            </a>
          ))}
        </div>

        {/* Catégories */}
        <div class="space-y-12">
          {faqs.map((cat, catIndex) => (
            <div id={`cat-${catIndex}`}>
              <div class={`flex items-center gap-3 mb-6 p-4 ${cat.color} rounded-2xl`}>
                <i class={`${cat.icon} text-2xl`}></i>
                <h2 class="text-xl font-black text-gray-900">{cat.cat}</h2>
              </div>
              
              <div class="space-y-3">
                {cat.items.map((item, itemIndex) => {
                  const id = `faq-${catIndex}-${itemIndex}`
                  return (
                    <div class="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden hover:border-pool-200 transition-colors">
                      <button 
                        class="w-full text-left px-6 py-4 font-semibold text-gray-900 flex justify-between items-center hover:text-pool-600 transition-colors gap-3"
                        onclick={`toggleAccordion('${id}')`}
                      >
                        <span>{item.q}</span>
                        <i id={`icon-${id}`} class="fas fa-chevron-down text-pool-400 transition-transform flex-shrink-0"></i>
                      </button>
                      <div id={`acc-${id}`} class="accordion-content">
                        <div class="px-6 pb-5 pt-2 text-gray-600 leading-relaxed text-sm border-t border-gray-100 bg-white">
                          {item.a}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA finale */}
    <section class="py-16 px-4 bg-pool-50">
      <div class="max-w-2xl mx-auto text-center">
        <div class="text-4xl mb-4">💬</div>
        <h2 class="text-2xl md:text-3xl font-black text-gray-900 mb-4">Votre question n'est pas dans la liste ?</h2>
        <p class="text-gray-500 mb-8">Contactez-moi directement, je réponds toujours sous 2h !</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/contact" class="btn-primary text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2">
            <i class="fas fa-envelope"></i>
            Poser ma question
          </a>
          <a href="tel:+33600000000" class="bg-green-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
            <i class="fas fa-phone"></i>
            Appeler Vincent
          </a>
        </div>
      </div>
    </section>
  </Layout>
)
