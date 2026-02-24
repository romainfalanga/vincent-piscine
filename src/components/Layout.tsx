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
          /* ══════════════════════════════════════
             BASE
          ══════════════════════════════════════ */
          *, *::before, *::after { font-family: 'Inter', sans-serif; box-sizing: border-box; margin: 0; padding: 0; }
          html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
          body { background: #fff; color: #1f2937; -webkit-font-smoothing: antialiased; overflow-x: hidden; }

          /* ══════════════════════════════════════
             KEYFRAMES — performantes (GPU only)
          ══════════════════════════════════════ */
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(22px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to   { opacity: 1; }
          }
          @keyframes scaleIn {
            from { opacity: 0; transform: scale(0.94); }
            to   { opacity: 1; transform: scale(1); }
          }
          @keyframes shimmer {
            0%   { background-position: -200% center; }
            100% { background-position: 200% center; }
          }
          @keyframes pulseGlow {
            0%, 100% { box-shadow: 0 0 0 0 rgba(14,165,233,0.25); }
            50%       { box-shadow: 0 0 0 8px rgba(14,165,233,0); }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50%       { transform: translateY(-6px); }
          }
          @keyframes waveIn {
            from { opacity: 0; transform: translateY(10px) scaleX(0.97); }
            to   { opacity: 1; transform: translateY(0) scaleX(1); }
          }
          @keyframes spin { to { transform: rotate(360deg); } }
          @keyframes badgePop {
            0%   { opacity: 0; transform: scale(0.7) translateY(6px); }
            70%  { transform: scale(1.06) translateY(-2px); }
            100% { opacity: 1; transform: scale(1) translateY(0); }
          }

          /* ══════════════════════════════════════
             HERO ANIMATIONS (au chargement)
          ══════════════════════════════════════ */
          .hero-badge    { animation: fadeUp 0.7s ease both; animation-delay: 0.15s; }
          .hero-h1       { animation: fadeUp 0.8s ease both; animation-delay: 0.3s;  }
          .hero-sub      { animation: fadeUp 0.7s ease both; animation-delay: 0.48s; }
          .hero-cta      { animation: fadeUp 0.7s ease both; animation-delay: 0.62s; }
          .hero-pills    { animation: fadeUp 0.7s ease both; animation-delay: 0.78s; }
          .hero-wave svg { animation: waveIn 1s ease both; animation-delay: 0.5s;    }

          /* ══════════════════════════════════════
             REVEAL — scroll-driven (léger)
          ══════════════════════════════════════ */
          .reveal {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.55s cubic-bezier(.25,.46,.45,.94),
                        transform 0.55s cubic-bezier(.25,.46,.45,.94);
            will-change: opacity, transform;
          }
          .reveal.visible { opacity: 1; transform: translateY(0); }
          .reveal-scale {
            opacity: 0;
            transform: scale(0.96);
            transition: opacity 0.5s ease, transform 0.5s ease;
            will-change: opacity, transform;
          }
          .reveal-scale.visible { opacity: 1; transform: scale(1); }

          /* Délais révélation enchaînés */
          .reveal-d1 { transition-delay: 0.08s; }
          .reveal-d2 { transition-delay: 0.16s; }
          .reveal-d3 { transition-delay: 0.24s; }
          .reveal-d4 { transition-delay: 0.32s; }

          /* ══════════════════════════════════════
             NAV FIXE
          ══════════════════════════════════════ */
          #main-nav {
            position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
            transition: background 0.35s ease, box-shadow 0.35s ease, padding 0.35s ease;
            padding: 20px 0;
          }
          #main-nav.scrolled {
            background: rgba(255,255,255,0.97);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            box-shadow: 0 1px 0 rgba(0,0,0,0.06), 0 4px 24px rgba(0,0,0,0.07);
            padding: 12px 0;
          }
          #main-nav.scrolled .nav-logo-text { color: #1e3a8a; }
          #main-nav.scrolled .nav-logo-sub  { color: #6b7280; }
          #main-nav.scrolled .nav-link      { color: #374151; }
          #main-nav.scrolled .nav-link:hover { color: #0ea5e9; }
          #main-nav.scrolled .hamburger-line { background: #1e3a8a; }

          .nav-logo-text { color: white; font-weight: 800; font-size: 1.05rem; line-height: 1.2; transition: color 0.3s; }
          .nav-logo-sub  { color: rgba(255,255,255,0.65); font-size: 0.68rem; letter-spacing: 0.02em; transition: color 0.3s; }
          .nav-link {
            color: rgba(255,255,255,0.9); font-weight: 500; font-size: 0.88rem;
            text-decoration: none; transition: color 0.2s; position: relative; padding: 4px 0;
          }
          .nav-link::after {
            content: ''; position: absolute; bottom: -2px; left: 0; right: 0;
            height: 2px; background: #0ea5e9; border-radius: 1px;
            transform: scaleX(0); transform-origin: center;
            transition: transform 0.25s cubic-bezier(.25,.46,.45,.94);
          }
          .nav-link:hover::after, .nav-link.active::after { transform: scaleX(1); }
          .nav-link.active { color: #0ea5e9 !important; font-weight: 600; }
          #main-nav.scrolled .nav-link.active { color: #0ea5e9 !important; }

          /* ══════════════════════════════════════
             HAMBURGER
          ══════════════════════════════════════ */
          .hamburger-line {
            display: block; width: 22px; height: 2px;
            background: white; border-radius: 2px;
            transition: transform 0.28s ease, opacity 0.28s ease, background 0.3s ease;
          }
          .hamburger-line + .hamburger-line { margin-top: 5px; }
          #menu-toggle.open .hamburger-line:nth-child(1) { transform: translateY(7px) rotate(45deg); }
          #menu-toggle.open .hamburger-line:nth-child(2) { opacity: 0; transform: scaleX(0); }
          #menu-toggle.open .hamburger-line:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

          #mobile-menu {
            display: none;
            position: fixed; top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(255,255,255,0.98);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            z-index: 998;
            padding-top: 80px;
            overflow-y: auto;
            opacity: 0;
            transform: translateY(-8px);
            transition: opacity 0.28s ease, transform 0.28s ease;
          }
          #mobile-menu.open {
            display: block;
            opacity: 1;
            transform: translateY(0);
          }
          .mobile-nav-item {
            opacity: 0;
            transform: translateX(-12px);
            transition: opacity 0.3s ease, transform 0.3s ease, background 0.2s, color 0.2s;
          }
          #mobile-menu.open .mobile-nav-item { opacity: 1; transform: translateX(0); }
          #mobile-menu.open .mobile-nav-item:nth-child(1) { transition-delay: 0.05s; }
          #mobile-menu.open .mobile-nav-item:nth-child(2) { transition-delay: 0.1s; }
          #mobile-menu.open .mobile-nav-item:nth-child(3) { transition-delay: 0.15s; }
          #mobile-menu.open .mobile-nav-item:nth-child(4) { transition-delay: 0.2s; }
          #mobile-menu.open .mobile-nav-item:nth-child(5) { transition-delay: 0.25s; }

          /* ══════════════════════════════════════
             BOUTONS
          ══════════════════════════════════════ */
          .btn-primary {
            background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
            transition: all 0.28s cubic-bezier(.25,.46,.45,.94);
            box-shadow: 0 4px 14px rgba(14,165,233,0.38);
            cursor: pointer; display: inline-flex; align-items: center; gap: 8px;
            will-change: transform, box-shadow;
          }
          .btn-primary:hover {
            background: linear-gradient(135deg, #0284c7 0%, #075985 100%);
            transform: translateY(-2px); box-shadow: 0 8px 22px rgba(14,165,233,0.42);
          }
          .btn-primary:active { transform: translateY(0); }
          .btn-primary.pulse { animation: pulseGlow 2.5s ease infinite; }

          .btn-outline-white {
            border: 2px solid rgba(255,255,255,0.75); color: white;
            transition: all 0.28s cubic-bezier(.25,.46,.45,.94);
            display: inline-flex; align-items: center; gap: 8px;
            will-change: transform, background;
          }
          .btn-outline-white:hover { background: rgba(255,255,255,0.15); border-color: white; transform: translateY(-1px); }
          .btn-outline-white:active { transform: translateY(0); }

          /* ══════════════════════════════════════
             HERO BACKGROUND
          ══════════════════════════════════════ */
          .hero-bg {
            position: relative;
            background: url('https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1920&q=85&fm=webp') center 60%/cover no-repeat;
          }
          .hero-bg::before {
            content: ''; position: absolute; inset: 0;
            background: linear-gradient(
              108deg,
              rgba(7,40,80,0.88) 0%,
              rgba(3,105,161,0.58) 52%,
              rgba(0,0,0,0.04) 100%
            );
          }

          /* ══════════════════════════════════════
             CARDS — micro-interactions
          ══════════════════════════════════════ */
          .card-hover {
            transition: transform 0.28s cubic-bezier(.25,.46,.45,.94),
                        box-shadow 0.28s cubic-bezier(.25,.46,.45,.94);
            will-change: transform, box-shadow;
          }
          .card-hover:hover {
            transform: translateY(-5px);
            box-shadow: 0 18px 38px rgba(0,0,0,0.1);
          }
          .offer-card {
            transition: transform 0.28s cubic-bezier(.25,.46,.45,.94),
                        box-shadow 0.28s ease;
            will-change: transform;
          }
          .offer-card:hover { transform: translateY(-5px); box-shadow: 0 16px 36px rgba(0,0,0,0.12); }

          /* Hover sur lignes de services à la carte */
          .service-row {
            transition: border-color 0.22s ease, background 0.22s ease, transform 0.22s ease;
          }
          .service-row:hover { transform: translateX(3px); border-color: #38bdf8 !important; }

          /* ══════════════════════════════════════
             SECTION BADGE
          ══════════════════════════════════════ */
          .section-badge {
            display: inline-flex; align-items: center; gap: 8px;
            background: #f0f9ff; color: #0284c7;
            padding: 6px 16px; border-radius: 999px;
            font-size: 0.78rem; font-weight: 600; margin-bottom: 14px;
            letter-spacing: 0.02em;
            animation: badgePop 0.5s cubic-bezier(.34,1.56,.64,1) both;
          }

          /* ══════════════════════════════════════
             GRADIENT TEXT
          ══════════════════════════════════════ */
          .gradient-text {
            background: linear-gradient(135deg, #0ea5e9 30%, #1e3a8a 100%);
            -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
          }

          /* ══════════════════════════════════════
             SEPARATEUR ANIMÉ
          ══════════════════════════════════════ */
          .divider-animated {
            height: 2px;
            background: linear-gradient(90deg, transparent, #0ea5e9 50%, transparent);
            background-size: 200% auto;
            animation: shimmer 3s linear infinite;
            border-radius: 2px;
          }

          /* ══════════════════════════════════════
             STEP PROCESS — trait entre étapes
          ══════════════════════════════════════ */
          .step-connector {
            position: absolute; top: 26px;
            left: calc(33.33% + 26px); right: calc(33.33% + 26px);
            height: 1px;
            background: linear-gradient(90deg, #7dd3fc, #0ea5e9);
            opacity: 0.4;
          }
          .step-icon {
            transition: transform 0.3s cubic-bezier(.34,1.56,.64,1), box-shadow 0.3s ease;
            will-change: transform;
          }
          .step-icon:hover { transform: scale(1.1) rotate(-4deg); box-shadow: 0 8px 24px rgba(0,0,0,0.18); }

          /* ══════════════════════════════════════
             FORMULES OFFRES
          ══════════════════════════════════════ */
          .promo-badge {
            display: inline-block;
            background: linear-gradient(135deg, #f59e0b, #ef4444);
            color: white; font-weight: 900; font-size: 1.6rem;
            line-height: 1; padding: 12px 20px; border-radius: 16px;
            box-shadow: 0 4px 12px rgba(239,68,68,0.3);
            transition: transform 0.25s ease;
          }
          .promo-badge:hover { transform: scale(1.04); }

          /* ══════════════════════════════════════
             WHATSAPP FLOTTANT
          ══════════════════════════════════════ */
          .whatsapp-btn {
            position: fixed; bottom: 24px; right: 24px; z-index: 9999;
            background: linear-gradient(135deg, #25D366, #128C7E);
            color: white; border-radius: 50px;
            padding: 13px 20px; display: flex; align-items: center; gap: 8px;
            font-weight: 600; font-size: 14px; text-decoration: none;
            box-shadow: 0 4px 20px rgba(37,211,102,0.4);
            transition: transform 0.28s cubic-bezier(.34,1.56,.64,1), box-shadow 0.28s ease;
            will-change: transform;
            animation: fadeUp 0.8s ease both 1.5s;
          }
          .whatsapp-btn:hover { transform: translateY(-4px) scale(1.03); box-shadow: 0 10px 28px rgba(37,211,102,0.5); }

          /* ══════════════════════════════════════
             ACCORDION
          ══════════════════════════════════════ */
          .accordion-content { max-height: 0; overflow: hidden; transition: max-height 0.38s cubic-bezier(.25,.46,.45,.94); }
          .accordion-content.open { max-height: 600px; }

          /* ══════════════════════════════════════
             TABLEAU
          ══════════════════════════════════════ */
          table { border-collapse: collapse; width: 100%; }

          /* ══════════════════════════════════════
             STAR
          ══════════════════════════════════════ */
          .star { color: #f59e0b; }

          /* ══════════════════════════════════════
             RESPONSIVE — mobile first fixes
          ══════════════════════════════════════ */
          @media (max-width: 640px) {
            .hide-mobile { display: none !important; }
            .hero-bg { background-position: center 50%; }
            .hero-bg .max-w-\\[560px\\] { max-width: 100%; }
            .whatsapp-btn { bottom: 16px; right: 16px; padding: 11px 14px; font-size: 13px; }
            .section-badge { font-size: 0.72rem; }
          }
          @media (max-width: 768px) {
            .step-connector { display: none; }
            .hide-mobile { display: none !important; }
            /* Grilles à 1 col sur petits écrans */
            .grid-force-1 { grid-template-columns: 1fr !important; }
          }
          @media (min-width: 1280px) {
            .max-w-6xl { max-width: 1152px; }
          }

          /* Scroll fluide sur iOS */
          * { -webkit-overflow-scrolling: touch; }

          /* Focus accessible */
          :focus-visible { outline: 2px solid #0ea5e9; outline-offset: 3px; border-radius: 4px; }

          /* Bandeau présaison shimmer */
          .bandeau-presaison {
            background: linear-gradient(90deg, #d97706, #ea580c, #d97706);
            background-size: 200% auto;
            animation: shimmer 4s linear infinite;
          }

          /* Floating label form */
          .form-input {
            border: 1.5px solid #e5e7eb;
            transition: border-color 0.22s ease, box-shadow 0.22s ease;
          }
          .form-input:focus {
            border-color: #0ea5e9;
            box-shadow: 0 0 0 3px rgba(14,165,233,0.12);
            outline: none;
          }

          /* Bouton submit pulse au hover */
          #submit-btn:not(:disabled):hover { animation: pulseGlow 1.5s ease infinite; }
          #submit-btn:disabled { opacity: 0.7; cursor: not-allowed; }
          .fa-spin { animation: spin 0.8s linear infinite; }
        `}} />
      </head>
      <body class="bg-white text-gray-800 antialiased">

        {/* ══════════════ NAVIGATION FIXE ══════════════ */}
        <nav id="main-nav">
          <div class="max-w-6xl mx-auto px-5 flex items-center justify-between">

            {/* Logo */}
            <a href="/" class="flex items-center gap-3 flex-shrink-0 group" onclick="smoothNav('#accueil'); return false;">
              <div class="w-10 h-10 bg-gradient-to-br from-pool-400 to-pool-700 rounded-xl flex items-center justify-center shadow-md flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
                <i class="fas fa-swimming-pool text-white text-base"></i>
              </div>
              <div>
                <div class="nav-logo-text">Vincent Piscines</div>
                <div class="nav-logo-sub">Entretien &amp; Nettoyage · Bandol</div>
              </div>
            </a>

            {/* Liens desktop */}
            <div class="hidden md:flex items-center gap-6">
              <a href="#accueil"    class="nav-link" onclick="smoothNav('#accueil'); return false;">Accueil</a>
              <a href="#services"   class="nav-link" onclick="smoothNav('#services'); return false;">Nos services</a>
              <a href="#nos-tarifs" class="nav-link" onclick="smoothNav('#nos-tarifs'); return false;">Nos tarifs</a>
              <a href="#secteur"    class="nav-link" onclick="smoothNav('#secteur'); return false;">Secteur</a>
              <a href="#contact"    class="btn-primary text-white px-5 py-2.5 rounded-xl font-semibold text-sm" onclick="smoothNav('#contact'); return false;">
                <i class="fas fa-file-alt" style="font-size:11px"></i>Devis gratuit
              </a>
            </div>

            {/* Hamburger mobile */}
            <button id="menu-toggle" class="md:hidden p-2 flex flex-col" onclick="toggleMobileMenu()" aria-label="Menu" aria-expanded="false">
              <span class="hamburger-line"></span>
              <span class="hamburger-line"></span>
              <span class="hamburger-line"></span>
            </button>
          </div>
        </nav>

        {/* Menu mobile plein écran */}
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu navigation">
          <div class="px-6 py-4 space-y-2">
            {[
              { href: "#accueil",    icon: "fas fa-home",          label: "Accueil" },
              { href: "#services",   icon: "fas fa-swimmer",       label: "Nos services" },
              { href: "#nos-tarifs", icon: "fas fa-tag",           label: "Nos tarifs" },
              { href: "#secteur",    icon: "fas fa-map-marker-alt", label: "Secteur" },
            ].map(l => (
              <button
                class="mobile-nav-item w-full text-left flex items-center gap-4 px-5 py-4 rounded-2xl text-gray-800 font-semibold text-lg hover:bg-pool-50 hover:text-pool-600"
                onclick={`smoothNav('${l.href}'); closeMobileMenu();`}
              >
                <div class="w-10 h-10 bg-pool-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i class={`${l.icon} text-pool-500`}></i>
                </div>
                {l.label}
              </button>
            ))}
            <div class="pt-4 space-y-3 border-t border-gray-100">
              <button
                class="mobile-nav-item w-full btn-primary text-white px-5 py-4 rounded-2xl font-bold text-base justify-center"
                onclick="smoothNav('#contact'); closeMobileMenu();"
              >
                <i class="fas fa-file-alt"></i>Devis gratuit en 24h
              </button>
              <a href="tel:+33600000000" class="mobile-nav-item w-full flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white px-5 py-4 rounded-2xl font-bold text-base transition-colors">
                <i class="fas fa-phone"></i>Appeler Vincent
              </a>
            </div>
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
                <p class="text-sm leading-relaxed mb-5">Entretien et nettoyage de piscines à Bandol.<br/>Votre piscine nickel, on s'occupe de tout !</p>
                <div class="flex gap-3">
                  <a href="#" class="w-9 h-9 bg-gray-800 hover:bg-pool-700 rounded-xl flex items-center justify-center transition-colors">
                    <i class="fab fa-facebook-f text-white text-xs"></i>
                  </a>
                  <a href="#" class="w-9 h-9 bg-gray-800 hover:bg-pool-700 rounded-xl flex items-center justify-center transition-colors">
                    <i class="fab fa-instagram text-white text-xs"></i>
                  </a>
                  <a href="https://wa.me/33600000000" target="_blank" class="w-9 h-9 bg-gray-800 hover:bg-green-600 rounded-xl flex items-center justify-center transition-colors">
                    <i class="fab fa-whatsapp text-white text-sm"></i>
                  </a>
                </div>
              </div>

              {/* Navigation */}
              <div>
                <h4 class="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Navigation</h4>
                <ul class="space-y-2.5 text-sm">
                  {[
                    ["#accueil",    "Accueil"],
                    ["#services",   "Nos services"],
                    ["#nos-tarifs", "Nos tarifs"],
                    ["#secteur",    "Secteur"],
                    ["#contact",    "Contact & Devis"],
                  ].map(([href, label]) => (
                    <li>
                      <button class="hover:text-pool-400 transition-colors text-left flex items-center gap-2 group" onclick={`smoothNav('${href}')`}>
                        <span class="w-1 h-1 bg-pool-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 class="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Contact</h4>
                <ul class="space-y-3 text-sm">
                  <li>
                    <a href="tel:+33600000000" class="flex items-center gap-3 hover:text-pool-400 transition-colors group">
                      <div class="w-8 h-8 bg-gray-800 group-hover:bg-pool-800 rounded-lg flex items-center justify-center transition-colors flex-shrink-0">
                        <i class="fas fa-phone text-pool-400 text-xs"></i>
                      </div>
                      06 XX XX XX XX
                    </a>
                  </li>
                  <li>
                    <a href="mailto:vincent@piscines-bandol.fr" class="flex items-center gap-3 hover:text-pool-400 transition-colors group">
                      <div class="w-8 h-8 bg-gray-800 group-hover:bg-pool-800 rounded-lg flex items-center justify-center transition-colors flex-shrink-0">
                        <i class="fas fa-envelope text-pool-400 text-xs"></i>
                      </div>
                      vincent@piscines-bandol.fr
                    </a>
                  </li>
                  <li class="flex items-center gap-3">
                    <div class="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                      <i class="fas fa-map-marker-alt text-pool-400 text-xs"></i>
                    </div>
                    Bandol · Sanary · Six-Fours · Le Beausset
                  </li>
                </ul>
                <div class="mt-5 flex items-center gap-2 text-xs text-green-400 bg-gray-800/60 rounded-xl px-3 py-2.5">
                  <i class="fas fa-shield-alt"></i>
                  <span>Auto-entrepreneur déclaré · RC Pro assurée</span>
                </div>
              </div>
            </div>

            <div class="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-600">
              <span>© 2025 Vincent Piscines · Tous droits réservés</span>
              <div class="flex gap-5">
                <a href="/mentions-legales" class="hover:text-gray-400 transition-colors">Mentions légales</a>
                <a href="/politique-confidentialite" class="hover:text-gray-400 transition-colors">Politique de confidentialité</a>
              </div>
              <span class="hidden md:block">Entretien piscine Bandol, Var (83)</span>
            </div>
          </div>
        </footer>

        {/* WhatsApp flottant */}
        <a href="https://wa.me/33600000000?text=Bonjour%20Vincent,%20je%20souhaite%20un%20devis%20pour%20ma%20piscine"
           class="whatsapp-btn" target="_blank" rel="noopener" aria-label="Contact WhatsApp">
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
            const offset = nav ? nav.offsetHeight + 10 : 76;
            const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });
          }

          /* ── Scroll : nav state + active link ── */
          const nav = document.getElementById('main-nav');
          const sections = ['accueil','services','nos-tarifs','secteur','contact'];

          function onScroll() {
            if (window.scrollY > 50) nav.classList.add('scrolled');
            else nav.classList.remove('scrolled');

            let current = '';
            sections.forEach(id => {
              const el = document.getElementById(id);
              if (el && window.scrollY >= el.offsetTop - 130) current = id;
            });
            document.querySelectorAll('.nav-link').forEach(a => {
              const href = a.getAttribute('href') || '';
              a.classList.toggle('active', href === '#' + current);
            });
          }
          window.addEventListener('scroll', onScroll, { passive: true });
          onScroll();

          /* ── Mobile menu ── */
          const menuBtn = document.getElementById('menu-toggle');
          function toggleMobileMenu() {
            const menu = document.getElementById('mobile-menu');
            const isOpen = menu.classList.toggle('open');
            menuBtn.classList.toggle('open', isOpen);
            menuBtn.setAttribute('aria-expanded', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
          }
          function closeMobileMenu() {
            const menu = document.getElementById('mobile-menu');
            menu.classList.remove('open');
            menuBtn.classList.remove('open');
            menuBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
          }
          // Fermer sur clic extérieur
          document.getElementById('mobile-menu').addEventListener('click', function(e) {
            if (e.target === this) closeMobileMenu();
          });

          /* ── Accordion ── */
          function toggleAccordion(id) {
            const content = document.getElementById('acc-' + id);
            const icon    = document.getElementById('icon-' + id);
            if (!content) return;
            content.classList.toggle('open');
            if (icon) icon.style.transform = content.classList.contains('open') ? 'rotate(180deg)' : '';
          }

          /* ── Reveal on scroll — IntersectionObserver ── */
          if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver(entries => {
              entries.forEach(e => {
                if (e.isIntersecting) {
                  e.target.classList.add('visible');
                  io.unobserve(e.target); // stop observing once visible
                }
              });
            }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });
            document.querySelectorAll('.reveal, .reveal-scale').forEach(el => io.observe(el));
          } else {
            // Fallback no IntersectionObserver
            document.querySelectorAll('.reveal, .reveal-scale').forEach(el => el.classList.add('visible'));
          }

          /* ── Formulaire contact ── */
          async function handleSubmit(e) {
            e.preventDefault();
            const btn     = document.getElementById('submit-btn');
            const success = document.getElementById('form-success');
            const error   = document.getElementById('form-error');
            btn.innerHTML = '<i class="fas fa-spinner fa-spin" style="margin-right:8px"></i>Envoi en cours…';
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
                btn.innerHTML = '<i class="fas fa-check" style="margin-right:8px"></i>Envoyé !';
                btn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
              } else throw new Error();
            } catch {
              error.classList.remove('hidden'); success.classList.add('hidden');
              btn.innerHTML = '<i class="fas fa-paper-plane" style="margin-right:8px"></i>Réessayer';
              btn.disabled = false;
            }
          }
        `}} />
      </body>
    </html>
  )
}
