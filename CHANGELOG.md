# Changelog

Toutes les versions du site Maître-Baigneur.

## [2.3.2] - 2026-12-11

Version corrective : Corrections de l'audit : contenu animé visible sans animation, lien d'évitement lisible, images de partage en URL absolue, icônes Aquaversaire et Événement, cache du chatbot

- Corrections prioritaires de l'audit : contenu animé (AOS) affiché quand les animations sont réduites, au lieu de rester invisible. Lien « Aller au contenu » en blanc sur bleu nuit (la couleur utilisée n'existait pas). Images Open Graph et Twitter en URL absolue. Icônes de fond des pages Aquaversaire et Événement : chemins corrigés (404). Chatbot : seules les premières questions sont mises en cache, une relance dépendant des questions précédentes.
- Audit du site : checklist de contrôle (SEO, accessibilité, design, UX, sécurité, performance, DRY, clean code, contenu, légal) et rapport d'audit de décembre 2026 dans docs/. Configuration « dev-server » ajoutée à .claude/launch.json pour lancer le serveur de dev depuis l'aperçu.

## [2.3.1] - 2026-12-09

Version corrective : Prix des pages Cours de natation et Bébé nageur : sélecteur corrigé, lien vers les tarifs, diplôme affiché une seule fois

- Prix des pages Cours de natation et Bébé nageur : sélecteur « En bassin / À domicile » en Raleway et aligné à gauche sous le titre, titres des cartes en h3. Sur ordinateur, un lien « Voir tous les tarifs » se place sous la carte à l'unité (mise en page commune avec la page Tarifs, dans _price-table.scss). Bloc diplôme et test d'aisance sorti des onglets sur la page natation, affiché une seule fois sous le sélecteur, et adapté à la largeur disponible. Pourcentage d'économie écrit « −8% » en anglais. Textes FR et EN, document de relecture mis à jour.

## [2.3.0] - 2026-12-09

Version mineure : Page Tarifs refondue : grille commune natation et bébé nageur par lieu, jauge du prix par séance dans les formules

- Tarifs : page refondue. Plus d'onglets : une grille « En bassin » et une grille « À domicile » communes à la natation et au bébé nageur, chacune sous « Mêmes tarifs pour », liens vers les sections en haut de page. Le build s'arrête si les prix des deux prestations divergent dans prices.json. Carte des formules : jauge du prix par séance comparé à la séance à l'unité (aussi sur les pages Cours de natation et Bébé nageur). Règles bébé nageur à côté des formules sur ordinateur, bloc diplôme extrait dans son composant avec le prix à droite, tableau à domicile pleine largeur, mentions « Soit … par baigneur » raccourcies. Textes FR et EN, document de relecture mis à jour.

## [2.2.0] - 2026-12-09

Version mineure : FAQ revue et alignée sur le site, FAQ courte sur l'accueil, bébé nageur à domicile, niveaux revus et nouvelle photo de Quentin

