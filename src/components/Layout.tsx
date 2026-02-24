import type { FC, PropsWithChildren } from 'hono/jsx'

type LayoutProps = PropsWithChildren<{
  title?: string
  description?: string
  currentPage?: string
}>

export const Layout: FC<LayoutProps> = ({ 
  children, 
  title = "Vincent Piscines - Entretien piscine Bandol",
  description = "Spécialiste de l'entretien et nettoyage de piscines à Bandol et environs. Tarifs transparents, intervention rapide, disponible 7j/7.",
  currentPage = "/"
}) => {
  return (
    <html lang="fr">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content={description} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="fr_FR" />
        <title>{title}</title>
        <link rel="icon" type="image/svg+xml" href="/static/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.0/css/all.min.css" rel="stylesheet" />
        <script src="https://cdn.tailwindcss.com"></script>
        <script dangerouslySetInnerHTML={{ __html: `
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  'pool': {
                    50: '#f0f9ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#0ea5e9',
                    600: '#0284c7',
                    700: '#0369a1',
                    800: '#075985',
                    900: '#0c4a6e',
                  },
                  'navy': {
                    500: '#1d4ed8',
                    600: '#1e3a8a',
                    700: '#1e3a8a',
                    800: '#1e3a8a',
                  }
                },
                fontFamily: {
                  sans: ['Inter', 'sans-serif']
                }
              }
            }
          }
        `}} />
        <style dangerouslySetInnerHTML={{ __html: `
          * { font-family: 'Inter', sans-serif; }
          html { scroll-behavior: smooth; }
          .nav-link { transition: color 0.2s; }
          .nav-link:hover { color: #0ea5e9; }
          .nav-link.active { color: #0ea5e9; font-weight: 600; }
          .btn-primary {
            background: linear-gradient(135deg, #0ea5e9, #0284c7);
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(14, 165, 233, 0.3);
          }
          .btn-primary:hover {
            background: linear-gradient(135deg, #0284c7, #075985);
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(14, 165, 233, 0.4);
          }
          .btn-secondary {
            border: 2px solid white;
            transition: all 0.3s ease;
          }
          .btn-secondary:hover {
            background: white;
            color: #0ea5e9;
          }
          .card-hover {
            transition: all 0.3s ease;
          }
          .card-hover:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 40px rgba(0,0,0,0.12);
          }
          .hero-bg {
            background: linear-gradient(135deg, rgba(7,89,133,0.88) 0%, rgba(14,165,233,0.75) 100%),
              url('https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=1920&q=80') center/cover no-repeat;
          }
          .mobile-menu { display: none; }
          .mobile-menu.open { display: block; }
          .hamburger-line {
            display: block;
            width: 24px;
            height: 2px;
            background: #1e3a8a;
            margin: 5px 0;
            transition: all 0.3s;
          }
          .whatsapp-btn {
            position: fixed;
            bottom: 24px;
            right: 24px;
            z-index: 9999;
            background: #25D366;
            color: white;
            border-radius: 50px;
            padding: 12px 20px;
            display: flex;
            align-items: center;
            gap: 8px;
            font-weight: 600;
            font-size: 14px;
            box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
            text-decoration: none;
            transition: all 0.3s;
          }
          .whatsapp-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 25px rgba(37, 211, 102, 0.5);
          }
          .phone-bar {
            background: linear-gradient(135deg, #1e3a8a, #0369a1);
          }
          .accordion-content {
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.4s ease;
          }
          .accordion-content.open {
            max-height: 500px;
          }
          .star { color: #f59e0b; }
          .offer-card {
            transition: all 0.3s ease;
          }
          .offer-card:hover {
            transform: translateY(-8px);
          }
          .offer-card.featured {
            border: 3px solid #0ea5e9;
            position: relative;
          }
          @media (max-width: 768px) {
            .hide-mobile { display: none !important; }
          }
          .gradient-text {
            background: linear-gradient(135deg, #0ea5e9, #1e3a8a);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          table { border-collapse: collapse; }
          .price-badge {
            background: linear-gradient(135deg, #0ea5e9, #0369a1);
          }
        `}} />
      </head>
      <body class="bg-white text-gray-800 antialiased">
        {/* Top bar phone */}
        <div class="phone-bar text-white text-sm py-2 px-4">
          <div class="max-w-6xl mx-auto flex justify-between items-center">
            <span class="flex items-center gap-2">
              <i class="fas fa-map-marker-alt text-pool-300"></i>
              <span>Bandol · Sanary · Six-Fours · Le Beausset</span>
            </span>
            <a href="tel:+33600000000" class="flex items-center gap-2 font-semibold hover:text-pool-300 transition-colors">
              <i class="fas fa-phone"></i>
              <span>06 XX XX XX XX</span>
            </a>
          </div>
        </div>

        {/* Navigation */}
        <nav class="bg-white shadow-md sticky top-0 z-50">
          <div class="max-w-6xl mx-auto px-4 py-4">
            <div class="flex justify-between items-center">
              {/* Logo */}
              <a href="/" class="flex items-center gap-3 group">
                <div class="w-10 h-10 bg-gradient-to-br from-pool-500 to-pool-700 rounded-xl flex items-center justify-center shadow-md">
                  <i class="fas fa-swimming-pool text-white text-lg"></i>
                </div>
                <div class="leading-tight">
                  <div class="font-bold text-lg text-navy-600" style="color:#1e3a8a">Vincent Piscines</div>
                  <div class="text-xs text-gray-500">Entretien & Nettoyage · Bandol</div>
                </div>
              </a>

              {/* Desktop nav */}
              <div class="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
                <a href="/" class={`nav-link ${currentPage === '/' ? 'active' : ''}`}>Accueil</a>
                <a href="/offres" class={`nav-link ${currentPage === '/offres' ? 'active' : ''}`}>Nos offres</a>
                <a href="/tarifs" class={`nav-link ${currentPage === '/tarifs' ? 'active' : ''}`}>Tarifs</a>
                <a href="/galerie" class={`nav-link ${currentPage === '/galerie' ? 'active' : ''}`}>Galerie</a>
                <a href="/faq" class={`nav-link ${currentPage === '/faq' ? 'active' : ''}`}>FAQ</a>
                <a href="/a-propos" class={`nav-link ${currentPage === '/a-propos' ? 'active' : ''}`}>À propos</a>
                <a href="/contact" class="btn-primary text-white px-5 py-2.5 rounded-xl font-semibold text-sm ml-2">
                  <i class="fas fa-file-alt mr-2"></i>Devis gratuit
                </a>
              </div>

              {/* Hamburger */}
              <button id="menu-toggle" class="md:hidden p-2" onclick="toggleMenu()">
                <span class="hamburger-line"></span>
                <span class="hamburger-line"></span>
                <span class="hamburger-line"></span>
              </button>
            </div>

            {/* Mobile menu */}
            <div id="mobile-menu" class="mobile-menu md:hidden mt-4 pb-4 border-t border-gray-100">
              <div class="flex flex-col gap-3 pt-4">
                <a href="/" class="text-gray-700 font-medium py-2 px-3 rounded-lg hover:bg-pool-50 hover:text-pool-600 transition-colors">
                  <i class="fas fa-home mr-2 text-pool-500"></i>Accueil
                </a>
                <a href="/offres" class="text-gray-700 font-medium py-2 px-3 rounded-lg hover:bg-pool-50 hover:text-pool-600 transition-colors">
                  <i class="fas fa-list-alt mr-2 text-pool-500"></i>Nos offres
                </a>
                <a href="/tarifs" class="text-gray-700 font-medium py-2 px-3 rounded-lg hover:bg-pool-50 hover:text-pool-600 transition-colors">
                  <i class="fas fa-tag mr-2 text-pool-500"></i>Tarifs
                </a>
                <a href="/galerie" class="text-gray-700 font-medium py-2 px-3 rounded-lg hover:bg-pool-50 hover:text-pool-600 transition-colors">
                  <i class="fas fa-images mr-2 text-pool-500"></i>Galerie
                </a>
                <a href="/faq" class="text-gray-700 font-medium py-2 px-3 rounded-lg hover:bg-pool-50 hover:text-pool-600 transition-colors">
                  <i class="fas fa-question-circle mr-2 text-pool-500"></i>FAQ
                </a>
                <a href="/a-propos" class="text-gray-700 font-medium py-2 px-3 rounded-lg hover:bg-pool-50 hover:text-pool-600 transition-colors">
                  <i class="fas fa-user mr-2 text-pool-500"></i>À propos
                </a>
                <a href="/contact" class="btn-primary text-white px-5 py-3 rounded-xl font-semibold text-center mt-2">
                  <i class="fas fa-file-alt mr-2"></i>Devis gratuit en 24h
                </a>
                <a href="tel:+33600000000" class="flex items-center justify-center gap-2 bg-green-500 text-white px-5 py-3 rounded-xl font-semibold">
                  <i class="fas fa-phone"></i>Appeler Vincent
                </a>
              </div>
            </div>
          </div>
        </nav>

        {/* Main content */}
        <main>
          {children}
        </main>

        {/* Footer */}
        <footer class="bg-gray-900 text-gray-300">
          <div class="max-w-6xl mx-auto px-4 py-12">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Logo & description */}
              <div class="md:col-span-1">
                <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-gradient-to-br from-pool-500 to-pool-700 rounded-xl flex items-center justify-center">
                    <i class="fas fa-swimming-pool text-white"></i>
                  </div>
                  <div>
                    <div class="font-bold text-white text-lg">Vincent Piscines</div>
                    <div class="text-xs text-gray-400">Bandol, Var</div>
                  </div>
                </div>
                <p class="text-sm text-gray-400 leading-relaxed">
                  Entretien et nettoyage de piscines à Bandol. Votre piscine nickel, on s'occupe de tout !
                </p>
                <div class="flex gap-3 mt-4">
                  <a href="#" class="w-9 h-9 bg-pool-600 rounded-lg flex items-center justify-center hover:bg-pool-500 transition-colors">
                    <i class="fab fa-facebook-f text-white text-sm"></i>
                  </a>
                  <a href="#" class="w-9 h-9 bg-pool-600 rounded-lg flex items-center justify-center hover:bg-pool-500 transition-colors">
                    <i class="fab fa-instagram text-white text-sm"></i>
                  </a>
                </div>
              </div>

              {/* Navigation */}
              <div>
                <h4 class="font-semibold text-white mb-4">Navigation</h4>
                <ul class="space-y-2 text-sm">
                  <li><a href="/" class="hover:text-pool-400 transition-colors">Accueil</a></li>
                  <li><a href="/offres" class="hover:text-pool-400 transition-colors">Nos offres</a></li>
                  <li><a href="/tarifs" class="hover:text-pool-400 transition-colors">Tarifs</a></li>
                  <li><a href="/galerie" class="hover:text-pool-400 transition-colors">Galerie</a></li>
                  <li><a href="/faq" class="hover:text-pool-400 transition-colors">FAQ</a></li>
                  <li><a href="/a-propos" class="hover:text-pool-400 transition-colors">À propos</a></li>
                  <li><a href="/contact" class="hover:text-pool-400 transition-colors">Contact</a></li>
                </ul>
              </div>

              {/* Services */}
              <div>
                <h4 class="font-semibold text-white mb-4">Nos services</h4>
                <ul class="space-y-2 text-sm">
                  <li><a href="/offres" class="hover:text-pool-400 transition-colors">Formule Tout Inclus</a></li>
                  <li><a href="/offres" class="hover:text-pool-400 transition-colors">Formule Sérénité</a></li>
                  <li><a href="/offres" class="hover:text-pool-400 transition-colors">Formule Liberté</a></li>
                  <li><a href="/offres" class="hover:text-pool-400 transition-colors">Formule Vacances</a></li>
                  <li><a href="/tarifs" class="hover:text-pool-400 transition-colors">Remise en service</a></li>
                  <li><a href="/tarifs" class="hover:text-pool-400 transition-colors">Hivernage</a></li>
                  <li><a href="/tarifs" class="hover:text-pool-400 transition-colors">Dépannage urgence</a></li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 class="font-semibold text-white mb-4">Contact</h4>
                <ul class="space-y-3 text-sm">
                  <li class="flex items-start gap-2">
                    <i class="fas fa-phone text-pool-400 mt-1"></i>
                    <a href="tel:+33600000000" class="hover:text-pool-400 transition-colors">06 XX XX XX XX</a>
                  </li>
                  <li class="flex items-start gap-2">
                    <i class="fas fa-envelope text-pool-400 mt-1"></i>
                    <a href="mailto:contact@vincent-piscines.fr" class="hover:text-pool-400 transition-colors">contact@vincent-piscines.fr</a>
                  </li>
                  <li class="flex items-start gap-2">
                    <i class="fas fa-map-marker-alt text-pool-400 mt-1"></i>
                    <span>Bandol, Var (83)</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <i class="fas fa-clock text-pool-400 mt-1"></i>
                    <span>Lun-Ven 8h-19h · Sam 9h-18h</span>
                  </li>
                </ul>
                <div class="mt-4 p-3 bg-gray-800 rounded-xl text-xs text-gray-400">
                  <div class="flex items-center gap-2 mb-1">
                    <i class="fas fa-shield-alt text-green-400"></i>
                    <span class="text-green-400 font-medium">Auto-entrepreneur déclaré</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <i class="fas fa-check-circle text-green-400"></i>
                    <span class="text-green-400 font-medium">Assurance RC Pro</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
              <span>© 2025 Vincent Piscines · Tous droits réservés</span>
              <div class="flex gap-4">
                <a href="/mentions-legales" class="hover:text-gray-300 transition-colors">Mentions légales</a>
                <a href="/politique-confidentialite" class="hover:text-gray-300 transition-colors">Politique de confidentialité</a>
              </div>
              <span>Entretien piscine Bandol, Var (83)</span>
            </div>
          </div>
        </footer>

        {/* WhatsApp floating button */}
        <a href="https://wa.me/33600000000?text=Bonjour%20Vincent,%20je%20souhaite%20un%20devis%20pour%20l'entretien%20de%20ma%20piscine" 
           class="whatsapp-btn" target="_blank" rel="noopener">
          <i class="fab fa-whatsapp text-xl"></i>
          <span class="hide-mobile">Devis WhatsApp</span>
        </a>

        {/* Scripts */}
        <script dangerouslySetInnerHTML={{ __html: `
          function toggleMenu() {
            const menu = document.getElementById('mobile-menu');
            menu.classList.toggle('open');
          }

          // Accordion FAQ
          function toggleAccordion(id) {
            const content = document.getElementById('acc-' + id);
            const icon = document.getElementById('icon-' + id);
            if (content) {
              content.classList.toggle('open');
              if (icon) {
                icon.style.transform = content.classList.contains('open') ? 'rotate(180deg)' : 'rotate(0)';
              }
            }
          }

          // Smooth reveal on scroll
          const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
              }
            });
          }, { threshold: 0.1 });

          document.querySelectorAll('.reveal').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
          });
        `}} />
      </body>
    </html>
  )
}
