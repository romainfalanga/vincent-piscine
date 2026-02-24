import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { HomePage } from './pages/Home'
import { Layout } from './components/Layout'

const app = new Hono()

// CORS pour l'API
app.use('/api/*', cors())

// ============================
// PAGE UNIQUE
// ============================

app.get('/', (c) => c.html(<HomePage />))

// Redirections 301 — toutes les anciennes URLs pointent vers la page d'accueil avec ancre
app.get('/tarifs',              (c) => c.redirect('/#nos-tarifs', 301))
app.get('/contact',             (c) => c.redirect('/#contact',    301))
app.get('/offres',              (c) => c.redirect('/#nos-tarifs', 301))
app.get('/faq',                 (c) => c.redirect('/#contact',    301))
app.get('/galerie',             (c) => c.redirect('/',            301))
app.get('/a-propos',            (c) => c.redirect('/',            301))

// Mentions légales & RGPD (pages autonomes hors single-page)
app.get('/mentions-legales', (c) => c.html(
  <Layout title="Mentions légales - Vincent Piscines" description="Mentions légales du site Vincent Piscines - Entretien piscine Bandol">
    <section class="py-20 px-4 bg-white min-h-screen">
      <div class="max-w-3xl mx-auto">
        <h1 class="text-3xl font-black text-gray-900 mb-8">Mentions légales</h1>
        <div class="prose text-gray-600 space-y-6">
          <div>
            <h2 class="text-xl font-bold text-gray-900 mb-3">Éditeur du site</h2>
            <p>Vincent [Nom de famille à compléter]<br/>
            Auto-entrepreneur — SIRET : [À compléter]<br/>
            Adresse : Bandol, Var (83)<br/>
            Téléphone : 06 XX XX XX XX<br/>
            Email : vincent@piscines-bandol.fr</p>
          </div>
          <div>
            <h2 class="text-xl font-bold text-gray-900 mb-3">Hébergement</h2>
            <p>Site hébergé par Cloudflare, Inc.<br/>
            101 Townsend St, San Francisco, CA 94107, USA</p>
          </div>
          <div>
            <h2 class="text-xl font-bold text-gray-900 mb-3">Propriété intellectuelle</h2>
            <p>L'ensemble du contenu de ce site (textes, images, design) est protégé par le droit d'auteur. Toute reproduction sans autorisation est interdite.</p>
          </div>
        </div>
        <div class="mt-10">
          <a href="/" class="text-pool-600 font-semibold hover:text-pool-700">← Retour à l'accueil</a>
        </div>
      </div>
    </section>
  </Layout>
))

app.get('/politique-confidentialite', (c) => c.html(
  <Layout title="Politique de confidentialité - Vincent Piscines" description="Politique de confidentialité RGPD - Vincent Piscines Bandol">
    <section class="py-20 px-4 bg-white min-h-screen">
      <div class="max-w-3xl mx-auto">
        <h1 class="text-3xl font-black text-gray-900 mb-8">Politique de confidentialité</h1>
        <div class="prose text-gray-600 space-y-6">
          <div>
            <h2 class="text-xl font-bold text-gray-900 mb-3">Données collectées</h2>
            <p>Le formulaire de contact collecte : nom, email, téléphone, ville et message. Ces données sont utilisées uniquement pour vous recontacter dans le cadre de votre demande.</p>
          </div>
          <div>
            <h2 class="text-xl font-bold text-gray-900 mb-3">Durée de conservation</h2>
            <p>Les données sont conservées pendant 3 ans maximum après le dernier contact.</p>
          </div>
          <div>
            <h2 class="text-xl font-bold text-gray-900 mb-3">Vos droits (RGPD)</h2>
            <p>Droit d'accès, rectification, effacement et portabilité. Contact : vincent@piscines-bandol.fr</p>
          </div>
        </div>
        <div class="mt-10">
          <a href="/" class="text-pool-600 font-semibold hover:text-pool-700">← Retour à l'accueil</a>
        </div>
      </div>
    </section>
  </Layout>
))

// ============================
// API
// ============================

app.get('/api/health', (c) => c.json({ status: 'ok', service: 'Vincent Piscines' }))

app.post('/api/contact', async (c) => {
  try {
    const body = await c.req.json()
    const { name, email, phone, city, request_type, message } = body

    if (!name || !email || !phone || !message) {
      return c.json({ error: 'Champs requis manquants' }, 400)
    }

    console.log('=== NOUVELLE DEMANDE DE CONTACT ===')
    console.log('Nom:', name, '| Email:', email, '| Tel:', phone, '| Ville:', city)
    console.log('Type:', request_type, '| Message:', message)
    console.log('===================================')

    return c.json({ success: true, message: 'Message reçu ! Je vous réponds sous 2h.' })
  } catch (error) {
    return c.json({ error: 'Erreur serveur' }, 500)
  }
})

// ============================
// 404
// ============================

app.notFound((c) => c.html(
  <Layout title="Page introuvable - Vincent Piscines" description="Page introuvable">
    <section class="py-32 px-4 bg-white text-center min-h-screen">
      <div class="max-w-xl mx-auto">
        <div class="text-8xl mb-6">🏊</div>
        <h1 class="text-6xl font-black text-gray-200 mb-4">404</h1>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Cette page n'existe pas !</h2>
        <p class="text-gray-500 mb-8">Retournez à l'accueil, votre piscine vous attend.</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/" class="btn-primary text-white px-8 py-4 rounded-xl font-bold text-lg inline-flex items-center gap-2">
            <i class="fas fa-home"></i>Retour à l'accueil
          </a>
          <a href="/#contact" class="bg-gray-100 text-gray-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-200 transition-colors inline-flex items-center gap-2">
            <i class="fas fa-envelope"></i>Nous contacter
          </a>
        </div>
      </div>
    </section>
  </Layout>
, 404))

export default app
