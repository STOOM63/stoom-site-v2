# Accès depuis l’agglomération et transports

Mise à jour : 11 décembre 2026.

## Fonction disponible

La page `contact.html#trajet` propose un formulaire HTML GET vers l’URL officielle Google Maps Directions. La destination est fixée à « STOOM, 109 B avenue Édouard Michelin, 63100 Clermont-Ferrand ». Le visiteur choisit son départ et le mode de déplacement. Le mode initial est `transit` (bus et tram).

Le résultat est affiché par Google Maps, dans un nouvel onglet ou dans l’application. Le site STOOM ne calcule pas lui-même les horaires, les lignes ou les correspondances. La date et l’heure se règlent chez Google Maps. Des liens vers T2C et ses informations trafic sont proposés si le résultat est indisponible ou pour consulter le réseau officiel.

Le formulaire fonctionne sans JavaScript. `assets/access.js` ajoute la validation, les raccourcis de communes et l’actualisation du mode pour le lien de départ depuis la position de l’utilisateur. Aucun géocodage, aucune géolocalisation et aucun stockage d’adresse ne sont effectués par ce module. Le navigateur transmet l’adresse à Google seulement à l’envoi du formulaire. Aucune clé API ou abonnement n’est nécessaire pour ces URL.

La page `contact.html#agglomeration` regroupe les vingt communes de Clermont Auvergne Métropole autres que Clermont-Ferrand. Ces liens préremplissent la commune de départ ; le visiteur peut préciser sa rue. Ils ne représentent ni des implantations supplémentaires de STOOM ni des zones de livraison.

## Évolution : résultats Oùra intégrés dans la page

Le widget officiel Oùra permet de saisir une origine et d’afficher les résultats directement dans un site tiers. Sa FAQ impose une validation du domaine par le Service Clients Oùra, avec une réponse annoncée sous trois jours ouvrés. La demande a été envoyée le 11 décembre 2026. L’intégration est préparée derrière un indicateur d’activation : aucun script Oùra n’est chargé lors d’une visite normale ni avant le choix explicite de charger le calculateur dans l’aperçu.

Demande autorisée par Monsieur BLANC, puis envoyée le 11 décembre 2026. Le formulaire officiel a affiché « La demande a bien été envoyée ! » et précise qu’une activation de leur part reste nécessaire. La vérification humaine initialement affichée avait disparu à la reprise du formulaire ; aucune résolution de CAPTCHA n’a été effectuée. Paramètres soumis :

- Intitulé du site : STOOM Clermont-Ferrand — stoom.fr.
- Courriel : contactstoom63@gmail.com.
- Type : Recherche d’itinéraires.
- Domaines : stoom.fr et www.stoom.fr.
- Origine : libre, renseignée par le visiteur.
- Destination : 109 Avenue Édouard Michelin, Clermont Ferrand (63100), suggestion du configurateur officiel.
- Affichage souhaité : résultats dans le widget.

Le configurateur reconnaît le numéro 109, aux coordonnées 45.780196, 3.114895. Il ne distingue pas la porte du local 109 B : cette précision doit rester visible dans la page. Les coordonnées ne sont pas une mesure de l’entrée de la boutique.

Code produit par le configurateur officiel, repris par le chargeur à la demande :

```html
<div
  data-is-widget
  data-domain="sim.oura.com"
  data-widget-type="trip-planner"
  data-locale="fr"
  data-ti="ADDRESS|45.780196,3.114895"
  data-tv="109 Avenue Édouard Michelin, Clermont Ferrand (63100)"
  data-tlat="45.780196"
  data-tlon="3.114895"
></div>
<script src="https://sim.oura.com/widget/v1/installer.js"></script>
```

`assets/oura-route.js` crée le div avant de charger une seule fois `installer.js`, après le clic « Afficher le calculateur Oùra ». Le fournisseur charge ensuite son module de façon asynchrone ; l’événement de chargement de l’installateur ne suffit pas à affirmer que le calculateur fonctionne. Un délai de secours garde Google Maps accessible. Aucun paramètre d’origine non documenté n’est ajouté ; le départ est saisi dans le champ natif Oùra. Le choix de charger le service n’est pas mémorisé et le bouton de fermeture recharge la page.

