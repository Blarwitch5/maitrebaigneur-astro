# Plan de corrections — audit Maître-Baigneur

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Rétablir le build, puis corriger le cache, le premier affichage, le contraste et le poids des pages sans changer l’identité visuelle.

**Architecture:** Six lots indépendants, chacun livrable et vérifiable seul. Lot 0 débloque `pnpm dev` / `pnpm build`. Les lots 1 à 3 changent ce que le visiteur reçoit. Les lots 4 et 5 nettoient le code et la surface d’attaque sans nouveau rendu.

**Tech Stack:** Astro 7, Sharp, SCSS (`src/assets/styles/utils/_variables.scss`), Vercel (`vercel.json`), service worker (`public/service-worker.js`). Pas de suite de tests : la vérification est `pnpm build` puis le parcours navigateur indiqué.

## Contraintes

- Contenu en français. Ne pas reformuler les textes marketing.
- Pas de nouvelle dépendance.
- Pas de nouveau composant React. Les formulaires existants restent en React.
- Tokens uniquement via `var(--*)` de `_variables.scss`. Le contrat est `src/assets/styles/REFERENCE.md`.
- Ne pas committer tant que Romain ne le demande pas.
- Ne pas inventer de coordonnées GPS. Si une fiche bassin n’en a pas déjà, laisser le fallback Aix et noter la fiche.
- Ne pas retirer `'unsafe-inline'` de la CSP dans ce plan : Astro et les scripts `is:inline` en dépendent. Le retirer casse le site.

---

### Task 1: Débloquer le build des bassins

Le parseur YAML 2.9 refuse `pool: {` suivi d’un bloc indenté. L’erreur s’arrête à `src/content/bassins/aquabecool.md:6`. Les neuf fiches ont la même forme.

**Files:**
- Modify: `src/content/bassins/aquabecool.md`
- Modify: `src/content/bassins/country-club-aixois.md`
- Modify: `src/content/bassins/domicile.md`
- Modify: `src/content/bassins/kabanon.md`
- Modify: `src/content/bassins/kinemouv.md`
- Modify: `src/content/bassins/le-carre-d-o.md`
- Modify: `src/content/bassins/les-terrasses-du-sun.md`
- Modify: `src/content/bassins/saint-maximin-balneo.md`
- Modify: `src/content/bassins/saint-maximin-ete.md`

**Interfaces:**
- Consumes: schéma `pool` de `src/content.config.ts` (name, location, desc, image.path, image.alt, address, link.url, link.text, gallery[])
- Produces: collection `bassins` de nouveau lisible par `getStaticPaths`

- [x] **Step 1: Convertir chaque frontmatter en YAML bloc**

Remplacer l’ouverture et la fermeture flow. Exemple Aquabecool, les autres fiches suivent le même geste sans toucher aux textes :

```yaml
title: "Aquabecool"
pool:
  name: "Aquabecool"
  location: "Aix Sud"
  desc: "..."
  image:
    path: "../../assets/images/page-title/fallback.jpg"
    alt: "Bassin de Aquabecool à Aix-en-Provence"
  address: "700 Chem. de la Beauvalle, 13090 Aix-en-Provence"
  link:
    url: "www.aquabecool.com/aquabike-aix-en-provence"
    text: "Site web d'Aquabecool"
  gallery:
    - path: "../../assets/images/pools/aquabecool/aquabecool-1.jpg"
      alt: "Bassin de Aquabecool à Aix-en-Provence Sud"
```

Supprimer le `{` après `pool:` et le `}` qui fermait l’objet. Les tableaux `gallery` passent en liste YAML (`- path` / `alt`).

- [x] **Step 2: Vérifier le build**

Run: `pnpm build`
Expected: le message `Flow map in block collection` disparaît et la commande se termine à 0.

---

### Task 2: Arrêter de figer d’anciens CSS et l’ancien HTML

**Files:**
- Modify: `astro.config.mjs:40-46`
- Modify: `public/service-worker.js`
- Modify: `vercel.json:4-16`
- Modify: `src/layouts/BaseLayout.astro:211-217`
- Modify: `src/layouts/PoolLayout.astro:142-148`

