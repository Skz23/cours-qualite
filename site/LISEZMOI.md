# Site de révision Green Belt (local, hors ligne)

Ouvrir `site/index.html` dans un navigateur (double-clic). Rien n'est envoyé sur internet.

- Le dossier `site/` doit rester **à côté des 4 PDF** « Green Belt-… » : les liens « p. N » ouvrent le cours à la bonne page.
- La progression (statistiques, « Mes erreurs », examens blancs) est enregistrée dans le navigateur (localStorage). Elle est propre à ce navigateur et à cet appareil.
- Pour le téléphone, copier tout le dossier du dépôt (site + PDF) sur le téléphone et ouvrir `index.html` avec un navigateur qui lit les fichiers locaux.

Contenu :
- `data/questions.js` : 410 questions : les 111 du test ARCHE (figures comprises), 6 exemples d'examen 2023 et 293 questions ajoutées à partir des cours, page citée (dont 20 sur le modèle de l'examen 2023 : sorties Minitab à interpréter, définitions, et 104 plus difficiles que l'examen et 37 calculs).
- `data/fiches.js` : 8 fiches (6 phases, formulaire, glossaire), tirées des cours.
- `data/fiches-completes.js` : 3 fiches complètes (Mesurer, Analyser, AMDEC), imprimables.
- `data/pages.js` : texte des 1 043 pages, pour la recherche hors ligne.
