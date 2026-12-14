# Cours de Machine Learning

Cours animé de Machine Learning en français, de la régression linéaire aux réseaux de neurones, avec Python et scikit-learn.

**Conçu et réalisé par Sohaib Baroud et Soumia Chokri.**

- Le [cours interactif](index.html) contient 13 chapitres, 140 questions expliquées, des exercices Python, un projet Télécom et des annexes.
- La [carte des notions](graphe.html) relie 100 concepts par 142 liens. Elle est aussi intégrée dans le cours autonome.
- Le [bilan et le plan de refonte](REFONTE.md) précisent les choix pédagogiques, les contrôles et les prochaines évaluations.

## Contenu

| Chapitre | Sujet |
|---|---|
| 1 | Apprendre à partir de données : familles d'apprentissage, généralisation, biais et variance |
| 2 | Régression linéaire : moindres carrés, descente de gradient, Ridge et Lasso |
| 3 | Régression logistique : sigmoïde, log-loss, seuil, softmax |
| 4 | Évaluer un classifieur : matrice de confusion, précision, rappel, ROC |
| 5 | k plus proches voisins |
| 6 | Naive Bayes |
| 7 | Arbres de décision |
| 8 | Forêts aléatoires et boosting |
| 9 | Machines à vecteurs de support |
| 10 | Validation croisée et réglage des hyperparamètres |
| 11 | Clustering |
| 12 | Analyse en composantes principales |
| 13 | Réseaux de neurones |
| Projet Télécom | Cadrage, classement sous contrainte, validation et rapport sur 20 points |
| Annexes | Maths, Python, notations, glossaire français-anglais, guide de choix et bibliographie |

## Utiliser le cours

- Commencez par le [diagnostic](index.html#c0-diag) ou le [premier calcul](index.html#c0-s-premier). Le [guide de choix](index.html#ax-s-choix) aide à retrouver une méthode.
- Utilisez la touche `/` pour chercher une notion dans les chapitres, le projet et les annexes. Chaque section possède un lien direct, par exemple [le noyau RBF](index.html#c9-s-rbf).
- En présentation, avancez avec `→`, `Espace` ou un clic. Reculez avec `←` et quittez avec `Échap`. Les figures restent manipulables.
- La lecture et les réponses aux quiz sont mémorisées par le navigateur si le stockage local est disponible. Chaque quiz peut être réinitialisé séparément.

## En local

Ouvrez `index.html` dans un navigateur. Le cours, la carte intégrée, les quiz et les téléchargements fonctionnent hors ligne. Les simulations et la présentation nécessitent JavaScript.

Pour les travaux pratiques, téléchargez les notebooks depuis les exercices et le [projet](index.html#pr-s-sujet). Le [guide](index.html#c0-s-guide) explique comment installer Python et les bibliothèques. Les versions originales des chapitres 2, 6, 7, 8 et 10 et du projet chargent des données externes. Le bouton **Corrigé hors ligne · simulation** permet de travailler sans ces fichiers. Les scores attendus sur les données originales ne s’appliquent pas aux simulations.

## Mettre à jour le graphe

Les tableaux `N` et `E` de [graphe.html](graphe.html) décrivent les notions et leurs relations. Chaque destination doit exister dans `index.html`. Lors d’une mise à jour, synchronisez aussi le document embarqué dans la constante `GRAPHE` du cours. Vérifiez l’ouverture d’une notion depuis les deux cartes.

Pour contrôler les ancres, les scripts, les exercices et la cohérence des deux cartes après une modification, lancez `node tests/verifier.cjs` dans ce dossier. Ce test utilise uniquement les modules intégrés à Node.js.