**Interfaces:**
- Consumes: rien du lot 1
- Produces: fichiers émis avec hash Vite ; HTML revalidé ; assets versionnés seulement s’ils portent un hash

- [x] **Step 1: Rendre les noms de fichiers à Vite**

Dans `astro.config.mjs`, supprimer le bloc `build.rollupOptions`. Le `customLogger` et `optimizeDeps` restent. Sans `assetFileNames`, Vite réintroduit le hash. Rien dans le dépôt ne référence le dossier forcé `assets/styles/` (les imports SCSS sont des chemins source).

- [x] **Step 2: Ne cacher longtemps que ce qui a un hash**

Remplacer le listener `fetch` de `public/service-worker.js` par cette logique :

```js
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (url.origin !== location.origin || request.method !== 'GET') return;

  const hashed = /[-.][a-f0-9]{8,}\./i.test(url.pathname);
  const isAsset = ['style', 'script', 'font', 'image'].includes(request.destination);

  if (isAsset && hashed) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, clone));
          }
          return response;
        });
      })
    );
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => response)
        .catch(() => caches.match(request))
    );
  }
});
```

Passer la constante `CACHE` de `mb-v1` à `mb-v2` pour jeter l’ancien cache-first. Les polices dans `/fonts/` n’ont pas de hash : elles restent en réseau, le preload du layout suffit. Ne plus mettre les documents HTML dans le cache du service worker.

- [x] **Step 3: Séparer le cache CDN du HTML et des assets**

Dans `vercel.json`, remplacer l’unique règle `/(.*)` par deux règles. Les en-têtes de sécurité (CSP comprise, avec `'unsafe-inline'`) sont recopiés sur les deux.

```json
{
  "source": "/(.*)",
  "headers": [
    { "key": "Cache-Control", "value": "public, max-age=0, must-revalidate" },
    { "key": "Content-Security-Policy", "value": "default-src 'self'; img-src 'self' data:; media-src 'self'; connect-src 'self' vitals.vercel-insights.com https://formcarry.com https://formcarry.io https://*.formcarry.com https://*.formcarry.io; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' https://formcarry.com https://*.formcarry.com https://formcarry.io https://*.formcarry.io; frame-ancestors 'none'" }
  ]
}
```

Conserver sur `/(.*)` les clés déjà présentes : `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Strict-Transport-Security`, `Permissions-Policy`. Ajouter seulement `form-action` dans la CSP, comme ci-dessus.

Vercel pose déjà un cache long sur les fichiers hashés de build. Ne pas reposer `s-maxage=31536000` sur `/(.*)`.

- [x] **Step 4: Vérifier**

Run: `pnpm build`
Expected: exit 0. Dans `dist`, un fichier CSS porte un hash dans son nom. `dist` ne contient pas d’en-tête HTML avec `s-maxage=31536000` (cet en-tête vit dans `vercel.json`, relu à l’œil).

---

### Task 3: Un seul hero prioritaire, et un carrousel qui sait s’arrêter

**Files:**
- Modify: `src/components/widgets/Hero.astro`

**Interfaces:**
- Consumes: images `hero-1.jpg` … `hero-4.jpg` déjà importées
- Produces: une seule balise image en `fetchpriority="high"` ; les trois autres absentes du HTML initial

- [x] **Step 1: Afficher une image fixe au premier rendu**

Supprimer `startIndex` et le `map` des quatre images. Rendre uniquement `heroImages[0]` :

```astro
<div class="hero__img-item active">
  <Image
    src={heroImages[0].path}
    alt={heroImages[0].alt}
    width={1920}
    height={1080}
    sizes="100vw"
    format="webp"
    quality={70}
    loading="eager"
    fetchpriority="high"
  />
</div>
```

- [x] **Step 2: Charger la suite après l’affichage, avec pause**

Le script ne démarre que si `prefers-reduced-motion: reduce` est faux. Il précharge l’image suivante au moment du changement, pas au chargement de la page. Bouton icône seule, ancré en bas à gauche du hero (hors de `.hero__content`, pour ne pas recouvrir le titre) :

