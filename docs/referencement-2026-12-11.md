# Référencement : état vérifié et corrections du 11 décembre 2026

## Objectif

Améliorer la compréhension et l'exploration du site, avec des informations exactes et une présentation naturelle. Conserver l'identité visuelle, le récit de la boutique et les pages existantes. Le travail réalisé ne constitue ni une mesure de classement ni une promesse de première position.

## Ce qui a été vérifié

- L'accueil public répond en HTTP 200. `http://stoom.fr/`, `http://www.stoom.fr/` et `https://www.stoom.fr/` redirigent en 301 vers `https://stoom.fr/`.
- L'accueil déclare une canonical unique `https://stoom.fr/` et autorise l'indexation. Aucun en-tête `X-Robots-Tag` bloquant n'a été observé.
- Le fichier `robots.txt` autorise l'exploration et déclare le sitemap. Les deux fichiers répondent en 200.
- Aucune ressource HTTP réelle n'a été identifiée dans l'accueil. Les espaces de noms HTTP des SVG et du sitemap ne sont pas du contenu mixte et doivent rester inchangés.
- Le titre HTML contient déjà « Cigarette électronique Clermont-Ferrand ».
- Les données structurées Store / LocalBusiness existent déjà. L'ajout d'un deuxième établissement concurrent n'est pas nécessaire.
- Le contenu principal est livré dans le HTML avant JavaScript. L'écran de majorité se superpose à ce contenu ; aucune suppression du contenu, interdiction d'indexation ou exception pour les robots n'a été constatée dans ce script.
- Les liens HTML internes inspectés correspondent à des fichiers existants. Cette vérification ne remplace pas l'inspection des anciennes URL dans Search Console.

## Chronologie constatée dans Git

- Le 2 décembre, `94eb546dbf8730b7e65774b4370e8fe009559b52` sépare le catalogue dans `liquides.html`, avec liens de navigation et sitemap mis à jour. L'URL de l'accueil est conservée.
- Le 2 décembre, `8471103dad48a41464d26343889a610b868ff85c` remplace le grand titre descriptif de l'accueil par « STOOM, une histoire qui s'écrit ici. » et transforme l'introduction en récit.
- Les pages de concours et leur règlement sont supprimés volontairement le 2 décembre (`9f1642a`). Elles ne doivent pas être restaurées pour le référencement.
- Les 100 commits inspectés ne montrent pas de migration générale des URL. Une migration plus ancienne reste à contrôler si Search Console en révèle les traces.
- L'ajout des accès depuis l'agglomération du 11 décembre conserve le titre HTML et l'URL de l'accueil.

Ces changements peuvent orienter l'analyse d'une baisse, mais ils ne permettent pas d'en attribuer la cause sans données de performance avant / après.

## Corrections réalisées

1. **Accueil** : titre visible descriptif, « La cigarette électronique à Clermont-Ferrand. », récit conservé juste en dessous, description de recherche et titres de partage cohérents. Aucun nouveau bloc de texte ajouté.
2. **Adresse** : harmonisation de l'adresse STOOM en « 109 B avenue Édouard Michelin » dans les textes, liens de carte et données structurées. Correction de trois codes postaux `631000` dans la page matériel. Les coordonnées des commerces voisins sont conservées.
3. **Canonical** : ajout d'une URL canonique propre aux sept sous-pages Flavour Power, à `debuter.html` et à `nouveautes.html`, qui en étaient dépourvues. Correction de la canonical et de sept références associées de `leperfectmatch.html`, qui pointaient vers l’URL inexistante `perfectmatch.html`. Le lien de l’ancien assistant est également aligné.
4. **Sitemap** : ajout des sept sous-pages Flavour Power existantes ; 39 URL au total. Dates mises à jour uniquement pour les pages réellement modifiées.
5. **Maintenance** : exclusion de la seule page technique `maintenance.html` par `noindex, follow`. L'accueil et les pages utiles restent indexables.
6. **Ressources** : correction de références d'images absentes dans Shojo, Six Vape, Débuter et le secours des nouveautés de l'accueil. Suppression d'un préchargement d'image devenu inutile sur l'accueil.
7. **Fonctionnement** : correction de la faute JavaScript `onst` dans l'ancienne page Nouveautés, qui empêchait le chargement de son contenu.

