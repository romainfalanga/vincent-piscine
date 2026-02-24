import { Layout } from '../components/Layout'

export const ContactPage = () => (
  <Layout
    title="Contact - Devis gratuit entretien piscine Bandol | Vincent Piscines"
    description="Contactez Vincent pour un devis gratuit d'entretien piscine à Bandol. Réponse sous 2h, intervention sous 24h. Formulaire en ligne ou appel direct."
    currentPage="/contact"
  >
    {/* Hero */}
    <section class="bg-gradient-to-br from-pool-700 to-navy-700 py-20 px-4" style="background: linear-gradient(135deg, #0369a1, #1e3a8a)">
      <div class="max-w-4xl mx-auto text-center">
        <div class="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
          <i class="fas fa-envelope"></i>
          <span>100% gratuit · Sans engagement</span>
        </div>
        <h1 class="text-4xl md:text-5xl font-black text-white mb-6">
          Contactez-moi pour un <span class="text-pool-300">devis gratuit</span>
        </h1>
        <p class="text-pool-100 text-xl max-w-2xl mx-auto">
          Réponse sous 2h · Disponible 7j/7 en haute saison
        </p>
      </div>
    </section>

    {/* Infos contact + formulaire */}
    <section class="py-20 px-4 bg-white">
      <div class="max-w-6xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Infos contact */}
          <div class="md:col-span-1 space-y-6">
            <div>
              <h2 class="text-2xl font-black text-gray-900 mb-6">Mes coordonnées</h2>
            </div>

            <a href="tel:+33600000000" class="flex items-start gap-4 p-5 bg-green-50 rounded-2xl border border-green-100 hover:border-green-300 transition-colors group">
              <div class="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-green-600 transition-colors">
                <i class="fas fa-phone text-white text-xl"></i>
              </div>
              <div>
                <div class="font-bold text-gray-900">Téléphone</div>
                <div class="text-green-700 font-semibold text-lg">06 XX XX XX XX</div>
                <div class="text-gray-400 text-xs mt-1">Disponible 7j/7 en haute saison</div>
              </div>
            </a>

            <a href="mailto:vincent@piscines-bandol.fr" class="flex items-start gap-4 p-5 bg-pool-50 rounded-2xl border border-pool-100 hover:border-pool-300 transition-colors group">
              <div class="w-12 h-12 bg-pool-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-pool-600 transition-colors">
                <i class="fas fa-envelope text-white text-xl"></i>
              </div>
              <div>
                <div class="font-bold text-gray-900">Email</div>
                <div class="text-pool-700 font-semibold">vincent@piscines-bandol.fr</div>
                <div class="text-gray-400 text-xs mt-1">Réponse sous 24h</div>
              </div>
            </a>

            <a href="https://wa.me/33600000000" target="_blank" class="flex items-start gap-4 p-5 bg-green-50 rounded-2xl border border-green-100 hover:border-green-300 transition-colors group">
              <div class="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-green-600 transition-colors">
                <i class="fab fa-whatsapp text-white text-xl"></i>
              </div>
              <div>
                <div class="font-bold text-gray-900">WhatsApp</div>
                <div class="text-green-700 font-semibold">Messagerie directe</div>
                <div class="text-gray-400 text-xs mt-1">Réponse rapide garantie</div>
              </div>
            </a>

            <div class="flex items-start gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100">
              <div class="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center flex-shrink-0">
                <i class="fas fa-map-marker-alt text-gray-600 text-xl"></i>
              </div>
              <div>
                <div class="font-bold text-gray-900">Zone d'intervention</div>
                <div class="text-gray-600 text-sm mt-1 leading-relaxed">
                  Bandol · Sanary-sur-Mer<br/>
                  Six-Fours · Le Beausset<br/>
                  La Cadière-d'Azur · Le Castellet
                </div>
              </div>
            </div>

            {/* Horaires */}
            <div class="bg-pool-50 rounded-2xl p-5 border border-pool-100">
              <h3 class="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <i class="fas fa-clock text-pool-500"></i>
                Horaires
              </h3>
              <div class="space-y-2 text-sm text-gray-600">
                <div class="flex justify-between">
                  <span>Lun - Vendredi</span>
                  <span class="font-semibold text-gray-800">8h - 19h</span>
                </div>
                <div class="flex justify-between">
                  <span>Samedi</span>
                  <span class="font-semibold text-gray-800">9h - 18h</span>
                </div>
                <div class="flex justify-between">
                  <span>Dimanche</span>
                  <span class="font-semibold text-orange-600">Urgences uniquement</span>
                </div>
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <div class="md:col-span-2">
            <div class="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <h2 class="text-2xl font-black text-gray-900 mb-2">Demander un devis</h2>
              <p class="text-gray-500 mb-8 text-sm">Remplissez le formulaire, je vous réponds sous 2h !</p>

              <form id="contact-form" class="space-y-5" onsubmit="handleSubmit(event)">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-1.5">
                      Prénom et Nom <span class="text-red-500">*</span>
                    </label>
                    <input 
                      type="text" 
                      name="name" 
                      required 
                      placeholder="Jean Dupont"
                      class="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pool-400 focus:border-transparent transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-1.5">
                      Email <span class="text-red-500">*</span>
                    </label>
                    <input 
                      type="email" 
                      name="email" 
                      required 
                      placeholder="jean@example.com"
                      class="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pool-400 focus:border-transparent transition-all text-sm"
                    />
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-1.5">
                      Téléphone <span class="text-red-500">*</span>
                    </label>
                    <input 
                      type="tel" 
                      name="phone" 
                      required 
                      placeholder="06 XX XX XX XX"
                      class="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pool-400 focus:border-transparent transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-1.5">
                      Ville <span class="text-red-500">*</span>
                    </label>
                    <input 
                      type="text" 
                      name="city" 
                      required 
                      placeholder="Bandol"
                      class="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pool-400 focus:border-transparent transition-all text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">
                    Type de demande <span class="text-red-500">*</span>
                  </label>
                  <select 
                    name="request_type" 
                    required
                    class="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-pool-400 focus:border-transparent transition-all text-sm bg-white"
                  >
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
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">
                    Votre message <span class="text-red-500">*</span>
                  </label>
                  <textarea 
                    name="message" 
                    required 
                    rows={5}
                    placeholder="Décrivez votre piscine (dimensions, type, état actuel) et vos besoins..."
                    class="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pool-400 focus:border-transparent transition-all text-sm resize-none"
                  ></textarea>
                </div>

                <div class="flex items-start gap-3">
                  <input 
                    type="checkbox" 
                    id="rgpd" 
                    name="rgpd" 
                    required
                    class="mt-1 w-4 h-4 text-pool-500 border-gray-300 rounded focus:ring-pool-400"
                  />
                  <label for="rgpd" class="text-sm text-gray-500 leading-relaxed cursor-pointer">
                    J'accepte que mes données soient utilisées pour me recontacter dans le cadre de ma demande. Conformément au RGPD, vous pouvez exercer vos droits à l'adresse vincent@piscines-bandol.fr. <span class="text-red-500">*</span>
                  </label>
                </div>

                {/* Message success/error */}
                <div id="form-success" class="hidden bg-green-50 border border-green-200 rounded-xl p-4 text-green-700 text-sm">
                  <i class="fas fa-check-circle mr-2"></i>
                  <strong>Merci !</strong> Votre message a bien été envoyé. Je vous réponds sous 2h !
                </div>
                <div id="form-error" class="hidden bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
                  <i class="fas fa-exclamation-circle mr-2"></i>
                  Une erreur est survenue. Veuillez m'appeler directement au 06 XX XX XX XX.
                </div>

                <button 
                  type="submit"
                  id="submit-btn"
                  class="btn-primary text-white w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3"
                >
                  <i class="fas fa-paper-plane"></i>
                  Envoyer ma demande
                </button>

                <p class="text-xs text-gray-400 text-center">
                  <i class="fas fa-lock mr-1"></i>
                  Vos données sont protégées · Réponse garantie sous 2h
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* FAQ rapide avant contact */}
    <section class="py-16 px-4 bg-gray-50">
      <div class="max-w-4xl mx-auto">
        <h2 class="text-2xl font-black text-gray-900 mb-8 text-center">Questions fréquentes avant de contacter</h2>
        <div class="space-y-3" id="contact-faq">
          {[
            {
              id: "q1",
              q: "Intervenez-vous dans ma ville ?",
              a: "J'interviens à Bandol, Sanary-sur-Mer, Six-Fours-les-Plages, Le Beausset, La Cadière-d'Azur et Le Castellet. Pour les communes limitrophes, contactez-moi pour confirmer !"
            },
            {
              id: "q2",
              q: "Combien de temps pour obtenir un devis ?",
              a: "Je réponds sous 2h en journée. Après réception de votre message, je vous rappelle pour convenir d'une visite gratuite chez vous."
            },
            {
              id: "q3",
              q: "Les devis sont-ils vraiment gratuits ?",
              a: "Oui, 100% gratuit et sans engagement. La visite d'évaluation est offerte."
            },
            {
              id: "q4",
              q: "Puis-je vous joindre en urgence ?",
              a: "Oui ! En haute saison (mai-septembre), je suis joignable 7j/7. Pour les urgences (eau verte, panne), appelez directement au 06 XX XX XX XX."
            }
          ].map(item => (
            <div class="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <button 
                class="w-full text-left px-5 py-4 font-semibold text-gray-900 flex justify-between items-center hover:text-pool-600 transition-colors"
                onclick={`toggleAccordion('contact-${item.id}')`}
              >
                <span>{item.q}</span>
                <i id={`icon-contact-${item.id}`} class="fas fa-chevron-down text-pool-400 transition-transform flex-shrink-0 ml-3"></i>
              </button>
              <div id={`acc-contact-${item.id}`} class="accordion-content">
                <div class="px-5 pb-4 text-gray-500 text-sm leading-relaxed border-t border-gray-50">{item.a}</div>
              </div>
            </div>
          ))}
        </div>
        <div class="text-center mt-8">
          <a href="/faq" class="text-pool-600 font-semibold hover:text-pool-700 transition-colors text-sm">
            Voir toutes les questions fréquentes → 
          </a>
        </div>
      </div>
    </section>

    {/* Script formulaire */}
    <script dangerouslySetInnerHTML={{ __html: `
      async function handleSubmit(e) {
        e.preventDefault();
        const btn = document.getElementById('submit-btn');
        const success = document.getElementById('form-success');
        const error = document.getElementById('form-error');
        
        btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Envoi en cours...';
        btn.disabled = true;
        
        const form = e.target;
        const data = new FormData(form);
        
        try {
          const response = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: data.get('name'),
              email: data.get('email'),
              phone: data.get('phone'),
              city: data.get('city'),
              request_type: data.get('request_type'),
              message: data.get('message')
            })
          });
          
          if (response.ok) {
            success.classList.remove('hidden');
            error.classList.add('hidden');
            form.reset();
            btn.innerHTML = '<i class="fas fa-check mr-2"></i>Message envoyé !';
            btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
          } else {
            throw new Error('Erreur serveur');
          }
        } catch(err) {
          error.classList.remove('hidden');
          success.classList.add('hidden');
          btn.innerHTML = '<i class="fas fa-paper-plane mr-2"></i>Réessayer';
          btn.disabled = false;
        }
      }
    `}} />
  </Layout>
)