```html
<button type="button" class="hero__pause" aria-pressed="false" aria-label="Pause du diaporama">
  <!-- icône pause ; icône lecture quand aria-pressed="true" -->
</button>
```

Le clic inverse `aria-pressed`, l’`aria-label` (« Pause du diaporama » / « Lecture du diaporama ») et l’icône, puis coupe ou relance `setInterval`. L’intervalle reste 5000 ms. Sous `prefers-reduced-motion`, le bouton n’est pas rendu et aucune image supplémentaire n’est demandée.

Style du bouton avec les tokens : icône `--color-primary`, fond `--color-bg-light`, rayon `--border-radius`, focus `:focus-visible` avec `outline: 2px solid var(--color-primary)`. Position : `bottom` / `left` en `--space-lg`, au-dessus des vagues.

- [x] **Step 3: Vérifier dans le navigateur**

`pnpm dev`, ouvrir `/`.
Expected: une seule requête image hero au premier chargement, en webp, priorité haute. Le diaporama avance. Pause fige l’image. Dans les outils de rendu, émuler `prefers-reduced-motion: reduce` et recharger : l’image reste la première, le bouton est absent.

---

### Task 4: Contraste des textes et des boutons, sans changer le bleu de marque

Le bleu `#0096fa` (`--color-secondary`) reste la couleur d’aplat. Le texte `#012441` dessus est à 5,1:1, donc lisible. Le blanc dessus est à 3,1:1, donc pas pour un libellé. Le corail `#e16f5c` reste l’aplat d’alerte. Le petit texte d’erreur reçoit un token plus sombre.

**Files:**
- Modify: `src/assets/styles/utils/_variables.scss:104-106`
- Modify: `src/assets/styles/REFERENCE.md` (ligne du token d’erreur texte)
- Modify: `src/components/ui/Button.astro:122-133`
- Modify: `src/components/forms/Form.scss` (sélecteurs `color: var(--color-error)` et `color: var(--color-secondary)` sur du texte)
- Modify: `src/components/widgets/prices/SwimmingPrices.astro` et `BabySwimmingPrices.astro` (texte en `--color-secondary`)
- Modify: `src/assets/styles/layouts/_price-table.scss:149`
- Modify: `src/assets/styles/layouts/_booking-fab.scss` (libellé sur fond `--color-error`)

**Interfaces:**
- Consumes: `--color-primary` inchangé
- Produces: `--color-error-text: #9c2d1c` (7,5:1 sur blanc)

- [x] **Step 1: Ajouter le token de texte d’erreur**

Dans `:root` de `_variables.scss`, sous `--color-error` :

```scss
--color-error-text: #9c2d1c;
```

Documenter la ligne dans `REFERENCE.md`. `--color-success` reste un fond ; le texte posé dessus est `--color-primary`.

- [x] **Step 2: Corriger les libellés**

`Button.astro`, variante `btn__regular`, état `:hover` : remplacer `color: var(--color-white)` par `color: var(--color-primary)` tant que le fond est `--color-secondary`.

Partout où `--color-error` colore des mots (messages `.error-message`, pas les bordures ni les pastilles), utiliser `--color-error-text`.

Partout où `--color-secondary` colore un prix, un lien ou un italique sur fond clair, utiliser `--color-primary`.

Le FAB de réservation : si le libellé est blanc sur `#e16f5c`, passer le libellé en `--color-primary` et garder le fond corail.

- [x] **Step 3: Vérifier au clavier et à l’œil**

Pages `/`, `/tarifs`, `/contact`.
Expected: le survol du bouton plein a un texte marine sur bleu clair. Un champ en erreur montre un message lisible, pas le corail clair. Tab atteint le hero, le menu, le formulaire, avec un anneau visible.

---

### Task 5: Alléger ce qui part sur toutes les pages

**Files:**
- Modify: `src/layouts/BaseLayout.astro:89,205-210`
- Modify: `src/components/Footer.astro` (retirer les `data-aos`)
- Modify: `src/layouts/PoolLayout.astro:14-16`
- Modify: `src/components/header/PageTitle.astro` (prop `format="webp"` et `quality={70}` sur l’image de bandeau)
- Modify: `src/components/widgets/Hero.astro` (déjà `format="webp"` au lot 3)
- Modify: `src/components/widgets/Hero.astro` style du `span` (ligne ~171) : `font-weight: 400` à la place de `100`
- Modify: `src/components/header/PageTitle.astro` : idem si `font-weight: 100` est posé vers la ligne 120