## Choix conservés

- Pas de répétitions de communes sur toutes les pages. Les informations d'accès sont regroupées dans la page contact, avec un usage concret pour préparer son déplacement.
- Pas de texte caché pour les moteurs, ni de contenu différent destiné aux robots.
- Pas de date d'avis automatiquement renouvelée sans nouveau relevé. La date affichée représente un relevé réel.
- Pas d'ajout d'`aggregateRating` pour tenter d'obtenir des étoiles organiques sur les avis de sa propre entreprise : ces avis ne sont pas éligibles à cet affichage chez Google.
- Pas de nouveau nombre d'avis, de temps de trajet, de stock, de classement ou d'horaires inventé.

## Validation technique avant publication

- HTML des pages modifiées lu et métadonnées contrôlées ; canonical unique sur chaque page publique modifiée.
- 30 scripts JSON-LD des pages modifiées analysés sans erreur.
- Syntaxe des scripts de l'accueil et de Nouveautés vérifiée par Node.
- 39 URL uniques du sitemap, chacune associée à un fichier existant.
- Présence des quatre images de remplacement vérifiée.
- Diff Git contrôlé, sans erreurs d'espaces.

Les mesures réelles de Core Web Vitals et les classements Google ne sont pas disponibles dans cet audit. Les contrôles de code ne doivent pas être présentés comme une mesure de performance mobile.

## Publication et contrôle en ligne

Les corrections ont été publiées dans le commit `255f3559fe3cf218a4ce5acc47cc7ac00e42d10c`. Le déploiement GitHub Pages a terminé avec succès. L’accueil public a été ouvert dans le navigateur : nouveau H1, description et canonical présents, récit et composition visuelle conservés. Aucun débordement horizontal constaté au format ordinateur de 1 348 px de large. Ce contrôle ne remplace pas un test sur téléphone ni les rapports Search Console.

## Ce qu'il reste à mesurer dans Google Search Console

1. Inspection de `https://stoom.fr/` : état d'indexation, dernière exploration, canonical sélectionnée par Google et rendu de la page.
2. Rapport Performances / Résultats de recherche : comparaison sur trois mois, puis avant / après le 2 décembre ; requête « cigarette électronique clermont ferrand » et variantes ; clics, impressions et position moyenne.
3. Séparer marque / hors marque, ordinateur / mobile, requêtes / pages, avec un filtre France lorsque pertinent.
4. Rapport Indexation : pages exclues, erreurs serveur, anciennes URL devenues introuvables, doublons et éventuelles mauvaises canonicals.
5. Vérifier les rubriques Actions manuelles et Problèmes de sécurité, sans supposer qu'une baisse signifie une sanction.
6. Confirmer l'envoi du sitemap et demander l'indexation de l'accueil une fois les changements publiés. Cette opération n'a pas été effectuée dans cette session.
7. Examiner séparément la fiche Google Maps : nom réel, catégorie, adresse, horaires, URL du site et état de validation. Les données d'un annuaire ou d'un moteur tiers ne suffisent pas à modifier la fiche.

## Sources primaires

- Google — diagnostic d'une baisse : https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops
- Google — titres des résultats : https://developers.google.com/search/docs/appearance/title-link
- Google — migration des URL : https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
- Google — contenu utile, longueur et dates : https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google — règles des extraits d'avis : https://developers.google.com/search/docs/appearance/structured-data/review-snippet
- Google — classement local : https://support.google.com/business/answer/7091?hl=fr
- CCI du Puy-de-Dôme — adresse de STOOM : https://annuaire-entreprises.puy-de-dome.cci.fr/entreprise/63100/clermont-ferrand/79379990900023/stoom

