# Bilan pédagogique et plan de refonte

## À qui s’adresse ce cours ?

Le parcours vise un lecteur francophone qui sait lire un graphique et calculer une proportion. Il prépare à conduire un premier projet de Machine Learning sur des données tabulaires et à en défendre les choix. Il introduit aussi la classification de textes et d’images, les réseaux denses et l’apprentissage non supervisé.

Le critère de réussite est la capacité à définir une prédiction, construire une référence, justifier un découpage et une métrique, entraîner une chaîne de traitement sans fuite, interpréter les erreurs et expliquer les limites d’une recommandation.

## Diagnostic de départ

Les 230 sections initiales contenaient déjà les 13 chapitres, 135 canevas de visualisation, 13 exercices, 133 questions et un glossaire. Les deux versions locales différaient surtout par la navigation. Les principaux obstacles à l’apprentissage en autonomie concernaient les liens entre les notions et leur mise en pratique.

| Obstacle constaté | Modification réalisée | Vérification proposée au lecteur |
|---|---|---|
| L’accueil annonçait les exercices à partir du chapitre 4, alors qu’ils commençaient au premier. | Le sommaire explicite les cinq parties du parcours et donne accès aux prérequis. | Faire le [premier calcul](index.html#c0-s-premier) à la main et vérifier le gain de 200 DH sur la référence. |
| L’annexe Python utilisait des variables non définies. Plusieurs corrigés livraient seulement les blancs et quelques lignes supplémentaires. | L’exemple de classification initialise ses données. Les exercices fournissent une version à compléter et un corrigé complet. | Redémarrer le noyau et exécuter un corrigé sans état préalable. |
| La distinction entre validation et test se perdait dans certains travaux pratiques. La médiane du Titanic était calculée avant le découpage des plis. | Les choix de modèle passent par la validation. L’imputation est ajustée dans chaque pli. Les comparaisons finales sont annoncées séparément. | Expliquer [où la médiane est calculée](index.html#c8-s-ex) et [quand le test intervient](index.html#pr-s-test). |
| Le projet dépendait d’une page externe. Ses jalons et la gestion des ex æquo manquaient de précision. | Le [sujet intégré](index.html#pr-s-sujet) contient un cas manuel, trois jalons, sept cellules Python, une simulation et un barème sur 20. | Retrouver les deux personnes sélectionnées dans le cas manuel, puis justifier la taille de liste sur le test. |
| Les liens entre prédiction, décision et déploiement étaient peu développés. | De nouvelles sections traitent de [la date de disponibilité](index.html#c1-s-contrat), [l’incertitude](index.html#c2-s-incertitude), [la calibration](index.html#c4-s-calibration), [la chronologie](index.html#c10-s-temps) et [du suivi](index.html#c13-s-suivi). | Expliquer pourquoi un bon classement ne prouve ni la calibration des probabilités ni l’efficacité d’un appel. |
| Les calculs avancés demandaient un saut de niveau. | Deux exemples détaillent [la covariance et l’ACP](index.html#ax-s-lineaire) et [la rétropropagation](index.html#ax-s-gradient). | Refaire les calculs et expliquer un changement de signe ou d’échelle. |

## Ce qui fonctionne en autonomie

Le cours révisé comprend 250 sections. Un seul fichier HTML suffit pour lire les textes, consulter les corrections, manipuler les figures, utiliser la carte, faire les quiz et télécharger les notebooks. La recherche accepte les mots sans accents. Le premier score reste disponible pendant la reprise des erreurs.

| Activité | Prérequis et limites |
|---|---|
| Lecture et calcul manuel | Navigateur. Les textes restent lisibles sans JavaScript. |
| Figures, navigation, carte et quiz | JavaScript activé. La mémorisation dépend du stockage local autorisé par le navigateur. Elle ne se synchronise pas entre appareils ou fichiers. |
| Travaux pratiques | Un environnement Python avec les bibliothèques du [guide](index.html#c0-s-guide). Le HTML ne lance pas Python. |
| Données d’origine | Huit chapitres utilisent des jeux inclus dans scikit-learn. Cinq autres et le projet utilisent des données externes. Les six variantes simulées fonctionnent sans téléchargement après installation des bibliothèques. |
| Portée scientifique | Le cours couvre les fondements et la pratique du ML classique. Le renforcement, la convolution et les grands modèles de langage sont abordés en introduction. Les exemples médicaux sont des exercices de classification. |

## Contrôles et corrections successives

1. **Structure.** Comparaison des deux versions originales, conservation des identifiants, puis vérification des 250 sections et des liens internes. Les versions autonome et destinée au site partagent le même contenu.
2. **Calculs.** Exécution des 13 exercices corrigés avec Python 3.12 et scikit-learn 1.6.1. Vérification des programmes exportés par comparaison de leurs instructions Python avec les programmes testés. Contrôle des exemples d’ACP et de rétropropagation par calcul numérique.
3. **Projet.** Exécution du notebook sur les données IBM, puis sur les données fictives. Pour le découpage de référence sur IBM, 144 départs sont repérés sur 200 places, parmi 374 départs dans le test. La précision vaut 72 % et le rappel 38,5 %. Ce résultat évalue un classement de risques. Établir l’effet d’une offre nécessiterait une étude distincte.
4. **Utilisation.** Contrôles dans Chrome aux largeurs de 320, 390, 768, 1 024 et 1 440 pixels. Vérification de la recherche, des liens directs, du retour, de la présentation, de la carte, de la reprise et de l’export. Les essais ont permis de rectifier l’ordre des résultats de recherche et la gestion des changements d’adresse pendant le défilement.

## Prochaines itérations

Les critères suivants sont des objectifs de validation. Ils restent à mesurer auprès des publics concernés.

| Priorité | Essai | Critère de réussite proposé |
|---|---|---|
| 1 · Autonomie réelle | Observer cinq débutants depuis le diagnostic jusqu’au premier exercice, sans explication orale. Consigner le premier blocage de chacun. | Au moins quatre réalisent le calcul de référence et le premier notebook sans aide. Revoir chaque consigne qui bloque plusieurs personnes. |
| 2 · Transfert | Faire expliquer un exemple inédit avec des observations répétées et une cible retardée. Évaluer séparément le choix du lot, la métrique et le risque de fuite. | L’apprenant justifie une séparation compatible avec la date de prédiction et refuse de régler sur le test. |
| 3 · Accessibilité | Rejouer les parcours sur un téléphone physique, dans Firefox et Safari, avec navigation au clavier, zoom à 200 % et lecteur d’écran. | Les actions essentielles et leurs résultats restent accessibles. Ajouter une restitution textuelle ou tabulaire pour chaque graphique qui pose problème. |
| 4 · Fiabilité des prochaines éditions | À chaque modification, rejouer les notebooks, vérifier les sources de données et les liens de la carte, puis comparer les scores et leurs conditions de calcul. | Tout écart substantiel est expliqué avant diffusion. Une nouvelle version reste disponible hors ligne. |
| 5 · Approfondissement | Après le pilote, choisir un prolongement selon les erreurs observées, par exemple les séries temporelles ou une expérience contrôlée de fidélisation. | Chaque prolongement apporte une question concrète, une référence simple, des données reproductibles, une correction et un cas où la méthode échoue. |