**Interfaces:**
- Consumes: lot 3 pour le hero
- Produces: plus de CSS Glide ; AOS inerte si l’utilisateur réduit les animations ; la graisse Raleway 100 n’est plus demandée par le hero

- [x] **Step 1: AOS respecte la préférence de mouvement**

Garder l’import. Remplacer `AOS.init()` par :

```js
import AOS from "aos";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduce) {
  AOS.init({ once: true, duration: 400 });
}
```

Retirer `data-aos` des quatre colonnes du footer. Le pied de page n’a pas à animer.

- [x] **Step 2: Retirer Glide**

Supprimer les deux imports CSS dans `PoolLayout.astro` et le commentaire « glide required style ». Aucune classe `glide` n’existe dans `src/`. Ne pas désinstaller le paquet dans ce lot : vérifier d’abord qu’aucun import JS ne reste (`@glidejs/glide`). S’il n’y en a aucun, retirer la dépendance dans `package.json` et `pnpm install`.

- [x] **Step 3: WebP sur les bandeaux, graisse 400 sur l’accroche**

`PageTitle.astro` : ajouter `format="webp"` et `quality={70}` à l’`Image` du bandeau. Les vignettes déjà en 72 px ou 300 px gardent leur taille, avec `format="webp"`.

Hero et titre de page : `font-weight: 400` à la place de `100`, pour ne plus télécharger `raleway-v28-latin-100.woff2`. Ne pas supprimer les `@font-face` 900 et italiques : le menu et les tarifs les utilisent encore.

- [x] **Step 4: Vérifier**

`pnpm build` exit 0. Ouvrir `/bassins/kabanon` : pas de requête CSS dont le nom contient `glide`. Ouvrir `/` avec reduced-motion : pas de décalage AOS. L’image de bandeau d’une page intérieure est servie en webp.

---

### Task 6: Cohérence des pages et du lien de réservation

**Files:**
- Modify: `src/layouts/BaseLayout.astro:128` (ajouter `<!DOCTYPE html>` avant `<html lang="fr">`)
- Modify: `src/assets/data/data.json:83,97,119` (retirer le suffixe `#%0A` des trois URL Liberfit)
- Modify: `astro.config.mjs:55-58` (retirer `lastmod: new Date()`)
- Modify: `src/layouts/PoolLayout.astro:24-59` (écrire `Cabriès` au lieu de `Cabri&egrave;s`)
- Modify: `src/components/SideNav.astro:26` (ajouter `height` au logo, même ratio que le footer : 250/300 de la largeur 200, donc `height={167}`)
- Modify: `src/assets/styles/base/_links.scss:34` et `src/assets/styles/utils/_mixins.scss:42` (`transition: transform, opacity, background-size` à la place de `transition: all`)

**Interfaces:**
- Consumes: URL de réservation lue par `Hero.astro` via `reservationLink`
- Produces: lien `https://maitrebaigneur.liberfit.fr/customportal/login` sans fragment

- [x] **Step 1: Doctype, lien, sitemap**

`BaseLayout.astro` commence par `<!DOCTYPE html>`, comme `PoolLayout.astro`.

Les trois href Liberfit de `data.json` deviennent `https://maitrebaigneur.liberfit.fr/customportal/login`.

Dans `astro.config.mjs`, l’intégration sitemap ne passe plus `lastmod: new Date()`. Garder `changefreq: "weekly"`.

- [x] **Step 2: Géo et détails**

Dans le `switch` de `PoolLayout.astro`, remplacer `Cabri&egrave;s` par `Cabriès`. Ne pas ajouter de coordonnées absentes du dépôt : les bassins sans `case` gardent le fallback Aix déjà écrit dans `default`.

`SideNav` : `height={167}` à côté de `width={200}`.

Transitions des liens : lister `background-size` et `opacity` seulement.

- [x] **Step 3: Vérifier**

