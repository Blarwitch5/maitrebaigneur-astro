# Changelog

Toutes les versions du site Maître-Baigneur.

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
