# Checklist d'audit du site

Points à contrôler avant une mise en ligne ou lors d'un audit périodique. Cocher au fur et à mesure.

## SEO

- [ ] `<title>` et meta description uniques par page, de longueur raisonnable (≈ 60 et 155 caractères)
- [ ] Un seul `<h1>` par page, hiérarchie Hn sans saut de niveau
- [ ] URLs lisibles et stables ; redirections 301 pour les anciennes
- [ ] `canonical` sur chaque page, `hreflang` + `x-default` pour les deux langues
- [ ] `sitemap.xml` à jour et déclaré, `robots.txt` correct (pas de `noindex` oublié en prod)
- [ ] Données structurées JSON-LD valides (LocalBusiness, SportsActivityLocation, FAQPage, BreadcrumbList…)
- [ ] Open Graph et Twitter Cards (image 1200×630, titre, description)
- [ ] Maillage interne : pas de page orpheline, ancres descriptives (pas de « cliquez ici »)
- [ ] Pas de liens cassés (internes et externes), pas de chaînes de redirections
- [ ] `alt` descriptif sur les images, noms de fichiers parlants
- [ ] SEO local : nom, adresse, téléphone identiques partout, fiche Google Business cohérente
- [ ] Pas de contenu dupliqué entre pages ou entre langues

## Pas de slop AI

- [ ] Pas de tics : « plongez dans », « découvrez », « que vous soyez… ou… », « bien plus qu'un simple… », triplets d'adjectifs systématiques
- [ ] Pas de tirets cadratins en série, pas d'emojis décoratifs dans les titres
- [ ] Pas de formules creuses (« une expérience unique », « des solutions innovantes ») : des faits, des chiffres, des noms
- [ ] Ton cohérent avec la marque, vocabulaire réel du métier
- [ ] Images : pas de visuels générés reconnaissables (mains, textes illisibles, rendu plastique)
- [ ] Design : pas de gabarit générique (dégradé violet, cartes identiques à icône ronde, « hero + 3 features + CTA »)
- [ ] Code : pas de commentaires qui paraphrasent le code, pas de fonctions mortes ni de fichiers fantômes
- [ ] Relecture humaine de chaque texte et de chaque traduction

## Accessibilité (WCAG 2.2 AA)