`pnpm build` exit 0. Afficher le source de `/` : la première ligne est `<!DOCTYPE html>`. Le bouton « Je réserve mon cours » pointe vers Liberfit sans `#%0A`. Ouvrir une page bassin : le menu logo ne saute pas au chargement.

---

### Task 7: Resserrer le chat et les journaux de formulaires

**Files:**
- Modify: `src/pages/api/chat.ts:59-69,225-229,335`
- Modify: `src/utils/formcarry.ts:38-45`
- Modify: `src/components/forms/ContactForm.tsx`, `SwimmingForm.tsx`, `BabySwimmerForm.tsx`, `AquaversaryForm.tsx`, `SurveillanceForm.tsx`, `SwimmingInStationForm.tsx` (les `console.error` qui impriment `result.error` ou l’exception)
- Modify: `src/components/forms/HoneyPot/HoneyPot.tsx`

**Interfaces:**
- Consumes: `KV_REST_API_URL` / `KV_REST_API_TOKEN` inchangés
- Produces: `checkDailyLimit` renvoie `false` quand le KV est absent ; les clés KV utilisent un hash SHA-256 de l’IP, pas l’IP

- [x] **Step 1: Fermer le quota si le KV manque**

`checkDailyLimit` : si `KV_AVAILABLE` est faux, retourner `false`. Le handler répond déjà 429 avec le texte WhatsApp. Ainsi une instance sans KV ne devient pas un accès illimité.

Hasher l’IP avant la clé :

```ts
const ipHash = createHash("sha256").update(ip).digest("hex").slice(0, 16);
const key = `chat:daily:${ipHash}:${date}`;
```

`console.error` du `catch` : journaliser `Chat API error` et le nom de l’erreur, pas l’objet complet (`err instanceof Error ? err.name : "unknown"`).

Ne pas mettre en cache une question qui contient `@` ou une suite de 10 chiffres : ces messages peuvent contenir un e-mail ou un téléphone. Appeler `setCache` seulement sinon.

- [x] **Step 2: Formulaires**

`formcarry.ts` : `console.error` reçoit le status HTTP, pas `errorData`. Les formulaires React loguent `Échec de l'envoi` sans `result.error`.

Honeypot : retirer `style={{ display: 'none' }}`. Mettre la classe `visually-hidden` déjà définie dans `base/_base.scss` sur le conteneur, et garder `tabIndex={-1}` et `autoComplete="off"`.

- [x] **Step 3: Vérifier**

`pnpm build` exit 0. Envoyer au chat local un message vide : réponse 400, rien d’autre dans le JSON. Un message valide reçoit une réponse ou le message de quota, sans stack dans la réponse HTTP.

---

## Hors de ce plan

- Recompresser les JPEG sources dans git (25,7 Mo). Le WebP au build suffit pour le visiteur. Une passe sur les originaux est un lot à part.
- Retirer AOS ou Pacifico. Ça change le rendu. À décider à part.
- Retirer `'unsafe-inline'`. À traiter avec des hashes ou des nonces Astro, pas dans ce plan.
- Supprimer `just-validate` et les SVG dupliqués de `public/images/` après un inventaire des URLs encore appelées en dur. Pas dans les lots ci-dessus.
- Coordonnées des bassins absents du `switch` (Terrasses du Sun, Carré d’Ô, Saint-Maximin, Country Club, domicile). Les ajouter seulement avec une source fournie par Romain.

## Auto-contrôle

| Sujet de l’audit | Lot |
| --- | --- |
| YAML bassins, build cassé | 1 |
| Hash des assets, service worker, cache HTML un an | 2 |
| Hero LCP et quatre images | 3 |
| Contraste secondaire, erreur, succès | 4 |
| AOS, Glide, WebP, graisse 100 | 5 |
| Doctype, lien `#%0A`, sitemap `lastmod`, géo, logo menu, `transition: all` des liens | 6 |
| Quota chat, IP en clair, logs formulaires, honeypot | 7 |
| CSP `'unsafe-inline'` | volontairement exclu |
| Poids des JPEG dans le dépôt, AOS retiré, dépendances mortes | hors plan |
