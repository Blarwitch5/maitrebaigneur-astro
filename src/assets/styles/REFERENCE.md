# Référentiel de styles

Source unique des tokens : `utils/_variables.scss`, importée par `main.scss`.
Les composants doivent consommer ces variables. Une valeur en dur est une exception à justifier dans le fichier concerné.

## Couleur

| Token | Valeur | Rôle | Contraste mesuré |
| --- | --- | --- | --- |
| `--color-primary` | `hsl(207 97% 13%)` · `#012441` | Fonds forts, texte de marque, boutons pleins | 15,8:1 sur blanc |
| `--color-secondary` | `hsl(204 100% 49%)` · `#0096fa` | Accent, état actif, survol de bouton | 3,1:1 sur blanc — insuffisant pour du texte ou un libellé de bouton |
| `--color-txt` | `hsl(0 0% 7%)` · `#121212` | Texte courant | 18,7:1 sur blanc |
| `--color-bg-light` | `hsl(201 100% 97%)` | Fond de section clair | — |
| `--color-bg-light-alt` | `hsl(60 28% 92%)` | Fond alternatif, bordures douces | — |
| `--color-white` / `--color-black` | blanc / noir + alphas `--color-white-a25` … `--color-black-a75` | Overlays | — |
| `--color-error` | `#e16f5c` | Fond d'alerte, bordure | 3,2:1 sur blanc — pas pour du petit texte |
| `--color-error-text` | `#9c2d1c` | Message d'erreur | 7,5:1 sur blanc |
| `--color-success` | `#5aecc1` | Confirmation | 1,5:1 sur blanc — fond uniquement, avec texte `--color-primary` |
| `--color-info` | `#cbe8e7` | Information | fond uniquement |
| `--color-lane-red` | `#e3262f` | Flotteurs rouges des lignes d'eau (page 404) | décor uniquement, jamais pour du texte |

Règle : le texte et les libellés de boutons restent en `--color-txt`, `--color-primary` ou `--color-white` sur `--color-primary`. `--color-secondary` sert de fond ou de filet, pas de couleur de paragraphe.

Les couleurs du chat (`#25d366`) et les gris de formulaire (`#e2ebf6`, `#c4d1e1`, `#fff`) ne font pas partie de cette palette. Les prochaines retouches les raccordent aux tokens, ou ajoutent un token nommé ici avant usage.

## Typographie

Deux familles, pas plus.

- `--ff-raleway` — texte, navigation, boutons. Graisses réellement chargées : 400 et 700. Les graisses 100 et 900, et les italiques, ne s’emploient que si le glyphe est indispensable : chaque `@font-face` utilisé déclenche un téléchargement.
- `--ff-pacifico` — marque et titres décoratifs courts (nom, accroche). Jamais pour un paragraphe, un prix ou un formulaire.

Échelle : `--fs-base` (corps) puis `--fs-xs` → `--fs-2xl`. Ne pas introduire de `font-size` en `rem` fixe pour un titre.

`font-display: swap` est déjà posé dans `base/_fonts.scss`.

## Espacement et forme

Deux couches. L'échelle donne les pas. Le schéma dit à quoi ils servent. On change le rythme dans `_variables.scss`, pas dans les composants.

### Échelle fluide

Suit le viewport. Rythme de page et de groupe.

| Token | Min → max |
| --- | --- |
| `--space-2xs` | 0.56rem → 0.63rem |
| `--space-xs` | 0.88rem → 0.94rem |
| `--space-sm` | 1.13rem → 1.25rem |
| `--space-md` | 1.69rem → 1.88rem |
| `--space-lg` | 2.25rem → 2.5rem |
| `--space-xl` | 3.38rem → 3.75rem |
| `--space-2xl` | 4.5rem → 5rem |
| `--space-3xl` | 6.75rem → 7.5rem |

### Pas fixes

L'échelle fluide commence vers 0.56rem et saute 1rem, 1.5rem, 2rem, 3rem et 4rem. Ces pas ne bougent pas : icônes, champs, gouttière, sections.

| Token | Valeur | Place |
| --- | --- | --- |
| `--space-5xs` | 0.125rem | sous 4xs |
| `--space-4xs` | 0.25rem | sous 3xs |
| `--space-3xs` | 0.5rem | juste sous 2xs |
| `--space-base` | 1rem | entre xs et sm |
| `--space-gutter` | 1.5rem | entre sm et md, gouttière du container |
| `--space-block` | 2rem | entre md et lg |
| `--space-block-lg` | 3rem | entre lg et xl |
| `--space-section` | 4rem | entre xl et 2xl, padding vertical de `section` |

### Schéma

| Token | Vaut | Rôle |
| --- | --- | --- |
| `--space-heading-before` | `--space-block` | espace au-dessus d'un titre qui suit un autre bloc |
| `--space-heading-after` | `--space-block` | espace sous le titre, avant le texte qui lui appartient |
| `--space-logo-overlap` | 100px | le logo du footer et le padding de la dernière section, la même valeur |

Un titre en tête de page n'a pas de marge haute. La marge haute n'apparaît que lorsqu'un titre suit un paragraphe, une liste ou un autre titre — une image, le hero ou une carte ne la déclenchent pas. Hero, bandeau et titres de carte remettent leur marge à 0 : la règle globale a une spécificité nulle.

Les écarts d'un pixel (filet, chevauchement de vague, masquage lecteur d'écran), la position du bouton fermer (20px / 45px) et le calage d'une icône sur son titre de formule (5rem, 6.75rem) restent en dur : ce ne sont pas des pas du rythme.

Rayons : `--border-radius` (pilule), `--regular-border-radius` (20px), `--small-border-radius` (10px).

Les points de rupture nommés sont `--sm` 576, `--md` 768, `--lg` 992, `--xl` 1200, `--xxl` 1400. Une media query reprend ces valeurs, avec une unité (`rem` ou `px`). `max-width: 30.625` sans unité dans `.hidden-xs` est invalide.

## Où écrire un style

1. Token nouveau → `_variables.scss`, puis une ligne dans ce fichier.
2. Règle partagée (lien, titre, section) → `base/` ou `layouts/`.
3. Règle d’un seul composant → `<style>` du composant Astro, ou le `.scss` voisin s’il existe déjà (formulaires).
4. Pas de troisième feuille globale.

`transition` liste les propriétés (`opacity`, `transform`, `color`, `background-color`). Le mixin `linkStyle` et les `transition: all` existants sont de la dette, pas un modèle.

## Mouvement

`prefers-reduced-motion: reduce` coupe les animations non essentielles (AOS, carrousel du hero, bulles). Une boucle automatique de plus de cinq secondes a un contrôle pause.

## Focus

État visible au clavier via `:focus-visible`. `outline: none` uniquement s’il est remplacé par un anneau d’au moins 2px utilisant `--color-primary`.