- [ ] Navigation complète au clavier, ordre de tabulation logique, focus visible
- [ ] Lien d'évitement « Aller au contenu »
- [ ] Contrastes ≥ 4.5:1 (texte) et 3:1 (grands textes, composants d'interface)
- [ ] Landmarks sémantiques (`header`, `nav`, `main`, `footer`), `lang` sur `<html>` et sur les passages dans une autre langue
- [ ] Formulaires : `label` associé, erreurs annoncées (`aria-live`, `aria-describedby`), champs requis signalés autrement que par la couleur
- [ ] Information jamais portée par la couleur seule
- [ ] Cibles tactiles ≥ 24×24 px (idéalement 44)
- [ ] `prefers-reduced-motion` respecté (animations AOS, carrousels)
- [ ] Carrousels : pause possible, contrôles accessibles
- [ ] Zoom à 200 % et reflow à 320 px sans perte de contenu
- [ ] Vidéos sous-titrées, pas de lecture automatique avec son
- [ ] Test réel au lecteur d'écran (VoiceOver, NVDA)

## Design

- [ ] Respect de la charte : couleurs, typographies, espacements issus des tokens
- [ ] Grille et alignements cohérents, rythme vertical régulier
- [ ] Hiérarchie visuelle claire : on sait quoi lire en premier
- [ ] Cohérence des composants d'une page à l'autre (boutons, cartes, titres)
- [ ] Images de qualité homogène (cadrage, colorimétrie, ratio)
- [ ] Responsive testé aux tailles intermédiaires (tablette, 1024 px), pas seulement mobile et desktop
- [ ] Pas de veuves ou orphelines gênantes dans les titres (`text-wrap: balance`)
- [ ] Impression (`@media print`) correcte pour les pages utiles (tarifs)

## UX

- [ ] Objectif de chaque page identifiable en 5 secondes, CTA principal visible
- [ ] Parcours clés testés de bout en bout (réserver, contacter, trouver un tarif, trouver un bassin)
- [ ] Navigation prévisible, fil d'Ariane si l'arborescence est profonde
- [ ] Informations pratiques faciles d'accès (tarifs, horaires, adresse, contact)
- [ ] Formulaires courts, validation en ligne, messages d'erreur utiles, confirmation claire après envoi
- [ ] États vides, de chargement et d'erreur pensés
- [ ] Page 404 utile (liens de retour), dans les deux langues
- [ ] Pas de pop-up intrusive, pas de scroll hijacking
- [ ] Liens externes signalés, téléphone et e-mail cliquables

## UI

- [ ] États des éléments interactifs : hover, focus, active, disabled, visited
- [ ] Police ≥ 16 px dans les champs sur mobile (évite le zoom iOS)
- [ ] Icônes cohérentes (même jeu, même épaisseur), accompagnées d'un libellé si ambiguës
- [ ] Espacements homogènes, aucune valeur codée en dur hors tokens
- [ ] Pas de débordement de texte (mots longs, traductions anglaises plus longues ou plus courtes)
- [ ] Favicon, icônes d'app, `theme-color`

## Sécurité

- [ ] HTTPS partout, HSTS
- [ ] En-têtes : `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors`
- [ ] Aucun secret côté client ni dans le dépôt git (historique compris), hors endpoints `PUBLIC_FORMCARRY_*`
- [ ] Validation Zod avant tout envoi, protection anti-spam des formulaires (honeypot, réglages FormCarry)
- [ ] Dépendances à jour, `pnpm audit` sans faille critique
- [ ] Liens `target="_blank"` avec `rel="noopener"`
- [ ] Pas de données personnelles dans les logs ni dans les URLs

## Chargement et performance

- [ ] Core Web Vitals sur mobile : LCP < 2.5 s, INP < 200 ms, CLS < 0.1
- [ ] Images : AVIF/WebP, `srcset`/`sizes`, dimensions explicites, `loading="lazy"` sauf l'image LCP (`fetchpriority="high"`)
- [ ] Polices : sous-ensemble, `font-display: swap`, préchargement des fichiers critiques, auto-hébergées
- [ ] JS minimal : îlots React chargés au besoin (`client:visible`, `client:idle`), pas de librairie lourde pour un effet simple
- [ ] CSS léger, pas de CSS mort
- [ ] Cache HTTP correct (assets hashés en cache long), compression Brotli
- [ ] Scripts tiers (analytics, chatbot, cartes) différés ou chargés au clic
- [ ] Poids de page raisonnable (< 1 Mo idéalement en première visite)

## Optimisation

- [ ] Build sans warning, bundle analysé
- [ ] Assets inutilisés déplacés dans `_archive/` (images, polices, composants)
- [ ] Images source pas surdimensionnées dans le dépôt
- [ ] Dépendances inutilisées retirées (ex. `uuid`)
- [ ] Éco-conception : sobriété des animations, vidéos et carrousels

## DRY

- [ ] Données centralisées (prix, coordonnées, horaires) dans `src/assets/data/`
- [ ] Composants réutilisés plutôt que copiés-collés entre vues
- [ ] Styles partagés via tokens, mixins et partials
- [ ] Textes issus des dictionnaires `fr.ts` / `en.ts`, pas en dur dans les vues
- [ ] Vérifications automatiques de cohérence au build (clés i18n, prix identiques)

## Clean code

- [ ] Nommage clair et cohérent (une convention par type de fichier)
- [ ] Fonctions et composants courts, une responsabilité chacun
- [ ] Pas de code mort, de `console.log`, de TODO oubliés
- [ ] Typage strict (pas de `any` inutile)
- [ ] `pnpm format` passé
- [ ] Commentaires qui expliquent le pourquoi, pas le quoi
- [ ] Structure de dossiers conforme à `CLAUDE.md`

## Contenu et rédaction

- [ ] Orthographe, grammaire, typographie française (espaces insécables avant `: ; ! ?`, guillemets « »)
- [ ] Informations exactes et à jour (tarifs, horaires, adresses, photos de l'équipe)
- [ ] Cohérence entre pages (un même prix ne diffère jamais)
- [ ] Traductions anglaises relues (`docs/i18n-relecture.md`), adaptées et pas seulement traduites

## Légal et RGPD

- [ ] Mentions légales complètes (éditeur, hébergeur, SIRET), FR et EN à jour
- [ ] Politique de confidentialité, durée de conservation des données des formulaires
- [ ] Bandeau cookies conforme CNIL (refus aussi simple qu'acceptation), ou aucun traceur soumis à consentement
- [ ] CGV si vente ou réservation
- [ ] Droits sur les images et les polices utilisées

## Compatibilité

- [ ] Navigateurs : Safari iOS, Chrome Android, Firefox, Edge
- [ ] Vrais appareils, pas seulement l'émulateur
- [ ] Contenu essentiel lisible sans JS
- [ ] Connexion lente (throttling 3G)

## Robustesse et maintenance

- [ ] Formulaires testés en conditions réelles (l'e-mail FormCarry arrive vraiment)
- [ ] Monitoring de disponibilité, alerte en cas d'échec d'envoi de formulaire
- [ ] Analytics respectueux de la vie privée (Plausible, Umami, Vercel Analytics)
- [ ] Search Console et Bing Webmaster configurés, sitemap soumis
- [ ] Versioning et changelog à jour (`pnpm release:*`), procédure de rollback connue sur Vercel

## Outils

Lighthouse et PageSpeed Insights, WAVE et axe DevTools, Screaming Frog, securityheaders.com, Mozilla Observatory, test des résultats enrichis de Google, W3C Validator, Unlighthouse (audit de toutes les pages d'un coup).
