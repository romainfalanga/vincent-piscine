import type { FC, PropsWithChildren } from 'hono/jsx'

type LayoutProps = PropsWithChildren<{
  title?: string
  description?: string
}>

export const Layout: FC<LayoutProps> = ({
  children,
  title = "Vincent Piscines - Entretien piscine Bandol",
  description = "Spécialiste de l'entretien et nettoyage de piscines à Bandol et environs. Tarifs transparents, intervention rapide, disponible 7j/7.",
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
                    50:  '#f0f9ff',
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
                },
                fontFamily: { sans: ['Inter', 'sans-serif'] }
              }
            }
          }
        `}} />
        <style dangerouslySetInnerHTML={{ __html: `
          * { font-family: 'Inter', sans-serif; box-sizing: border-box; }
          html { scroll-behavior: smooth; }

          /* ─── NAV ─── */
          #main-nav {
            position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
            transition: background 0.3s, box-shadow 0.3s, padding 0.3s;
            padding: 20px 0;
          }
          #main-nav.scrolled {
            background: rgba(255,255,255,0.97);
            backdrop-filter: blur(12px);
            box-shadow: 0 2px 20px rgba(0,0,0,0.08);
            padding: 12px 0;
          }
          #main-nav.scrolled .nav-logo-text { color: #1e3a8a; }
          #main-nav.scrolled .nav-logo-sub  { color: #6b7280; }
          #main-nav.scrolled .nav-link      { color: #374151; }
          #main-nav.scrolled .nav-link:hover { color: #0ea5e9; }
          #main-nav.scrolled .hamburger-line { background: #1e3a8a; }

          .nav-logo-text { color: white; font-weight: 800; font-size: 1.1rem; line-height: 1.2; transition: color 0.3s; }
          .nav-logo-sub  { color: rgba(255,255,255,0.7); font-size: 0.7rem; transition: color 0.3s; }
          .nav-link {
            color: rgba(255,255,255,0.9); font-weight: 500; font-size: 0.9rem;
            text-decoration: none; transition: color 0.2s; position: relative; padding: 4px 0;
          }
          .nav-link::after {
            content: ''; position: absolute; bottom: -2px; left: 0; right: 0;
            height: 2px; background: #0ea5e9; border-radius: 1px;
            transform: scaleX(0); transition: transform 0.25s;
          }
          .nav-link:hover::after, .nav-link.active::after { transform: scaleX(1); }
          .nav-link.active { color: #0ea5e9 !important; font-weight: 600; }
          #main-nav.scrolled .nav-link.active { color: #0ea5e9 !important; }

          .hamburger-line {
            display: block; width: 22px; height: 2px;
            background: white; margin: 5px 0; transition: all 0.3s; border-radius: 2px;
          }
          #mobile-menu {
            display: none; position: fixed; top: 64px; left: 0; right: 0;
            background: white; box-shadow: 0 8px 30px rgba(0,0,0,0.12); z-index: 999;
          }
          #mobile-menu.open { display: block; }

          /* ─── BOUTONS ─── */
          .btn-primary {
            background: linear-gradient(135deg, #0ea5e9, #0284c7);
            transition: all 0.3s; box-shadow: 0 4px 15px rgba(14,165,233,0.35);
            cursor: pointer; display: inline-flex; align-items: center; gap: 8px;
          }
          .btn-primary:hover {
            background: linear-gradient(135deg, #0284c7, #075985);
            transform: translateY(-2px); box-shadow: 0 6px 20px rgba(14,165,233,0.45);
          }
          .btn-outline-white {
            border: 2px solid rgba(255,255,255,0.8); color: white;
            transition: all 0.3s; display: inline-flex; align-items: center; gap: 8px;
          }
          .btn-outline-white:hover { background: white; color: #0ea5e9; }

          /* ─── HERO ─── */
          .hero-bg {
            position: relative;
            background: url('https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1920&q=90') center 60%/cover no-repeat;
          }
          .hero-bg::before {
            content: ''; position: absolute; inset: 0;
            background: linear-gradient(
              105deg,
              rgba(7,40,80,0.86) 0%,
              rgba(3,105,161,0.60) 50%,
              rgba(0,0,0,0.08) 100%
            );
          }

          /* ─── CARDS ─── */
          .card-hover { transition: all 0.3s ease; }
          .card-hover:hover { transform: translateY(-5px); box-shadow: 0 20px 40px rgba(0,0,0,0.10); }
          .offer-card { transition: all 0.3s ease; }
          .offer-card:hover { transform: translateY(-6px); }

          /* ─── UTILS ─── */
          .gradient-text {
            background: linear-gradient(135deg, #0ea5e9, #1e3a8a);
            -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
          }
          .section-badge {
            display: inline-flex; align-items: center; gap: 8px;
            background: #f0f9ff; color: #0284c7;
            padding: 6px 16px; border-radius: 999px; font-size: 0.8rem; font-weight: 600; margin-bottom: 16px;
          }
          .star { color: #f59e0b; }
          table { border-collapse: collapse; }

          /* ─── WHATSAPP ─── */
          .whatsapp-btn {
            position: fixed; bottom: 24px; right: 24px; z-index: 9999;
            background: #25D366; color: white; border-radius: 50px;
            padding: 13px 22px; display: flex; align-items: center; gap: 8px;
            font-weight: 600; font-size: 14px; text-decoration: none;
            box-shadow: 0 4px 20px rgba(37,211,102,0.45); transition: all 0.3s;
          }
          .whatsapp-btn:hover { transform: translateY(-3px); box-shadow: 0 8px 25px rgba(37,211,102,0.55); }

          /* ─── ACCORDION ─── */
          .accordion-content { max-height: 0; overflow: hidden; transition: max-height 0.35s ease; }
          .accordion-content.open { max-height: 600px; }

          /* ─── REVEAL ─── */
          .reveal { opacity: 0; transform: translateY(18px); transition: opacity 0.6s ease, transform 0.6s ease; }
          .reveal.visible { opacity: 1; transform: translateY(0); }

          @media (max-width: 768px) {
            .hide-mobile { display: none !important; }
          }
        `}} />
      </head>
      <body class="bg-white text-gray-800 antialiased">

        {/* ══════════════ NAVIGATION FIXE ══════════════ */}
        <nav id="main-nav">
          <div class="max-w-6xl mx-auto px-5 flex items-center justify-between">

            {/* Logo */}
            <a href="#accueil" class="flex items-center gap-3 flex-shrink-0" onclick="smoothNav('#accueil')">
              <div class="w-10 h-10 bg-gradient-to-br from-pool-400 to-pool-700 rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
                <i class="fas fa-swimming-pool text-white text-base"></i>
              </div>
              <div>
                <div class="nav-logo-text">Vincent Piscines</div>
                <div class="nav-logo-sub">Entretien &amp; Nettoyage · Bandol</div>
              </div>
            </a>

            {/* Liens desktop */}
            <div class="hidden md:flex items-center gap-7">
              <a href="#accueil"   class="nav-link" onclick="smoothNav('#accueil')">Accueil</a>
              <a href="#services"  class="nav-link" onclick="smoothNav('#services')">Nos services</a>
              <a href="#nos-tarifs" class="nav-link" onclick="smoothNav('#nos-tarifs')">Nos tarifs</a>
              <a href="#secteur"   class="nav-link" onclick="smoothNav('#secteur')">Secteur</a>
              <a href="#avis"      class="nav-link" onclick="smoothNav('#avis')">Avis</a>
              <a href="#contact"   class="btn-primary text-white px-5 py-2.5 rounded-xl font-semibold text-sm" onclick="smoothNav('#contact')">
                <i class="fas fa-file-alt" style="font-size:12px"></i>Devis gratuit
              </a>
            </div>

            {/* Hamburger mobile */}
            <button id="menu-toggle" class="md:hidden p-2 flex flex-col" onclick="toggleMobileMenu()">
              <span class="hamburger-line"></span>
              <span class="hamburger-line"></span>
              <span class="hamburger-line"></span>
            </button>
          </div>
        </nav>

        {/* Menu mobile déroulant */}
        <div id="mobile-menu">
          <div class="px-5 py-4 space-y-1">
            {[
              { href: "#accueil",    icon: "fas fa-home",         label: "Accueil" },
              { href: "#services",   icon: "fas fa-swimmer",      label: "Nos services" },
              { href: "#nos-tarifs", icon: "fas fa-tag",          label: "Nos tarifs" },
              { href: "#secteur",    icon: "fas fa-map-marker-alt",label: "Secteur" },
              { href: "#avis",       icon: "fas fa-star",         label: "Avis clients" },
            ].map(l => (
              <button
                class="w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-pool-50 hover:text-pool-600 transition-colors"
                onclick={`smoothNav('${l.href}'); closeMobileMenu();`}
              >
                <i class={`${l.icon} text-pool-400 w-4 text-center`}></i>
                {l.label}
              </button>
            ))}
            <button
              class="w-full btn-primary text-white px-5 py-3 rounded-xl font-bold mt-2 justify-center"
              onclick="smoothNav('#contact'); closeMobileMenu();"
            >
              <i class="fas fa-file-alt"></i>Devis gratuit en 24h
            </button>
            <a href="tel:+33600000000" class="w-full flex items-center justify-center gap-2 bg-green-500 text-white px-5 py-3 rounded-xl font-bold mt-1">
              <i class="fas fa-phone"></i>Appeler Vincent
            </a>
          </div>
        </div>

        {/* Main */}
        <main>{children}</main>

        {/* ══════════════ FOOTER ══════════════ */}
        <footer class="bg-gray-900 text-gray-400">
          <div class="max-w-6xl mx-auto px-5 py-12">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">

              {/* Identité */}
              <div>
                <div class="flex items-center gap-3 mb-4">
                  <div class="w-9 h-9 bg-gradient-to-br from-pool-500 to-pool-700 rounded-xl flex items-center justify-center">
                    <i class="fas fa-swimming-pool text-white text-sm"></i>
                  </div>
                  <div>
                    <div class="font-bold text-white">Vincent Piscines</div>
                    <div class="text-xs text-gray-500">Bandol, Var (83)</div>
                  </div>
                </div>
                <p class="text-sm leading-relaxed mb-4">Entretien et nettoyage de piscines à Bandol.<br/>Votre piscine nickel, on s'occupe de tout !</p>
                <div class="flex gap-3">
                  <a href="#" class="w-8 h-8 bg-pool-700 rounded-lg flex items-center justify-center hover:bg-pool-600 transition-colors">
                    <i class="fab fa-facebook-f text-white text-xs"></i>
                  </a>
                  <a href="#" class="w-8 h-8 bg-pool-700 rounded-lg flex items-center justify-center hover:bg-pool-600 transition-colors">
                    <i class="fab fa-instagram text-white text-xs"></i>
                  </a>
                </div>
              </div>

              {/* Navigation */}
              <div>
                <h4 class="font-semibold text-white mb-4 text-sm">Navigation</h4>
                <ul class="space-y-2 text-sm">
                  {[
                    ["#accueil",    "Accueil"],
                    ["#services",   "Nos services"],
                    ["#nos-tarifs", "Nos tarifs"],
                    ["#secteur",    "Secteur"],
                    ["#avis",       "Avis clients"],
                    ["#contact",    "Contact & Devis"],
                  ].map(([href, label]) => (
                    <li>
                      <button class="hover:text-pool-400 transition-colors text-left" onclick={`smoothNav('${href}')`}>
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 class="font-semibold text-white mb-4 text-sm">Contact</h4>
                <ul class="space-y-3 text-sm">
                  <li class="flex items-center gap-2">
                    <i class="fas fa-phone text-pool-400 w-4 text-center"></i>
                    <a href="tel:+33600000000" class="hover:text-pool-400 transition-colors">06 XX XX XX XX</a>
                  </li>
                  <li class="flex items-center gap-2">
                    <i class="fas fa-envelope text-pool-400 w-4 text-center"></i>
                    <a href="mailto:vincent@piscines-bandol.fr" class="hover:text-pool-400 transition-colors">vincent@piscines-bandol.fr</a>
                  </li>
                  <li class="flex items-center gap-2">
                    <i class="fas fa-map-marker-alt text-pool-400 w-4 text-center"></i>
                    <span>Bandol · Sanary · Six-Fours · Le Beausset</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <i class="fas fa-clock text-pool-400 w-4 text-center mt-0.5"></i>
                    <span>Lun–Ven 8h–19h · Sam 9h–18h<br/><span class="text-xs text-gray-500">Dim : urgences haute saison</span></span>
                  </li>
                </ul>
                <div class="mt-4 flex items-center gap-2 text-xs text-green-400 bg-gray-800 rounded-xl px-3 py-2.5">
                  <i class="fas fa-shield-alt"></i>
                  <span>Auto-entrepreneur déclaré · RC Pro assurée</span>
                </div>
              </div>
            </div>

            <div class="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-600">
              <span>© 2025 Vincent Piscines · Tous droits réservés</span>
              <div class="flex gap-4">
                <a href="/mentions-legales" class="hover:text-gray-400 transition-colors">Mentions légales</a>
                <a href="/politique-confidentialite" class="hover:text-gray-400 transition-colors">Politique de confidentialité</a>
              </div>
              <span>Entretien piscine Bandol, Var (83)</span>
            </div>
          </div>
        </footer>

        {/* WhatsApp flottant */}
        <a href="https://wa.me/33600000000?text=Bonjour%20Vincent,%20je%20souhaite%20un%20devis%20pour%20ma%20piscine"
           class="whatsapp-btn" target="_blank" rel="noopener">
          <i class="fab fa-whatsapp text-xl"></i>
          <span class="hide-mobile">Devis WhatsApp</span>
        </a>

        {/* ══════════════ SCRIPTS ══════════════ */}
        <script dangerouslySetInnerHTML={{ __html: `
          /* ── Navigation fluide ── */
          function smoothNav(hash) {
            const el = document.querySelector(hash);
            if (!el) return;
            const nav = document.getElementById('main-nav');
            const offset = nav ? nav.offsetHeight + 12 : 80;
            window.scrollTo({ top: el.offsetTop - offset, behavior: 'smooth' });
          }

          /* ── Scroll : nav devient blanche + active link ── */
          const nav = document.getElementById('main-nav');
          const sections = ['accueil','services','nos-tarifs','secteur','avis','contact'];

          function onScroll() {
            if (window.scrollY > 60) nav.classList.add('scrolled');
            else nav.classList.remove('scrolled');

            // Active link
            let current = '';
            sections.forEach(id => {
              const el = document.getElementById(id);
              if (el && window.scrollY >= el.offsetTop - 120) current = id;
            });
            document.querySelectorAll('.nav-link').forEach(a => {
              const href = a.getAttribute('href') || a.getAttribute('data-href') || '';
              a.classList.toggle('active', href === '#' + current);
            });
          }
          window.addEventListener('scroll', onScroll, { passive: true });
          onScroll();

          /* ── Mobile menu ── */
          function toggleMobileMenu() {
            document.getElementById('mobile-menu').classList.toggle('open');
          }
          function closeMobileMenu() {
            document.getElementById('mobile-menu').classList.remove('open');
          }

          /* ── Accordion ── */
          function toggleAccordion(id) {
            const content = document.getElementById('acc-' + id);
            const icon    = document.getElementById('icon-' + id);
            if (!content) return;
            content.classList.toggle('open');
            if (icon) icon.style.transform = content.classList.contains('open') ? 'rotate(180deg)' : '';
          }

          /* ── Reveal on scroll ── */
          const observer = new IntersectionObserver(entries => {
            entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
          }, { threshold: 0.08 });
          document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

          /* ── Formulaire contact ── */
          async function handleSubmit(e) {
            e.preventDefault();
            const btn     = document.getElementById('submit-btn');
            const success = document.getElementById('form-success');
            const error   = document.getElementById('form-error');
            btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Envoi en cours…';
            btn.disabled  = true;
            const data    = new FormData(e.target);
            try {
              const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  name: data.get('name'), email: data.get('email'),
                  phone: data.get('phone'), city: data.get('city'),
                  request_type: data.get('request_type'), message: data.get('message')
                })
              });
              if (res.ok) {
                success.classList.remove('hidden'); error.classList.add('hidden');
                e.target.reset();
                btn.innerHTML = '<i class="fas fa-check mr-2"></i>Envoyé !';
                btn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
              } else throw new Error();
            } catch {
              error.classList.remove('hidden'); success.classList.add('hidden');
              btn.innerHTML = '<i class="fas fa-paper-plane mr-2"></i>Réessayer';
              btn.disabled = false;
            }
          }
        `}} />
      </body>
    </html>
  )
}