- Qui sommes-nous : nouvelle photo de Quentin pour le mot du fondateur (casquette et polo Maître-Baigneur, recadrée en carré), alt FR et EN décrivant la photo. Ancienne photo archivée.
- Niveaux : nouvelle photo du Mini Baigneur (ancienne archivée) et critères revus pour Petit, Moyen et Grand Baigneur, en FR et EN. Document de relecture mis à jour.
- Bébé nageur à domicile, si l'eau de la piscine est assez chaude : service ajouté à la fiche Domicile (pools.ts), phrase sur la fiche et ligne dans « La séance » de la page bébé nageur, en FR et EN. Document de relecture mis à jour.
- Accueil : la FAQ n'affiche plus que quatre questions (réservation, bassins, âge, tarifs), suivies d'un bouton « Toutes les questions » vers la page FAQ. Le composant FAQ accepte une liste de questions à afficher.
- FAQ revue et alignée sur le reste du site : bébé nageur (week-end, bassins concernés, à domicile si l'eau est assez chaude, maillot à prévoir, bonnet et lunettes facultatifs), Décathlon retiré, réservation expliquée (un compte pour plusieurs enfants sauf sur un même créneau), paiement en 6 fois, tarifs lus dans prices.json, lien vers les cours à domicile, groupe adulte. Intitulés partagés avec le JSON-LD, réponses JSON-LD mises à jour, intro plus courte avec téléphone. Recherche insensible aux accents, questions de l'accordéon en Raleway, liens soulignés dans les réponses. Textes FR et EN et document de relecture mis à jour.

## [2.1.1] - 2026-12-09

Version corrective : Page qui sommes-nous refaite et sélecteur des tarifs corrigé

- Tarifs : le sélecteur « En bassin / À domicile » passe en grille à deux colonnes égales, les deux boutons ont toujours la même largeur.
- Page qui sommes-nous refaite : le mot de Quentin en ouverture (photo aux coins arrondis, guillemets discrets, texte inchangé), « Nager en groupe » avec la mosaïque de bébé nageur, quatre bienfaits du groupe sur un bandeau bleu marine avec pictos maison, puis les trois valeurs allégées. Textes FR et EN revus (description, intro, bienfaits, valeurs) et document de relecture mis à jour. Mosaïque partagée dans PhotoMosaic.astro, utilisée aussi par bébé nageur ; picto trio-uni (trois nageurs d'une seule couleur).
- JSON-LD des bassins : téléphone de Maître-Baigneur sur chaque bassin et sur parentOrganization, le même que sur le reste du site.
- Page bébé nageur refaite : intro plus courte avec trois points, boutons Réserver et Voir les tarifs, blocs « La séance » et « À prévoir », mini-frise des deux niveaux menant au premier groupe des cours de natation ; textes FR et EN et document de relecture mis à jour. Photo du bloc de réservation affichée en entier sur mobile.
- JSON-LD des bassins : photos du lieu (bandeau 16:9 et vignette 4:3, en URL absolue via getImage), seulement quand elles sont propres au bassin ; image de l'entreprise sur parentOrganization.
- JSON-LD : priceRange « €20-€90 » sur le site et les fiches bassins, du prix d'une séance découverte en bassin à celui d'une heure à domicile.
- Suppression de public/robot.txt : fichier mal nommé que les robots ne lisent pas, robots.txt est servi par src/pages/robots.txt.ts.
- Adresse du site en www : site d'Astro, canonical, hreflang, sitemap, robots.txt et JSON-LD pointent vers https://www.maitrebaigneur.com, l'adresse réellement servie (le domaine nu redirige en 308). Coquille « State-state-qualified » corrigée dans la description anglaise.

## [2.1.0] - 2026-12-09

Version mineure : Site bilingue : pages, bassins, formulaires et chatbot en anglais

- Questions à valider avec le client : informations qui se contredisent d'une page à l'autre (âges, bébé nageur au Carré d'Ô, niveau parent-enfant…), à cocher pour corriger le site.
- Carrousel des partenaires : Plan Form retiré (son logo n'est plus dans partenaires/), nom écrit Kabanon des Écuries de l'Aube.
- i18n phase 7 : CLAUDE.md décrit le site bilingue (routes, dictionnaire, vues, données { fr, en }, 404) ; ajouter un bassin demande désormais deux fiches (fr/en) et pools.ts.
- i18n phase 6 : document de relecture docs/i18n-relecture.md, textes FR et EN en regard pour chaque page, les formulaires et le chatbot.
- i18n phase 5 : pages rédigées et 404. Qui sommes-nous en anglais (/en/about-us) via une vue partagée, mentions légales anglaises (/en/legal-notice) avec mention « la version française fait foi » et ancre #chatbot, lien de confidentialité du chatbot traduit, page 404 unique qui bascule en anglais sous /en/ (repli français avec lien anglais sans JavaScript).
- i18n phase 4 : formulaires de contact en anglais. Textes et messages d'erreur Zod dans le dictionnaire (forms), schémas construits selon la langue, contexte FormText pour les sous-formulaires, liens (contact, mentions légales, bassins) traduits par la page. Les mails FormCarry restent en français avec un champ Langue.
- Versionnage du projet : scripts pnpm release:patch, release:minor et release:major (scripts/release.mjs, sans dépendance) qui montent la version de package.json, ajoutent l'entrée au CHANGELOG.md, commitent et taguent vX.Y.Z. Règles des niveaux dans CLAUDE.md.

## [2.0.0] - 2026-12-09

Version de référence : site Astro bilingue (français et anglais), point de départ du suivi des versions.
