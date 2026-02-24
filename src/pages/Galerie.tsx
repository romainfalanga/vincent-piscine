import { Layout } from '../components/Layout'

const images = [
  {
    id: 1,
    category: "nettoyage",
    title: "Avant/Après nettoyage",
    desc: "Bandol - Mars 2025",
    bg: "from-blue-400 to-cyan-500",
    icon: "fas fa-broom"
  },
  {
    id: 2,
    category: "remise-en-service",
    title: "Remise en service",
    desc: "Sanary-sur-Mer - Avril 2025",
    bg: "from-pool-400 to-pool-600",
    icon: "fas fa-sync-alt"
  },
  {
    id: 3,
    category: "eau-verte",
    title: "Traitement eau verte",
    desc: "Six-Fours - Mai 2025",
    bg: "from-green-400 to-teal-600",
    icon: "fas fa-flask"
  },
  {
    id: 4,
    category: "nettoyage",
    title: "Entretien courant",
    desc: "Bandol - Juin 2025",
    bg: "from-indigo-400 to-blue-600",
    icon: "fas fa-swimmer"
  },
  {
    id: 5,
    category: "hivernage",
    title: "Hivernage complet",
    desc: "Le Beausset - Novembre 2024",
    bg: "from-gray-400 to-slate-600",
    icon: "fas fa-snowflake"
  },
  {
    id: 6,
    category: "remise-en-service",
    title: "Remise en service",
    desc: "La Cadière - Avril 2025",
    bg: "from-cyan-400 to-pool-500",
    icon: "fas fa-sun"
  },
  {
    id: 7,
    category: "nettoyage",
    title: "Piscine impeccable",
    desc: "Bandol - Juillet 2025",
    bg: "from-sky-400 to-blue-600",
    icon: "fas fa-check-circle"
  },
  {
    id: 8,
    category: "eau-verte",
    title: "Avant/Après eau verte",
    desc: "Sanary - Juin 2025",
    bg: "from-emerald-400 to-green-600",
    icon: "fas fa-magic"
  },
  {
    id: 9,
    category: "hivernage",
    title: "Préparation hiver",
    desc: "Six-Fours - Octobre 2024",
    bg: "from-violet-400 to-purple-600",
    icon: "fas fa-leaf"
  }
]

