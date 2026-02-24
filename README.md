# Vincent Piscines — Site web professionnel

## 📋 Projet
Site vitrine de Vincent, pisciniste indépendant à Bandol (Var, 83).
Entretien et nettoyage de piscines privées.

## 🌐 URLs
- **Sandbox dev** : https://3000-izu48pfemfmcpvxmofc4u-6532622b.e2b.dev
- **Production** : À déployer sur Cloudflare Pages
- **Domaine** : À définir (ex: vincent-piscines-bandol.fr)

## ✅ Pages implémentées
| Page | Route | Statut |
|------|-------|--------|
| Accueil | `/` | ✅ Complet |
| Nos Offres | `/offres` | ✅ Complet |
| Tarifs | `/tarifs` | ✅ Complet |
| À propos | `/a-propos` | ✅ Complet |
| Contact | `/contact` | ✅ Complet |
| FAQ | `/faq` | ✅ Complet |
| Galerie | `/galerie` | ✅ Complet (placeholders) |
| Mentions légales | `/mentions-legales` | ✅ |
| Politique RGPD | `/politique-confidentialite` | ✅ |

## 🎯 Fonctionnalités
- ✅ Design responsive mobile-first
- ✅ Navigation sticky + menu hamburger mobile
- ✅ Bouton WhatsApp flottant
- ✅ Barre téléphone en haut
- ✅ 5 formules d'abonnement détaillées
- ✅ Tableaux tarifaires complets
- ✅ Offres spéciales (lancement -15%, parrainage, voisinage)
- ✅ Formulaire de contact avec validation + API backend
- ✅ FAQ accordéon complet (4 catégories)
- ✅ Galerie avec filtres et lightbox
- ✅ SEO optimisé (title, meta description par page)
- ✅ Avis clients (3 avis placeholder)
- ✅ Section zone d'intervention
- ✅ Page À propos Vincent personnalisée
- ✅ Offre de lancement -15% bien visible
- ✅ Footer complet avec liens et contact
- ✅ Page 404 personnalisée

## ⚠️ À compléter avant mise en ligne
- [ ] Numéro de téléphone de Vincent (remplacer `06 XX XX XX XX`)
- [ ] Email de Vincent (remplacer `vincent@piscines-bandol.fr`)
- [ ] Photo de Vincent (page À propos)
- [ ] Vraies photos de piscines (galerie)
- [ ] SIRET de Vincent (mentions légales)
- [ ] Configurer l'envoi email formulaire (Resend ou Formspree)
- [ ] Nom de domaine
- [ ] Google Analytics tag
- [ ] Logo final
- [ ] Texte parcours Vincent (page À propos)

## 🔧 Stack technique
- **Backend** : Hono (TypeScript) sur Cloudflare Pages
- **CSS** : Tailwind CSS via CDN (→ installer en prod)
- **Icons** : Font Awesome 6.5
- **Fonts** : Inter (Google Fonts)
- **Déploiement** : Cloudflare Pages via Wrangler

## 🚀 Commandes
```bash
# Développement local
npm run build && pm2 start ecosystem.config.cjs

# Déployer en production
npm run build
npx wrangler pages deploy dist --project-name vincent-piscines-bandol
```

## 📝 Note site jumeau (Romain)
Ce site est le template de base. Pour créer le site de Romain :
1. Dupliquer le dossier
2. Modifier uniquement `src/pages/APropos.tsx`
3. Remplacer les coordonnées (tel, email)
4. Nouveau déploiement Cloudflare avec projet différent

## 📅 Dernière mise à jour
Février 2025 — Version 1.0.0