L’aperçu `contact.html?oura=preview#trajet` permet un essai depuis le véritable domaine stoom.fr. Il ne modifie ni ne contourne les contrôles du fournisseur. La carte reste masquée dans la page normale tant que `data-oura-enabled` vaut `false`. L’activation publique requiert un contrôle du formulaire et d’un trajet, puis le passage de cet indicateur à `true`.

Les notices de confidentialité et de cookies décrivent le fournisseur et la transmission possible d’informations pendant l’autocomplétion. Le formulaire Google Maps reste disponible dans un volet dépliable ; les raccourcis des communes ouvrent ce volet et le préremplissent.

Après validation : vérifier le résultat en mobile et en bureau sur le domaine autorisé. Aucun tarif n’est affiché dans les pages consultées : vérifier les conditions remises avant de prendre un engagement payant.

## Vérification de la version publiée

La page d’accès a été contrôlée dans un navigateur : préremplissage d’une commune, saisie d’une adresse et envoi de l’URL Google Maps avec origine, destination fixe et mode transit. Google a ensuite demandé une vérification humaine dans le navigateur distant : aucun horaire ni trajet final n’a donc été validé dans ce test. L’affichage de la page et du formulaire a été vérifié sur ordinateur ; aucun résultat de mesure mobile n’est revendiqué.

Le 11 décembre 2026, l’aperçu Oùra a été publié puis testé sur le véritable domaine stoom.fr. Avant le clic, aucun script ni conteneur fournisseur n’était chargé. Après le clic, le formulaire natif affichait bien le départ libre, la destination préremplie, la date et les options de trajet. Cependant, la recherche de « Place de Jaude Clermont-Ferrand », puis un unique nouvel essai après rechargement avec « Jaude », ont affiché : « Impossible de charger les suggestions pour votre recherche, veuillez réessayer. » Aucun trajet complet n’a pu être validé.

L’indicateur public reste donc à `false` ; les visiteurs disposent du formulaire Google Maps existant. L’erreur constatée ne permet pas à elle seule d’attribuer la cause à une activation manquante du domaine. La validation Oùra reste à confirmer conformément à sa FAQ. À réception de cette confirmation, reprendre le test d’une adresse et d’un trajet complet avant l’activation publique. Le raccourci d’une commune fait désormais défiler le champ de départ Google Maps lui-même, afin qu’il reste visible même si le calculateur Oùra occupe de la hauteur dans l’aperçu.

## Données ouvertes T2C

Les horaires théoriques GTFS et mises à jour GTFS-RT sont publics. Ce ne sont pas une API de calcul porte à porte prête à intégrer : un calculateur autonome nécessiterait aussi du géocodage, un moteur de correspondances, des cheminements à pied et la maintenance des données. Aucun numéro de ligne ou horaire n’est déduit manuellement dans le formulaire livré.

## Sources officielles

- Google Maps URLs : https://developers.google.com/maps/documentation/urls/get-started
- Réseau T2C : https://www.t2c.fr/
- Infos trafic T2C : https://www.t2c.fr/se-deplacer/infos-trafic
- Données T2C : https://transport.data.gouv.fr/datasets/syndicat-mixte-des-transports-en-commun-de-lagglomeration-clermontoise-smtc-ac-reseau-t2c-gtfs-gtfs-rt
- Démonstration Oùra : https://sim.oura.com/fr/cobranding/demo/trip-planner
- Demande de widget Oùra : https://sim.oura.com/fr/cobranding
- Condition de validation et limite du temps réel : https://www.oura.com/foire-aux-questions/faq-recherche-ditineraires/
- Communes de la métropole : https://www.clermontmetropole.eu/fr/ma-metropole/le-territoire/les-21-communes-membres/