export const GaleriePage = () => (
  <Layout
    title="Galerie - Nos réalisations entretien piscine Bandol | Vincent Piscines"
    description="Photos avant/après de nos interventions : nettoyage, remise en service, hivernage de piscines à Bandol et environs."
    currentPage="/galerie"
  >
    {/* Hero */}
    <section class="bg-gradient-to-br from-pool-700 to-navy-700 py-20 px-4" style="background: linear-gradient(135deg, #0369a1, #1e3a8a)">
      <div class="max-w-4xl mx-auto text-center">
        <div class="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
          <i class="fas fa-images"></i>
          <span>Notre travail en images</span>
        </div>
        <h1 class="text-4xl md:text-5xl font-black text-white mb-6">
          <span class="text-pool-300">Galerie</span> de réalisations
        </h1>
        <p class="text-pool-100 text-xl max-w-2xl mx-auto">
          Photos avant/après de nos interventions à Bandol et environs
        </p>
      </div>
    </section>

    {/* Filtres */}
    <section class="py-8 px-4 bg-white border-b border-gray-100 sticky top-20 z-40">
      <div class="max-w-5xl mx-auto">
        <div class="flex flex-wrap gap-3 justify-center">
          {[
            { id: "all", label: "Tout voir", icon: "fas fa-th" },
            { id: "nettoyage", label: "Nettoyage", icon: "fas fa-broom" },
            { id: "remise-en-service", label: "Remise en service", icon: "fas fa-sync-alt" },
            { id: "eau-verte", label: "Eau verte", icon: "fas fa-flask" },
            { id: "hivernage", label: "Hivernage", icon: "fas fa-snowflake" },
          ].map(filter => (
            <button 
              class="filter-btn px-4 py-2 rounded-xl border border-gray-200 font-semibold text-sm hover:border-pool-400 hover:text-pool-600 transition-all flex items-center gap-2"
              data-filter={filter.id}
              onclick={`filterGallery('${filter.id}')`}
            >
              <i class={filter.icon}></i>
              {filter.label}
            </button>
          ))}
        </div>
      </div>
    </section>

    {/* Grille photos */}
    <section class="py-20 px-4 bg-gray-50">
      <div class="max-w-5xl mx-auto">
        
        {/* Notice */}
        <div class="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-10 flex items-start gap-3">
          <i class="fas fa-camera text-amber-500 text-xl mt-0.5 flex-shrink-0"></i>
          <div>
            <div class="font-bold text-amber-800 mb-1">Photos en cours de constitution</div>
            <div class="text-amber-700 text-sm">
              Nos vraies photos de chantiers arrivent bientôt ! En attendant, voici un aperçu de nos catégories d'intervention. Suivez-nous sur Instagram pour voir nos dernières réalisations en temps réel.
            </div>
          </div>
        </div>

        <div id="gallery-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map(img => (
            <div 
              class="gallery-item card-hover rounded-2xl overflow-hidden shadow-md cursor-pointer" 
              data-category={img.category}
              onclick={`openLightbox(${img.id})`}
            >
              <div class={`h-56 bg-gradient-to-br ${img.bg} flex flex-col items-center justify-center relative`}>
                <i class={`${img.icon} text-white text-5xl opacity-40`}></i>
                <div class="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/40 rounded-2xl">
                  <div class="text-white text-center">
                    <i class="fas fa-search-plus text-3xl mb-2"></i>
                    <div class="font-semibold">Voir la photo</div>
                  </div>
                </div>
                <div class="absolute top-3 left-3">
                  <span class="bg-white/20 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg font-medium capitalize">
                    {img.category.replace('-', ' ')}
                  </span>
                </div>
              </div>
              <div class="bg-white p-4">
                <h3 class="font-bold text-gray-900 mb-1">{img.title}</h3>
                <p class="text-gray-400 text-sm flex items-center gap-1">
                  <i class="fas fa-map-marker-alt text-pool-400"></i>
                  {img.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Follow CTA */}
        <div class="text-center mt-12 p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div class="text-4xl mb-4">📸</div>
          <h3 class="text-xl font-black text-gray-900 mb-3">Suivez mes réalisations en temps réel</h3>
          <p class="text-gray-500 mb-6">Je publie régulièrement des photos avant/après sur Instagram et Facebook</p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#" class="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              <i class="fab fa-instagram text-xl"></i>
              Instagram
            </a>
            <a href="#" class="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
              <i class="fab fa-facebook-f text-xl"></i>
              Facebook
            </a>
          </div>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section class="py-16 px-4 bg-pool-50">
      <div class="max-w-2xl mx-auto text-center">
        <h2 class="text-2xl md:text-3xl font-black text-gray-900 mb-4">
          Votre piscine mérite le même traitement !
        </h2>
        <p class="text-gray-500 mb-8">Contactez-moi pour un devis gratuit</p>
        <a href="/contact" class="btn-primary text-white px-8 py-4 rounded-xl font-bold text-lg inline-flex items-center gap-2">
          <i class="fas fa-file-alt"></i>
          Demander un devis gratuit
        </a>
      </div>
    </section>

    {/* Lightbox */}
    <div id="lightbox" class="fixed inset-0 bg-black/90 z-50 hidden items-center justify-center p-4" onclick="closeLightbox()">
      <div class="max-w-2xl w-full" onclick="event.stopPropagation()">
        <div class="flex justify-between items-center mb-4">
          <div id="lightbox-title" class="text-white font-bold text-xl"></div>
          <button onclick="closeLightbox()" class="text-white hover:text-gray-300 text-3xl transition-colors">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div id="lightbox-content" class="rounded-2xl overflow-hidden"></div>
        <div id="lightbox-desc" class="text-gray-400 text-sm mt-3 flex items-center gap-2"></div>
      </div>
    </div>

    <script dangerouslySetInnerHTML={{ __html: `
      const galleryData = ${JSON.stringify(images)};
      
      function filterGallery(filter) {
        const items = document.querySelectorAll('.gallery-item');
        const btns = document.querySelectorAll('.filter-btn');
        
        btns.forEach(btn => {
          btn.classList.remove('bg-pool-500', 'text-white', 'border-pool-500');
          if (btn.dataset.filter === filter) {
            btn.classList.add('bg-pool-500', 'text-white', 'border-pool-500');
          }
        });
        
        items.forEach(item => {
          if (filter === 'all' || item.dataset.category === filter) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      }
      
      // Activer "tout voir" par défaut
      document.querySelector('[data-filter="all"]').classList.add('bg-pool-500', 'text-white', 'border-pool-500');
      
      function openLightbox(id) {
        const img = galleryData.find(i => i.id === id);
        if (!img) return;
        
        const lb = document.getElementById('lightbox');
        const title = document.getElementById('lightbox-title');
        const content = document.getElementById('lightbox-content');
        const desc = document.getElementById('lightbox-desc');
        
        title.textContent = img.title;
        content.innerHTML = '<div class="h-80 bg-gradient-to-br ' + img.bg + ' flex items-center justify-center"><i class="' + img.icon + ' text-white text-8xl opacity-40"></i></div>';
        desc.innerHTML = '<i class="fas fa-map-marker-alt text-pool-400"></i><span>' + img.desc + '</span>';
        
        lb.classList.remove('hidden');
        lb.classList.add('flex');
      }
      
      function closeLightbox() {
        const lb = document.getElementById('lightbox');
        lb.classList.add('hidden');
        lb.classList.remove('flex');
      }
      
      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeLightbox();
      });
    `}} />
  </Layout>
)
