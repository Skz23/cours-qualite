window.QUESTIONS = [
{
"id": "Q1",
"src": "ARCHE",
"phase": "ANA",
"q": "À quelle phase du DMAIC va-t-on le plus vraisemblablement étudier les causes potentielles de variation ?",
"o": [
"D",
"M",
"A",
"I",
"C"
],
"a": [
2
],
"p": [
484,
432
],
"e": "Analyser = découvrir les causes racines et prouver statistiquement Y = f(X) ; c'est la phase la plus longue (p. 484).",
"hc": false,
"multi": false
},
{
"id": "Q2",
"src": "ARCHE",
"phase": "MGT",
"q": "Cochez la proposition exacte.",
"o": [
"Le kanban permet d'avoir des stocks à zéro",
"Le kanban permet de simplifier le pilotage de la production",
"Kanban veut dire flux tiré en japonais",
"Le kanban peut être mis en place dans n'importe quelles conditions"
],
"a": [
1
],
"p": [
653,
649,
659
],
"e": "Le Kanban est une « méthode d'appel par l'aval » qui simplifie le pilotage. Il ne supprime pas tout stock, « kanban » veut dire étiquette, et il exige des conditions : fiabilité et flexibilité du fournisseur, consommation régulière du client (p. 653, 659).",
"hc": false,
"multi": false
},
{
"id": "Q3",
"src": "ARCHE",
"phase": "MGT",
"q": "Au restaurant, laquelle de ces tâches est une Valeur Ajoutée ?",
"o": [
"Servir le client à table",
"Imprimer l'addition",
"Porter la commande en cuisine",
"Rendre la monnaie"
],
"a": [
0
],
"p": [
5,
631
],
"e": "La valeur ajoutée est ce que le client est prêt à payer (p. 5, 631) : être servi à table. Imprimer l'addition, porter la commande ou rendre la monnaie sont des NVA nécessaires.",
"hc": false,
"multi": false
},
{
"id": "Q4",
"src": "ARCHE",
"phase": "DEF",
"q": "CTQ signifie :",
"o": [
"Capital Tool Of Quality",
"Critical Time Query",
"Critical To Quality",
"Caracteristic Time of Quickness"
],
"a": [
2
],
"p": [
55,
446,
634
],
"e": "CTQ = Critical To Quality : besoin client traduit en caractéristique mesurable (p. 446, 634).",
"hc": false,
"multi": false
},
{
"id": "Q5",
"src": "ARCHE",
"phase": "MES",
"q": "D'après la figure, on peut affirmer que...",
"o": [
"La distribution suit une loi Normale",
"Le processus est capable",
"L'échantillon est trop petit",
"La distribution a une forme en cloche"
],
"a": [
3
],
"p": [
369,
498,
883
],
"e": "La forme est en cloche. Mais un histogramme ne prouve pas la normalité (il faut un test de normalité, p. 883), et sans tolérances on ne peut rien dire de la capabilité. Il montre la forme de la distribution (p. 369).",
"hc": false,
"multi": false,
"img": "img/figures/q5.png"
},
{
"id": "Q6",
"src": "ARCHE",
"phase": "ANA",
"q": "D'après le rapport (conditions du test remplies, risque 5 %) :",
"o": [
"toutes les moyennes sont différentes",
"au moins une moyenne est différente",
"toutes sont égales",
"au moins une est égale aux autres",
"pas assez de preuves"
],
"a": [
1
],
"p": [
985,
954
],
"e": "p = 0,000 < 0,05 : on rejette H0, au moins une moyenne est différente, pas forcément toutes (p. 954, 985).",
"hc": false,
"multi": false,
"img": "img/figures/q6.png"
},
{
"id": "Q7",
"src": "ARCHE",
"phase": "ANA",
"q": "D'après les résultats Minitab, l'affirmation la plus correcte sur les 2 groupes de variables :",
"o": [
"corrélées",
"non corrélées",
"faiblement corrélées",
"fortement corrélées",
"on ne peut pas conclure"
],
"a": [
3
],
"p": [
979,
983,
512
],
"e": "R² = 96,6 % et résidus valides : normaux (AD p = 0,841), sans structure face aux valeurs ajustées ni à l'ordre. La régression est exploitable et la corrélation est forte (p. 979, 983).",
"hc": false,
"multi": false,
"img": "img/figures/q7.png"
},
{
"id": "Q8",
"src": "ARCHE",
"phase": "ANA",
"q": "D'après les résultats Minitab, l'affirmation la plus correcte sur les 2 groupes de variables :",
"o": [
"corrélés",
"non corrélés",
"faiblement corrélés",
"fortement corrélés",
"on ne peut pas conclure"
],
"a": [
4
],
"p": [
979
],
"e": "Le graphique des résidus en fonction de l'ordre montre une tendance nette : les résidus ne sont ni indépendants ni stables. Les conditions de la régression ne sont pas remplies, on ne peut pas conclure (p. 979).",
"hc": false,
"multi": false,
"img": "img/figures/q8.png"
},
{
"id": "Q9",
"src": "ARCHE",
"phase": "ANA",
"q": "Test t à 2 échantillons (risque 5 %) :",
"o": [
"intervalle de confiance trop grand",
"échantillons trop petits",
"les moyennes des populations sont différentes",
"pas de preuve suffisante"
],
"a": [
2
],
"p": [
954,
970
],
"e": "p = 0,001 < 0,05 et l'IC à 95 % de la différence (−10,89 ; −2,81) ne contient pas 0 : les moyennes des populations sont différentes (p. 954, 970).",
"hc": false,
"multi": false,
"img": "img/figures/q9.png"
},
{
"id": "Q10",
"src": "ARCHE",
"phase": "CTL",
"q": "Un point est hors limites sur la carte des moyennes et vous avez conclu au dérèglage. Probabilité de vous tromper ?",
"o": [
"Zéro",
"Dépend de la taille d'échantillon (30 % avec n=5)",
"0,27 % si les limites sont à ±3 sigma",
"Aire sous la loi normale au-delà du point"
],
"a": [
2
],
"p": [
811,
750
],
"e": "Avec des limites à ±3σ, la probabilité qu'un point sorte alors que le procédé est bien réglé est 0,27 % : c'est le risque α (risque fournisseur) (p. 750, 811).",
"hc": false,
"multi": false
},
{
"id": "Q11",
"src": "ARCHE",
"phase": "CTL",
"q": "Dans quelle phase du DMAIC est-il judicieux d'utiliser des Poka Yoke ?",
"o": [
"D",
"M",
"A",
"I",
"C"
],
"a": [
4
],
"p": [
268,
434,
39,
432
],
"e": "Le corrigé place le Poka Yoke en Contrôler (standardiser/pérenniser : p. 268, 434). Attention : d'autres pages des cours le placent en Améliorer (p. 39, 432).",
"hc": false,
"multi": false
},
{
"id": "Q12",
"src": "ARCHE",
"phase": "DEF",
"q": "Fonction principale d'un Black Belt ?",
"o": [
"Sélectionner les projets et fournir les ressources",
"Manager des équipes et coacher les GB à plein temps",
"Manager des projets à temps partiel",
"Travailler avec les Champions pour organiser et enseigner"
],
"a": [
1
],
"p": [
435,
546
],
"e": "Le Black Belt est chef de projet dédié à 100 % au 6σ ; il forme et accompagne les Green Belts (p. 435, 546).",
"hc": false,
"multi": false
},
{
"id": "Q13",
"src": "ARCHE",
"phase": "ANA",
"q": "Boîtes à moustaches des diamètres de 2 machines :",
"o": [
"les moyennes sont différentes",
"les variances sont différentes",
"moyennes et variances différentes",
"on ne peut affirmer aucune de ces propositions"
],
"a": [
3
],
"p": [
501,
965
],
"e": "Les boîtes semblent différentes en position et en dispersion, mais une boîte à moustaches ne prouve rien : il faut un test (test t ou ANOVA pour les moyennes, égalité des variances) (p. 965).",
"hc": false,
"multi": false,
"img": "img/figures/q13.png"
},
{
"id": "Q14",
"src": "ARCHE",
"phase": "MES",
"q": "D'après le rapport Minitab :",
"o": [
"la population peut être modélisée par une loi Normale",
"par une loi LogNormale",
"refaire le rapport sans les valeurs aberrantes",
"une barre qui dépasse empêche de conclure à la normalité",
"on ne peut pas conclure sur la loi de distribution"
],
"a": [
4
],
"p": [
883,
501
],
"e": "Le rapport n'affiche aucune p-value de test de normalité : on ne peut pas conclure sur la loi (p. 883). Les * de la boîte à moustaches sont des valeurs aberrantes (p. 501), qui à elles seules ne permettent pas de conclure non plus.",
"hc": false,
"multi": false,
"img": "img/figures/q14.png"
},
{
"id": "Q15",
"src": "ARCHE",
"phase": "MGT",
"q": "En double boîte, la quantité dans une boîte doit être égale :",
"o": [
"à la quantité économique",
"au point de commande + stock de sécurité",
"au stock moyen",
"au stock de sécurité"
],
"a": [
1
],
"p": [
28,
661
],
"e": "Notion non détaillée dans les cours (seulement citée) : réponse et explication d'après le corrigé ARCHE. En double boîte, une boîte couvre le point de commande + le stock de sécurité.",
"hc": true,
"multi": false
},
{
"id": "Q16",
"src": "ARCHE",
"phase": "MGT",
"q": "Quelle méthode correspond LE MOINS au Juste à Temps ?",
"o": [
"Kanban",
"MRP II",
"Méthode périodique",
"Point de commande"
],
"a": [
2
],
"p": [],
"e": "Notion non détaillée dans les cours (seulement citée) : réponse et explication d'après le corrigé ARCHE. La méthode périodique (commande à date fixe) est la plus éloignée du Juste à Temps.",
"hc": true,
"multi": false
},
{
"id": "Q17",
"src": "ARCHE",
"phase": "MGT",
"q": "Principal intérêt de la double boîte ?",
"o": [
"réduire le délai d'obtention",
"simplifier la gestion de l'article",
"réduire le conditionnement",
"optimiser le coût du stock"
],
"a": [
1
],
"p": [
28,
661
],
"e": "Notion non détaillée dans les cours (seulement citée) : réponse et explication d'après le corrigé ARCHE. Le double bac simplifie la gestion de l'article (pas de calcul : on recommande quand le premier bac est vide).",
"hc": true,
"multi": false
},
{
"id": "Q18",
"src": "ARCHE",
"phase": "ANA",
"q": "Prouver qu'une dimension diffère entre 4 fournisseurs :",
"o": [
"Student",
"Khi 2",
"Corrélation",
"ANOVA",
"Égalité des variances"
],
"a": [
3
],
"p": [
508,
966
],
"e": "Y continu, X discret à plus de 2 modalités (4 fournisseurs) : ANOVA (p. 508, 966).",
"hc": false,
"multi": false
},
{
"id": "Q19",
"src": "ARCHE",
"phase": "ANA",
"q": "Avant d'interpréter la p-value d'une ANOVA sous Minitab, vérifier que :",
"o": [
"les résidus sont Normaux",
"les échantillons sont Normaux",
"tailles > 30",
"pas de valeurs aberrantes",
"rien"
],
"a": [
0
],
"p": [
967,
979,
985
],
"e": "Pour l'ANOVA et la régression, on vérifie que les résidus sont normaux, indépendants et stables (p. 967, 979).",
"hc": false,
"multi": false
},
{
"id": "Q20",
"src": "ARCHE",
"phase": "ANA",
"q": "Avant un test d'égalité des variances sous Minitab, vérifier que :",
"o": [
"les résidus sont Normaux",
"les échantillons sont Normaux",
"tailles > 30",
"pas de valeurs aberrantes",
"rien"
],
"a": [
4
],
"p": [
971,
968
],
"e": "Le test d'égalité des variances de Minitab donne Bartlett (si normalité) ET Levene (sans normalité) : aucune vérification préalable n'est exigée (p. 968, 971).",
"hc": false,
"multi": false
},
{
"id": "Q21",
"src": "ARCHE",
"phase": "ANA",
"q": "Avant un test t sous Minitab, vérifier que :",
"o": [
"les résidus sont Normaux",
"les échantillons sont Normaux",
"tailles > 30",
"pas de valeurs aberrantes",
"rien"
],
"a": [
1
],
"p": [
967,
970
],
"e": "Le test t suppose la normalité des échantillons (et des mesures indépendantes) (p. 967).",
"hc": false,
"multi": false
},
{
"id": "Q22",
"src": "ARCHE",
"phase": "ANA",
"q": "L'ANOVA est un test de comparaison de :",
"o": [
"moyennes",
"variances",
"écarts types",
"proportions",
"rien"
],
"a": [
0
],
"p": [
79,
985
],
"e": "L'ANOVA compare des moyennes : H0 µA = µB = … (p. 985).",
"hc": false,
"multi": false
},
{
"id": "Q23",
"src": "ARCHE",
"phase": "ANA",
"q": "L'hypothèse H0 est toujours l'hypothèse :",
"o": [
"de la différence",
"de l'égalité",
"de l'indépendance",
"du risque alpha"
],
"a": [
1
],
"p": [
509,
943
],
"e": "H0 est l'hypothèse « pas d'écart », c'est-à-dire d'égalité (p. 509).",
"hc": false,
"multi": false
},
{
"id": "Q24",
"src": "ARCHE",
"phase": "MES",
"q": "Intérêt principal d'un histogramme en fréquences ?",
"o": [
"calculer moyenne et écart type",
"vérifier la normalité",
"étudier la forme de la distribution",
"présenter aux opérateurs"
],
"a": [
2
],
"p": [
369,
498,
500
],
"e": "L'histogramme sert d'abord à visualiser la forme de la distribution (p. 369, 498).",
"hc": false,
"multi": false
},
{
"id": "Q25",
"src": "ARCHE",
"phase": "DEF",
"q": "Intérêt principal de définir les CTQ ?",
"o": [
"s'assurer d'avoir écouté le client",
"décliner les besoins client en critères mesurables",
"connaître toutes les caractéristiques du produit",
"pouvoir faire une AMDEC en Improve"
],
"a": [
1
],
"p": [
446,
634
],
"e": "Les CTQ déclinent les besoins du client en exigences puis en caractéristiques mesurables : Besoin → Exigences → Caractéristiques → Spécification (p. 446, 634).",
"hc": false,
"multi": false
},
{
"id": "Q26",
"src": "ARCHE",
"phase": "DEF",
"q": "La charte d'un projet 6 sigma sert à... (plusieurs réponses)",
"o": [
"définir le problème",
"s'assurer que c'est un vrai problème",
"vérifier que le chef de projet l'a compris",
"définir les contraintes et invariants",
"définir les frontières de l'étude"
],
"a": [
0,
1,
2,
3,
4
],
"p": [
456,
457,
463
],
"e": "La charte (7 cases : problème, indicateurs/objectifs, gains/coûts, périmètre, équipe, risques, planning) définit le problème, ses frontières et ses contraintes. C'est un contrat entre sponsor et chef de projet (p. 456-463).",
"hc": false,
"multi": true
},
{
"id": "Q27",
"src": "ARCHE",
"phase": "DEF",
"q": "La méthode 6 sigma convient surtout aux problèmes :",
"o": [
"à solution connue",
"à solution inconnue",
"sans données quantifiées",
"à court terme"
],
"a": [
1
],
"p": [
410,
436
],
"e": "Le 6σ (DMAIC) s'applique aux problèmes dont la solution est inconnue a priori ; c'est un des critères de sélection d'un projet (p. 410, 436).",
"hc": false,
"multi": false
},
{
"id": "Q28",
"src": "ARCHE",
"phase": "MES",
"q": "La perte au sens de Taguchi :",
"o": [
"20 % des défauts font 80 % des pertes",
"pertes proportionnelles au carré des écarts à la valeur nominale",
"pertes calculées à partir de la capabilité",
"pertes de la variabilité naturelle irréductibles"
],
"a": [
1
],
"p": [
778,
48
],
"e": "Fonction perte de Taguchi : L = K(X − cible)², la perte croît avec le carré de l'écart à la cible (p. 778).",
"hc": false,
"multi": false
},
{
"id": "Q29",
"src": "ARCHE",
"phase": "MES",
"q": "La plupart des phénomènes naturels sont Normaux parce que :",
"o": [
"tout phénomène aléatoire est normal",
"ils sont la somme de nombreux effets aléatoires du même ordre de grandeur",
"phénomènes chaotiques et fractals",
"démontré seulement par l'expérience"
],
"a": [
1
],
"p": [
753,
947
],
"e": "Théorème central limite : un phénomène soumis à de nombreux facteurs indépendants et du même ordre de grandeur suit une loi normale (p. 753).",
"hc": false,
"multi": false
},
{
"id": "Q30",
"src": "ARCHE",
"phase": "IMP",
"q": "Principale conséquence espérée du SMED ?",
"o": [
"réduction du stock moyen",
"réduction de la charge de l'opérateur",
"hausse du résultat d'exploitation",
"hausse du nombre de produits"
],
"a": [
0
],
"p": [
27,
258,
636
],
"e": "Le SMED réduit le temps de changement de série, ce qui permet des lots plus petits, donc moins de stock moyen (p. 27, 258, 636).",
"hc": false,
"multi": false
},
{
"id": "Q31",
"src": "ARCHE",
"phase": "MGT",
"q": "Qui a mis en évidence la théorie des contraintes ?",
"o": [
"Steve Jobs",
"Philip Marris",
"Actarus Goldorak",
"Eliyahu Goldratt",
"Taiichi Ohno"
],
"a": [
3
],
"p": [
679
],
"e": "La théorie des contraintes (TOC) est d'Eliyahu Goldratt, livre « Le But », 1984 (p. 679).",
"hc": false,
"multi": false
},
{
"id": "Q32",
"src": "ARCHE",
"phase": "MGT",
"q": "La théorie des contraintes précise que :",
"o": [
"la somme des optima locaux égale l'optimum global",
"elle ne l'égale pas",
"le produit des optima locaux l'égale",
"la somme est toujours supérieure"
],
"a": [
1
],
"p": [
680
],
"e": "Devise de la TOC : « la somme des optima locaux n'est pas l'optimum global » (p. 680).",
"hc": false,
"multi": false
},
{
"id": "Q33",
"src": "ARCHE",
"phase": "MGT",
"q": "La variabilité dans les processus conduit à :",
"o": [
"des changements de série plus longs",
"des stocks plus élevés",
"des temps de cycle moyens plus courts",
"aucun effet"
],
"a": [
1
],
"p": [
12,
660,
723
],
"e": "La variabilité impose des stocks tampons ; les stocks cachent les problèmes (analogie du bateau, p. 660 ; loi de Little p. 12).",
"hc": false,
"multi": false
},
{
"id": "Q34",
"src": "ARCHE",
"phase": "DEF",
"q": "La VOC, c'est :",
"o": [
"Vérification des Opportunités de Contrôle",
"la voix du client",
"la voix des Opérateurs de Contrôle",
"Validation de l'Organisation Commerciale"
],
"a": [
1
],
"p": [
52,
444,
648
],
"e": "VOC = Voice Of the Customer, la voix du client (p. 52, 444, 648).",
"hc": false,
"multi": false
},
{
"id": "Q35",
"src": "ARCHE",
"phase": "MGT",
"q": "La VSM sert principalement à :",
"o": [
"visualiser le flux pour l'augmenter au maximum",
"voir les stocks pour les réduire",
"visualiser le flux pour le faire correspondre à la demande client",
"calculer le Takt Time"
],
"a": [
2
],
"p": [
691,
695,
696
],
"e": "La VSM visualise le flux de valeur pour l'aligner sur la demande client (takt time, flux tiré) (p. 691-704).",
"hc": false,
"multi": false
},
{
"id": "Q36",
"src": "ARCHE",
"phase": "CTL",
"q": "Quelle affirmation est FAUSSE ? La carte de contrôle...",
"o": [
"est avant tout un outil d'amélioration de la qualité",
"c'est contrôler les produits pour que le client n'ait pas de non-conformes",
"distingue causes spéciales et communes",
"permet de maîtriser ses processus"
],
"a": [
1
],
"p": [
638,
513,
740
],
"e": "La carte de contrôle est un outil de maîtrise du procédé (causes communes vs spéciales), pas un tri des produits ; le contrôle à 100 % est inefficace (p. 638, 740).",
"hc": false,
"multi": false
},
{
"id": "Q37",
"src": "ARCHE",
"phase": "DEF",
"q": "Quelle affirmation est vraie ?",
"o": [
"PDCA, 8D et DMAIC sont très différents",
"le DMAIC est une démarche de résolution de problème",
"chaque phase du DMAIC attend la fin de la précédente",
"il faut éliminer les symptômes"
],
"a": [
1
],
"p": [
132,
357
],
"e": "Le DMAIC est une méthode de résolution de problèmes, comme le PDCA, le 8D ou l'A3 (p. 132, 357).",
"hc": false,
"multi": false
},
{
"id": "Q38",
"src": "ARCHE",
"phase": "MGT",
"q": "Le Kaizen, c'est :",
"o": [
"un projet remettant en cause l'organisation profonde",
"de petites améliorations régulières et rapides sur le terrain",
"une modélisation scientifique de l'organisation",
"les trois"
],
"a": [
1
],
"p": [
344,
350,
635
],
"e": "Kaizen = KAI (changement) + ZEN (mieux) : petites améliorations continues sur le terrain (p. 344-351, 635).",
"hc": false,
"multi": false
},
{
"id": "Q39",
"src": "ARCHE",
"phase": "MGT",
"q": "Le management visuel doit permettre... (plusieurs réponses)",
"o": [
"diffuser l'information à tous",
"rendre visibles les problèmes",
"présenter seulement le positif",
"éviter les erreurs au poste",
"informer l'encadrement"
],
"a": [
0,
1,
3,
4
],
"p": [
637
],
"e": "Le management visuel diffuse l'information, rend les problèmes visibles et prévient les erreurs (Poka Yoke au sommet de la pyramide) (p. 637). Il ne doit pas cacher le négatif.",
"hc": false,
"multi": true
},
{
"id": "Q40",
"src": "ARCHE",
"phase": "CTL",
"q": "Le plus difficile dans la mise en place du SPC ?",
"o": [
"calculer les limites",
"avoir une mesure fiable",
"faire adhérer les opérateurs",
"analyser statistiquement"
],
"a": [
2
],
"p": [],
"e": "Explication d'après le corrigé : la difficulté principale du SPC est humaine, faire adhérer les opérateurs (non détaillé dans les cours).",
"hc": false,
"multi": false
},
{
"id": "Q41",
"src": "ARCHE",
"phase": "IMP",
"q": "Principal intérêt du SMED sur un poste ?",
"o": [
"augmenter la capacité",
"allonger le changement de série",
"diminuer la taille des lots",
"diminuer la non-qualité"
],
"a": [
2
],
"p": [
27,
258,
636
],
"e": "Le SMED raccourcit les changements de série (de la dernière pièce bonne à la première pièce bonne), ce qui permet de diminuer la taille des lots (p. 27, 258, 636).",
"hc": false,
"multi": false
},
{
"id": "Q42",
"src": "ARCHE",
"phase": "ANA",
"q": "Le risque alpha :",
"o": [
"se tromper dans tous les cas",
"conclure à une différence qui n'existe pas",
"conclure à l'égalité alors qu'il y a une différence",
"probabilité de détecter une différence",
"risque client"
],
"a": [
1
],
"p": [
509,
510,
943
],
"e": "Risque α : conclure à un écart alors que H0 est vraie (condamner un innocent) (p. 509-510).",
"hc": false,
"multi": false
},
{
"id": "Q43",
"src": "ARCHE",
"phase": "ANA",
"q": "Le risque bêta :",
"o": [
"se tromper dans tous les cas",
"conclure à une différence qui n'existe pas",
"conclure à l'égalité alors qu'il y a une différence",
"probabilité de détecter une différence",
"risque fournisseur"
],
"a": [
2
],
"p": [
509,
510,
943
],
"e": "Risque β : conclure à l'absence d'écart alors qu'il existe (acquitter un coupable) (p. 509-510).",
"hc": false,
"multi": false
},
{
"id": "Q44",
"src": "ARCHE",
"phase": "CTL",
"q": "Le risque bêta d'une carte de contrôle est aussi appelé :",
"o": [
"risque fournisseur",
"risque client",
"risque critique",
"risque de non-conformité"
],
"a": [
1
],
"p": [
811
],
"e": "Carte de contrôle : α = risque fournisseur (déréglage conclu à tort), β = risque client (déréglage non vu) (p. 811).",
"hc": false,
"multi": false
},
{
"id": "Q45",
"src": "ARCHE",
"phase": "DEF",
"q": "Le SIPOC s'utilise dans quelle phase ?",
"o": [
"D",
"M",
"A",
"I",
"C"
],
"a": [
0
],
"p": [
451,
268,
432
],
"e": "Le SIPOC est un outil de la phase Définir (p. 268, 432, 451).",
"hc": false,
"multi": false
},
{
"id": "Q46",
"src": "ARCHE",
"phase": "MGT",
"q": "Le Takt Time, c'est :",
"o": [
"le rythme de fabrication de l'usine",
"le temps de cycle de la machine la plus lente",
"le délai moyen entre deux produits achetés par le client",
"le délai de traversée"
],
"a": [
2
],
"p": [
633,
644,
8
],
"e": "Takt time = temps disponible / demande client : le rythme auquel le client achète (p. 8, 633, 644).",
"hc": false,
"multi": false
},
{
"id": "Q47",
"src": "ARCHE",
"phase": "MGT",
"q": "Le TRG, c'est :",
"o": [
"le TRS des Américains",
"le TRS incluant les arrêts planifiés",
"un indicateur financier",
"Taux de Récupération des Gemba",
"n'existe pas"
],
"a": [
1
],
"p": [
7,
714
],
"e": "Norme NF E 60-182 : TRS = temps utile / temps requis ; TRG = temps utile / temps d'ouverture, il inclut donc les arrêts planifiés (p. 7, 714).",
"hc": false,
"multi": false
},
{
"id": "Q48",
"src": "ARCHE",
"phase": "ANA",
"q": "Les boîtes à moustaches servent à :",
"o": [
"prouver des différences de moyennes ou de variances",
"comparer des groupes issus d'une population globale",
"se passer de regarder la distribution",
"tester la normalité"
],
"a": [
1
],
"p": [
501,
965
],
"e": "La boîte à moustaches compare visuellement des groupes (Q1, médiane, Q3) ; prouver une différence demande un test (p. 501, 965).",
"hc": false,
"multi": false
},
{
"id": "Q49",
"src": "ARCHE",
"phase": "ANA",
"q": "Les diagrammes causes-effet servent à :",
"o": [
"classer et visualiser les causes potentielles",
"éviter le brainstorming",
"accélérer les solutions",
"comprendre le processus"
],
"a": [
0
],
"p": [
363,
366,
486
],
"e": "Le diagramme causes-effet (6M) classe et visualise toutes les causes potentielles (p. 363-366).",
"hc": false,
"multi": false
},
{
"id": "Q50",
"src": "ARCHE",
"phase": "MGT",
"q": "Les 2 piliers du lean management ? (plusieurs réponses)",
"o": [
"gestion des stocks",
"jidoka",
"6 sigma",
"SMED",
"Juste À Temps",
"lissage de la charge",
"coût, délais, qualité"
],
"a": [
1,
4
],
"p": [
257,
672
],
"e": "Les deux piliers du temple Toyota : Juste À Temps (quantité) et Jidoka (qualité) (p. 257, 672).",
"hc": false,
"multi": true
},
{
"id": "Q51",
"src": "ARCHE",
"phase": "ANA",
"q": "Montrer qu'un site fait moins de non-qualité (nombres de conformes et non conformes) :",
"o": [
"Student",
"Khi 2",
"Corrélation",
"ANOVA",
"Égalité des variances"
],
"a": [
1
],
"p": [
508,
966,
972
],
"e": "Y discret (conforme / non conforme) et X discret (site) : test du Khi 2 (p. 508, 966).",
"hc": false,
"multi": false
},
{
"id": "Q52",
"src": "ARCHE",
"phase": "MGT",
"q": "MRP : en période 3, « Stock Disponible » et « Besoins Nets » valent :",
"o": [
"50 et 100",
"90 et 10",
"90 et 100",
"10 et 0"
],
"a": [
1
],
"p": [
650
],
"e": "Notion non détaillée dans les cours (seulement citée) : réponse et explication d'après le corrigé ARCHE. Période 3 : 70 − 80 = −10, donc besoin net de 10. Le lot de 100 lancé en période 2 (délai 1) arrive : stock disponible = 70 + 100 − 80 = 90.",
"hc": true,
"multi": false,
"img": "img/figures/q52.png"
},
{
"id": "Q53",
"src": "ARCHE",
"phase": "MGT",
"q": "Le Calcul des Besoins Nets s'appuie sur... (plusieurs réponses)",
"o": [
"table des articles",
"nomenclatures",
"gammes",
"postes de charge",
"niveau des stocks"
],
"a": [
0,
1,
4
],
"p": [
650
],
"e": "Notion non détaillée dans les cours (seulement citée) : réponse et explication d'après le corrigé ARCHE.",
"hc": true,
"multi": true
},
{
"id": "Q54",
"src": "ARCHE",
"phase": "MGT",
"q": "Le CBN se fait juste après :",
"o": [
"le PDP",
"le PIC",
"l'ordonnancement",
"l'ordre de fabrication"
],
"a": [
0
],
"p": [
650,
672
],
"e": "Notion non détaillée dans les cours (seulement citée) : réponse et explication d'après le corrigé ARCHE. Ordre : PIC → PDP → CBN.",
"hc": true,
"multi": false
},
{
"id": "Q55",
"src": "ARCHE",
"phase": "MGT",
"q": "En MRPII, le lot économique sert surtout à déterminer :",
"o": [
"la quantité maximale de lancement",
"la quantité minimale de lancement",
"la quantité minimale en stock",
"le stock de sécurité"
],
"a": [
1
],
"p": [
650
],
"e": "Notion non détaillée dans les cours (seulement citée) : réponse et explication d'après le corrigé ARCHE.",
"hc": true,
"multi": false
},
{
"id": "Q56",
"src": "ARCHE",
"phase": "MGT",
"q": "Quelles sont les données techniques ? A nomenclatures, B tarif commercial, C gammes, D articles, E postes de charges, F personnel.",
"o": [
"A,B,D,F",
"A,C,D,F",
"A,C,D,E",
"B,E,F"
],
"a": [
2
],
"p": [
650
],
"e": "Notion non détaillée dans les cours (seulement citée) : réponse et explication d'après le corrigé ARCHE. Données techniques : nomenclatures, gammes, articles, postes de charge.",
"hc": true,
"multi": false
},
{
"id": "Q57",
"src": "ARCHE",
"phase": "MGT",
"q": "Pour établir le PDP, on prévoit :",
"o": [
"les articles à demande indépendante",
"tous les articles",
"les articles à demande dépendante",
"rien"
],
"a": [
0
],
"p": [
672
],
"e": "Notion non détaillée dans les cours (seulement citée) : réponse et explication d'après le corrigé ARCHE. Le PDP porte sur les articles à demande indépendante.",
"hc": true,
"multi": false
},
{
"id": "Q58",
"src": "ARCHE",
"phase": "MGT",
"q": "Mission majeure du PDP ?",
"o": [
"définir les méthodes de gestion des stocks",
"fixer les orientations à long terme",
"faire le lien entre ventes et production",
"ordonner les opérations à court terme"
],
"a": [
2
],
"p": [
672
],
"e": "Notion non détaillée dans les cours (seulement citée) : réponse et explication d'après le corrigé ARCHE.",
"hc": true,
"multi": false
},
{
"id": "Q59",
"src": "ARCHE",
"phase": "MGT",
"q": "MURA, MURI, MUDA :",
"o": [
"coût, délai, qualité",
"variabilité, pénibilité, gaspillage",
"terrain, amélioration, NVA",
"NVA, stock, gaspillage"
],
"a": [
1
],
"p": [
256,
671,
707
],
"e": "Muda = gaspillage, Mura = variabilité, Muri = excès, surcharge, pénibilité (p. 256, 671).",
"hc": false,
"multi": false
},
{
"id": "Q60",
"src": "ARCHE",
"phase": "MGT",
"q": "Le bac de bouchons d'oreille est régulièrement vide :",
"o": [
"Kaizen",
"MARP",
"DMAIC",
"6 sigma"
],
"a": [
0
],
"p": [
410
],
"e": "Problème simple, solution connue a priori, traité en une journée : Kaizen (p. 410).",
"hc": false,
"multi": false
},
{
"id": "Q61",
"src": "ARCHE",
"phase": "MGT",
"q": "Comprendre avec l'opérateur pourquoi le plan de production n'a pas été respecté 7 fois en 15 jours :",
"o": [
"5P (5 Pourquoi)",
"5M",
"QQOQCPC",
"brainstorming"
],
"a": [
0
],
"p": [
365,
366,
488
],
"e": "Les 5 Pourquoi cherchent une cause unique avec l'opérateur, sur le terrain (p. 365-366, 488).",
"hc": false,
"multi": false
},
{
"id": "Q62",
"src": "ARCHE",
"phase": "MGT",
"q": "% de matières grasses régulièrement hors spécifications, origine et solution inconnues :",
"o": [
"Kaizen",
"MARP",
"démarche 6 sigma",
"AMDEC"
],
"a": [
2
],
"p": [
410
],
"e": "Problème récurrent mesurable, origine et solution inconnues : démarche 6σ DMAIC (p. 410).",
"hc": false,
"multi": false
},
{
"id": "Q63",
"src": "ARCHE",
"phase": "MGT",
"q": "Laquelle N'EST PAS une règle de la Théorie des Contraintes ?",
"o": [
"équilibrer les flux et non les capacités",
"lot de fabrication et lot de transfert peuvent différer",
"tout gain sur un non-goulot est un gain pour le système",
"toute perte sur un goulot est une perte pour le système"
],
"a": [
2
],
"p": [
683,
684
],
"e": "En TOC, tout gain de temps sur un non-goulot est un leurre (p. 683-684). Les autres propositions sont des règles de la TOC.",
"hc": false,
"multi": false
},
{
"id": "Q64",
"src": "ARCHE",
"phase": "CTL",
"q": "Objectifs des cartes de contrôle ? (plusieurs réponses)",
"o": [
"vérifier la conformité",
"identifier des causes spéciales",
"réduire la variabilité pour supprimer le contrôle de conformité",
"permettre à l'opérateur d'identifier un dérèglage",
"montrer qu'on fait de la qualité",
"arrêter la production sur un non-conforme"
],
"a": [
1,
2,
3
],
"p": [
638,
513,
794
],
"e": "La carte sert à détecter les causes spéciales et à permettre à l'opérateur de voir un déréglage ; en réduisant la variabilité, elle permet d'alléger le contrôle de conformité (p. 638, 742, 794).",
"hc": false,
"multi": true
},
{
"id": "Q65",
"src": "ARCHE",
"phase": "ANA",
"q": "Déterminer le plus régulier de 5 trajets :",
"o": [
"test t",
"normalité",
"ANOVA",
"égalité des variances",
"Khi 2"
],
"a": [
3
],
"p": [
508,
971
],
"e": "La régularité est une question de dispersion : test d'égalité des variances (p. 508, 971).",
"hc": false,
"multi": false
},
{
"id": "Q66",
"src": "ARCHE",
"phase": "CTL",
"q": "Carte (X̄, R) : quelle affirmation est juste ?",
"o": [
"limites de tolérance = limites de contrôle idéalement",
"comparer limites de contrôle et de tolérance n'a aucun sens",
"la carte n'a d'intérêt que si la tolérance est plus petite que la dispersion",
"tolérances à ±6 écarts types"
],
"a": [
1
],
"p": [
513,
1038
],
"e": "Les limites de contrôle (variation naturelle) ne sont pas des tolérances : les comparer n'a pas de sens (p. 513).",
"hc": false,
"multi": false
},
{
"id": "Q67",
"src": "ARCHE",
"phase": "CTL",
"q": "Les limites de contrôle des moyennes (X̄, R) sont toujours plus resserrées que celles des individuelles (I, MR).",
"o": [
"Vrai",
"Faux",
"Dépend de la loi",
"Sans aucun sens"
],
"a": [
0
],
"p": [
804
],
"e": "L'écart type des moyennes vaut σ/√n : les limites de la carte X̄ sont plus serrées que celles des individuels (p. 804).",
"hc": false,
"multi": false
},
{
"id": "Q68",
"src": "ARCHE",
"phase": "MES",
"q": "Loi Normale : probabilité d'être hors de ±3 sigma ?",
"o": [
"99,9 %",
"68,26 %",
"0,27 %",
"on ne peut pas savoir"
],
"a": [
2
],
"p": [
423,
750
],
"e": "Hors ±3σ : 100 − 99,73 = 0,27 % (p. 423).",
"hc": false,
"multi": false
},
{
"id": "Q69",
"src": "ARCHE",
"phase": "MES",
"q": "Moyenne 10, écart type 2 : intervalle contenant 95 % des valeurs ?",
"o": [
"(6 ; 14)",
"(8 ; 12)",
"(4 ; 13)",
"(-∞ ; +∞)"
],
"a": [
0
],
"p": [
423
],
"e": "±2σ contient 95,44 % des valeurs : 10 ± 2 × 2 = (6 ; 14) (p. 423).",
"hc": false,
"multi": false
},
{
"id": "Q70",
"src": "ARCHE",
"phase": "MGT",
"q": "« Décoincer l'écrou » éradique le problème de façon permanente.",
"o": [
"Vrai",
"Faux"
],
"a": [
1
],
"p": [
356,
357
],
"e": "Traiter le symptôme ne supprime pas la cause : « trouver la cause avant la solution » (p. 356).",
"hc": false,
"multi": false
},
{
"id": "Q71",
"src": "ARCHE",
"phase": "MGT",
"q": "L'ANDON, c'est :",
"o": [
"suivi du planning",
"réglage rapide",
"analyse des causes",
"signalement lumineux ou sonore d'un problème"
],
"a": [
3
],
"p": [
645,
255
],
"e": "L'Andon (« lampe ») est un signal lumineux ou sonore, outil du Jidoka (p. 255, 645).",
"hc": false,
"multi": false
},
{
"id": "Q72",
"src": "ARCHE",
"phase": "IMP",
"q": "Un POKA YOKE, c'est :",
"o": [
"un système de gestion de production",
"un système anti-erreurs",
"un principe de stock zéro",
"une règle du 5S"
],
"a": [
1
],
"p": [
645,
9
],
"e": "Le Poka Yoke est un détrompeur, un système anti-erreur (contact, signalement, démarrage) (p. 9, 645).",
"hc": false,
"multi": false
},
{
"id": "Q73",
"src": "ARCHE",
"phase": "MES",
"q": "Nombre de classes d'un histogramme pour 50 valeurs ?",
"o": [
"4",
"7",
"10",
"16"
],
"a": [
1
],
"p": [
1028
],
"e": "Formulaire : nombre de classes Kt = 1 + 10 log(N)/3 ≈ 6,7 ou √N ≈ 7,1, soit 7 classes pour N = 50 (p. 1028).",
"hc": false,
"multi": false
},
{
"id": "Q74",
"src": "ARCHE",
"phase": "MGT",
"q": "Prérequis le plus important d'un projet lean ?",
"o": [
"communication visuelle",
"1 Black Belt et 10 Green Belt",
"des comportements favorisant la remise en question",
"travail standardisé",
"TRS > 90 %",
"capabilité des moyens de mesure",
"quantité économique optimisée"
],
"a": [
2
],
"p": [
670,
672
],
"e": "Un des 3 principes du Lean : remise en cause permanente (p. 670-672).",
"hc": false,
"multi": false
},
{
"id": "Q75",
"src": "ARCHE",
"phase": "MGT",
"q": "Quel est l'intrus ?",
"o": [
"DMAIC",
"SMED",
"8D",
"A3"
],
"a": [
1
],
"p": [
399,
410
],
"e": "DMAIC, 8D et A3 sont des méthodes de résolution de problèmes ; le SMED est une technique de changement rapide d'outil (p. 399, 410).",
"hc": false,
"multi": false
},
{
"id": "Q76",
"src": "ARCHE",
"phase": "MGT",
"q": "Meilleur ordre de traitement ?",
"o": [
"MURA, MUDA, MURI",
"MURI, MUDA, MURA",
"MURA, MURI, MUDA",
"MUDA, MURI, MURA",
"indifférent"
],
"a": [
2
],
"p": [
707,
671
],
"e": "Le corrigé traite d'abord la variabilité (Mura), puis la surcharge (Muri), puis les gaspillages (Muda) ; voir le schéma des 3 M (p. 707).",
"hc": false,
"multi": false
},
{
"id": "Q77",
"src": "ARCHE",
"phase": "CTL",
"q": "Plus petit déréglage qu'une carte (X̄, R) détecte très probablement ?",
"o": [
"4,5 σ",
"5,5 σ",
"1,5 σ",
"0,5 σ"
],
"a": [
2
],
"p": [
817,
818,
1034
],
"e": "D'après le corrigé, une carte X̄-R (n = 5) détecte très probablement un déréglage de 1,5σ. Nuance des cours : les courbes d'efficacité (p. 817) montrent qu'un décalage de 1σ échappe environ 77 % du temps à un point ; à 1,5σ, un point le détecte dans 63,7 % des cas (p. 818). La p. 1034 parle d'un déréglage de ±1,5σ « non détectable » pour la convention des DPMO.",
"hc": false,
"multi": false
},
{
"id": "Q78",
"src": "ARCHE",
"phase": "MGT",
"q": "Meilleure traduction d'« Entreprise Lean » ?",
"o": [
"maigre",
"au plus juste",
"agile"
],
"a": [
1
],
"p": [
633,
644
],
"e": "Les cours parlent de produire « au plus juste » (p. 633, 644). ⚠ Le corrigé ARCHE donnait « agile », un terme qui n'apparaît pas dans les cours. Le site suit les cours.",
"hc": false,
"multi": false
},
{
"id": "Q79",
"src": "ARCHE",
"phase": "IMP",
"q": "Principale finalité du 5S ?",
"o": [
"ordre et rigueur",
"montrer le sérieux",
"limiter les pertes de temps",
"travailler plus vite",
"environnement agréable"
],
"a": [
2
],
"p": [
632
],
"e": "Fiche 5S : « éliminer le temps perdu à chercher ses outils ou équipements » (p. 632).",
"hc": false,
"multi": false
},
{
"id": "Q80",
"src": "ARCHE",
"phase": "MES",
"q": "Étape du DMAIC reposant le plus sur la collecte de données ?",
"o": [
"D",
"M",
"A",
"I",
"C"
],
"a": [
1
],
"p": [
465,
466,
480
],
"e": "La phase Mesurer recueille les données sur l'existant (p. 465-466).",
"hc": false,
"multi": false
},
{
"id": "Q81",
"src": "ARCHE",
"phase": "DEF",
"q": "Étapes d'un projet 6 sigma, bien traduites :",
"o": [
"Définir Améliorer Innover Déployer Former",
"Définir Mesurer Analyser Améliorer Contrôler",
"Définir Mesurer Analyser Améliorer Maîtriser",
"Définir Analyser Arranger Ignorer Réparer"
],
"a": [
2
],
"p": [
429,
244
],
"e": "Définir, Mesurer, Analyser, Améliorer, Maîtriser (p. 429 ; NF X06-091 p. 244).",
"hc": false,
"multi": false
},
{
"id": "Q82",
"src": "ARCHE",
"phase": "MGT",
"q": "Les trois grands types de non-TRS ? (plusieurs réponses)",
"o": [
"fermeture de l'usine",
"arrêts planifiés",
"arrêts subis",
"variations de cadence (micro-arrêts)",
"non-qualité",
"stocks"
],
"a": [
2,
3,
4
],
"p": [
633,
714
],
"e": "Pertes de TRS : arrêts subis (pannes, réglages, changements), écarts de cadence et micro-arrêts, non-qualité. Les arrêts planifiés et la fermeture ne sont pas dans le temps requis (p. 633, 714).",
"hc": false,
"multi": true
},
{
"id": "Q83",
"src": "ARCHE",
"phase": "IMP",
"q": "Critères de choix des solutions ?",
"o": [
"coût et efficacité",
"délai et efficience",
"probabilité de réussite et simplicité",
"criticité et occurrence"
],
"a": [
0
],
"p": [
376,
518
],
"e": "Choix des solutions : efficacité/impact face au coût, à la faisabilité ou à l'effort (matrice p. 376 ; Effet/Faisabilité/Économie p. 518).",
"hc": false,
"multi": false
},
{
"id": "Q84",
"src": "ARCHE",
"phase": "IMP",
"q": "Avantages d'une cellule en U ? (plusieurs réponses)",
"o": [
"moins d'encours",
"moins de personnel",
"meilleure visibilité des flux",
"plus de flexibilité",
"changement de série réduit"
],
"a": [
0,
2,
3
],
"p": [
642
],
"e": "Cellule en U : moins d'en-cours, meilleure visibilité des flux, plus de flexibilité (p. 642).",
"hc": false,
"multi": true
},
{
"id": "Q85",
"src": "ARCHE",
"phase": "MES",
"q": "R & R, c'est :",
"o": [
"Répétabilité et Reproductibilité",
"un moyen d'évaluer la capabilité du moyen de mesure",
"carte aux étendues",
"Reprise et Retouches",
"Recto & Recto"
],
"a": [
0
],
"p": [
468,
469,
471
],
"e": "R&R = Répétabilité et Reproductibilité du système de mesure (p. 469-471).",
"hc": false,
"multi": false
},
{
"id": "Q86",
"src": "ARCHE",
"phase": "MGT",
"q": "De quoi dépend le stock de sécurité ? (plusieurs réponses)",
"o": [
"taux de service",
"variabilité de la demande",
"quantité économique",
"délai de livraison client",
"délai de livraison fournisseur"
],
"a": [
0,
1
],
"p": [
650
],
"e": "Notion non détaillée dans les cours (seulement citée) : réponse et explication d'après le corrigé ARCHE. ⚠ En théorie, le délai fournisseur (e) compte aussi.",
"hc": true,
"multi": true
},
{
"id": "Q87",
"src": "ARCHE",
"phase": "MGT",
"q": "Demande sur le délai d'appro : moyenne 100, écart type 40. Stock 100, sécurité nulle : taux de service ?",
"o": [
"50 %",
"97,5 %",
"99,73 %",
"100 %"
],
"a": [
0
],
"p": [
423
],
"e": "Notion non détaillée dans les cours (seulement citée) : réponse et explication d'après le corrigé ARCHE. Sans stock de sécurité, on ne couvre que la moyenne : 50 % (loi normale, p. 423).",
"hc": true,
"multi": false
},
{
"id": "Q88",
"src": "ARCHE",
"phase": "MGT",
"q": "Demande sur le délai d'appro : moyenne 100, écart type 40. Stock 100, plus 80 pièces de sécurité : taux de service ?",
"o": [
"50 %",
"97,5 %",
"99,73 %",
"100 %"
],
"a": [
1
],
"p": [
423
],
"e": "Notion non détaillée dans les cours (seulement citée) : réponse et explication d'après le corrigé ARCHE. 80 = 2σ (σ = 40) ; P(X < µ + 2σ) ≈ 97,7 %, donc 97,5 % parmi les choix (loi normale ±2σ, p. 423).",
"hc": true,
"multi": false
},
{
"id": "Q89",
"src": "ARCHE",
"phase": "MGT",
"q": "La formule de Wilson permet de calculer :",
"o": [
"la quantité économique d'un lancement",
"le stock de sécurité",
"le stock minimum",
"rien, c'est un modèle"
],
"a": [
0
],
"p": [],
"e": "Notion non détaillée dans les cours (seulement citée) : réponse et explication d'après le corrigé ARCHE. La formule de Wilson donne la quantité économique.",
"hc": true,
"multi": false
},
{
"id": "Q90",
"src": "ARCHE",
"phase": "MGT",
"q": "Objectif du modèle de Wilson ?",
"o": [
"définir la meilleure méthode de gestion des stocks",
"minimiser le stock de sécurité",
"minimiser le coût total d'un stock",
"minimiser le stock moyen"
],
"a": [
2
],
"p": [],
"e": "Notion non détaillée dans les cours (seulement citée) : réponse et explication d'après le corrigé ARCHE. Le modèle de Wilson minimise le coût total (lancement + possession).",
"hc": true,
"multi": false
},
{
"id": "Q91",
"src": "ARCHE",
"phase": "MES",
"q": "Cp = 1,33 et Cpk = 2 :",
"o": [
"50 % de non conformes",
"1 %",
"0,27 %",
"0,0006 %",
"ça n'arrive jamais"
],
"a": [
4
],
"p": [
788
],
"e": "Cpk = min(TS − X̄ ; X̄ − TI)/3σ ≤ Cp = IT/6σ : Cpk > Cp est impossible (p. 788).",
"hc": false,
"multi": false
},
{
"id": "Q92",
"src": "ARCHE",
"phase": "MES",
"q": "Cp = Cpk = 1 :",
"o": [
"50 % de non conformes",
"1 %",
"0,27 %",
"0,0006 %",
"ça n'arrive jamais"
],
"a": [
2
],
"p": [
788,
789,
423
],
"e": "Cp = Cpk = 1 : procédé centré, tolérances à ±3σ, donc 0,27 % hors tolérance (p. 423, 789).",
"hc": false,
"multi": false
},
{
"id": "Q93",
"src": "ARCHE",
"phase": "MES",
"q": "Si Cp = Cpk, la distribution est :",
"o": [
"centrée entre les tolérances",
"décalée vers la tolérance supérieure",
"capable",
"ça n'arrive jamais"
],
"a": [
0
],
"p": [
788
],
"e": "Cp = Cpk quand la moyenne est au milieu des tolérances (p. 788).",
"hc": false,
"multi": false
},
{
"id": "Q94",
"src": "ARCHE",
"phase": "MES",
"q": "233 DPMO correspondent à :",
"o": [
"z=6",
"z=5",
"z=4",
"indéductible"
],
"a": [
1
],
"p": [
427,
1041
],
"e": "Table z → DPMO : z = 5 correspond à 233 DPMO (p. 427, 1041).",
"hc": false,
"multi": false
},
{
"id": "Q95",
"src": "ARCHE",
"phase": "MGT",
"q": "5 postes en série, temps moyen 6 min chacun. Temps moyen entre deux produits ?",
"o": [
"égal à 6 min",
"inférieur",
"supérieur",
"formule exponentielle"
],
"a": [
2
],
"p": [
12,
723
],
"e": "Explication d'après le corrigé : avec de la variabilité, les postes en série s'attendent mutuellement, donc le temps moyen entre deux produits dépasse 6 min (voir attentes et loi de Little, p. 12, 723).",
"hc": false,
"multi": false
},
{
"id": "Q96",
"src": "ARCHE",
"phase": "MES",
"q": "Stratification : écart de résultats au bac entre deux lycées d'une ville. Facteur à utiliser ?",
"o": [
"date de l'examen",
"centre d'examen",
"effectifs des classes de terminale",
"aucun"
],
"a": [
2
],
"p": [
884,
58
],
"e": "Stratifier, c'est séparer les données selon un facteur pouvant expliquer l'écart (p. 884). Le corrigé retient les effectifs des classes.",
"hc": false,
"multi": false
},
{
"id": "Q97",
"src": "ARCHE",
"phase": "CTL",
"q": "(Figure : carte X̄-R, 25 échantillons, le point 8 sous la limite inférieure des moyennes) Quel élément fondamental manque ?",
"o": [
"limites de tolérance",
"limites de contrôle",
"journal de bord",
"détail des calculs",
"capabilités"
],
"a": [
2
],
"p": [
1038
],
"e": "Les règles de pilotage demandent toujours de « renseigner le journal du procédé » (p. 1038).",
"hc": false,
"multi": false
},
{
"id": "Q98",
"src": "ARCHE",
"phase": "CTL",
"q": "Recalculer les limites pour les échantillons 26 à 50 à partir des échantillons :",
"o": [
"1 à 25",
"1 à 25 sauf 2, 3, 5, 8, 9, 19, 21",
"1 à 9",
"10 à 25"
],
"a": [
3
],
"p": [
822,
1038
],
"e": "Explication d'après le corrigé : dès l'échantillon 8, la proportion de rebuts chute nettement (beaucoup de points sous la LCI). C'est une cause spéciale favorable, à conserver (p. 822). Le procédé a changé de niveau : on recalcule les limites sur la période stable qui suit, les échantillons 10 à 25.",
"hc": false,
"multi": false,
"img": "img/figures/q98.png"
},
{
"id": "Q99",
"src": "ARCHE",
"phase": "CTL",
"q": "Carte (X̄, R) : un point des moyennes hors limites signifie :",
"o": [
"des pièces non conformes",
"processus déréglé, à régler",
"limites à recalculer",
"processus non capable"
],
"a": [
1
],
"p": [
1038,
794
],
"e": "Un point hors limites sur la carte des moyennes signifie un déréglage : il faut régler (p. 794, 1038).",
"hc": false,
"multi": false
},
{
"id": "Q100",
"src": "ARCHE",
"phase": "DEF",
"q": "Un Black Belt est :",
"o": [
"chef de projet 6 sigma à temps plein",
"à temps partiel",
"participant",
"sponsor"
],
"a": [
0
],
"p": [
435,
546
],
"e": "Le Black Belt est un chef de projet dédié à 100 % (p. 435, 546).",
"hc": false,
"multi": false
},
{
"id": "Q101",
"src": "ARCHE",
"phase": "DEF",
"q": "Un Green Belt est :",
"o": [
"chef de projet 6 sigma à temps plein",
"à temps partiel",
"participant",
"sponsor"
],
"a": [
1
],
"p": [
435,
546
],
"e": "Le Green Belt est chef de projet à temps partiel sur des projets simples (p. 546).",
"hc": false,
"multi": false
},
{
"id": "Q102",
"src": "ARCHE",
"phase": "MES",
"q": "Ppk ou Cpk = 1,33 indique que :",
"o": [
"processus non capable",
"la tolérance la plus proche d'une limite de contrôle est à 1 écart type",
"à 2 écarts types",
"3,4 % de défectueux"
],
"a": [
1
],
"p": [
789,
798,
1033
],
"e": "Cpk = 1,33 : tolérance la plus proche à 4σ de la moyenne ; limite de contrôle à 3σ, donc 1σ d'écart (p. 789, 798).",
"hc": false,
"multi": false
},
{
"id": "Q103",
"src": "ARCHE",
"phase": "MGT",
"q": "Un MUDA, c'est... (plusieurs réponses)",
"o": [
"un gaspillage",
"une prise de karaté",
"une sorte de kanban",
"une non-valeur ajoutée",
"un dysfonctionnement",
"n'existe pas"
],
"a": [
0,
3
],
"p": [
631,
256
],
"e": "Muda = gaspillage = non-valeur ajoutée (p. 256, 631).",
"hc": false,
"multi": true
},
{
"id": "Q104",
"src": "ARCHE",
"phase": "MES",
"q": "Un processus à 6 sigma produit :",
"o": [
"0 ppm",
"1,33 ppm",
"3,4 ppm",
"6 ppm",
"0,27 %"
],
"a": [
2
],
"p": [
35,
427,
535
],
"e": "6σ = 3,4 ppm (DPMO), avec un décalage de 1,5σ (p. 35, 427, 534-535).",
"hc": false,
"multi": false
},
{
"id": "Q105",
"src": "ARCHE",
"phase": "MES",
"q": "Écart type conduite 1,5 h, douanes 4 h. Écart type du délai total ?",
"o": [
"4,27 h",
"5,5 h",
"18,25 h",
"6 h"
],
"a": [
0
],
"p": [],
"e": "Les variances s'additionnent : √(1,5² + 4²) = √18,25 = 4,27 h (calcul du corrigé).",
"hc": false,
"multi": false
},
{
"id": "Q106",
"src": "ARCHE",
"phase": "ANA",
"q": "(Figure : Khi deux, réclamations sur 4 sites, p = 0,009) Conclusion ?",
"o": [
"pas de différence",
"au moins un site a significativement plus de réclamations",
"tous les sites diffèrent",
"on ne peut pas conclure",
"mauvais test"
],
"a": [
1
],
"p": [
972,
976
],
"e": "Khi 2, p = 0,009 < 0,05 : on rejette H0, au moins un site diffère (p. 972-976).",
"hc": false,
"multi": false
},
{
"id": "Q107",
"src": "ARCHE",
"phase": "MES",
"q": "Étude R&R : 90 pièces, 3 opérateurs, 3 mesures, %R&R = 9,2 %.",
"o": [
"échantillon insuffisant",
"répétitions insuffisantes",
"opérateurs insuffisants",
"moyen non capable",
"moyen capable, on peut mesurer"
],
"a": [
4
],
"p": [
471,
910
],
"e": "%R&R < 10 % : système de mesure acceptable (p. 471, 910).",
"hc": false,
"multi": false
},
{
"id": "Q108",
"src": "ARCHE",
"phase": "MES",
"q": "Une pièce mesurée plusieurs fois par différents opérateurs vérifie la :",
"o": [
"reproductibilité",
"répétabilité",
"justesse",
"linéarité"
],
"a": [
0
],
"p": [
469,
906
],
"e": "Plusieurs opérateurs : reproductibilité (p. 469).",
"hc": false,
"multi": true
},
{
"id": "Q109",
"src": "ARCHE",
"phase": "MES",
"q": "Une pièce mesurée plusieurs fois par le même opérateur vérifie la :",
"o": [
"reproductibilité",
"répétabilité",
"justesse",
"linéarité"
],
"a": [
1
],
"p": [
469,
906
],
"e": "Même opérateur : répétabilité (p. 469).",
"hc": false,
"multi": true
},
{
"id": "Q110",
"src": "ARCHE",
"phase": "MES",
"q": "La variable « catégorie » de pommes (petit, moyen, gros, hors gabarit) est :",
"o": [
"continue",
"discrète",
"stratifiée",
"normale",
"binomiale"
],
"a": [
1
],
"p": [
63,
949
],
"e": "Des catégories ordonnées forment une variable discrète (ordinale) (p. 63, 949).",
"hc": false,
"multi": false
},
{
"id": "Q111",
"src": "ARCHE",
"phase": "ANA",
"q": "Poids = -2,56 × Température + 20,3, R² = 10 %, 50 mesures :",
"o": [
"poids plus faible si température basse",
"relation linéaire",
"corrélation forte",
"pas de corrélation",
"on ne peut pas conclure"
],
"a": [
4
],
"p": [
978,
979,
511
],
"e": "R² = 10 % : le modèle n'explique presque rien et la p-value n'est pas donnée, donc on ne peut pas conclure (p. 979).",
"hc": false,
"multi": false
},
{
"id": "N1",
"src": "AJOUT",
"phase": "DEF",
"q": "Que contient la charte d'un projet 6σ ? (plusieurs réponses)",
"o": [
"La description du problème",
"La solution retenue",
"L'équipe projet",
"Les indicateurs et les objectifs",
"Le périmètre"
],
"a": [
0,
2,
3,
4
],
"p": [
456,
457,
463
],
"e": "La charte a 7 cases : problème, indicateurs et objectifs, valorisation gains/coûts, périmètre, équipe, risques, planning. Pas de solution : en 6σ elle est inconnue a priori (p. 456-463).",
"hc": false,
"multi": true
},
{
"id": "N2",
"src": "AJOUT",
"phase": "DEF",
"q": "Lequel N'EST PAS un livrable de la phase Définir ?",
"o": [
"La description haut niveau du processus",
"La charte du projet",
"Les causes racines validées",
"La synthèse de la voix du client et des parties prenantes"
],
"a": [
2
],
"p": [
443,
433
],
"e": "Les 3 livrables de Définir sont la charte, la description haut niveau et la synthèse VOC. Les causes racines validées sont le livrable d'Analyser (p. 433, 443).",
"hc": false,
"multi": false
},
{
"id": "N3",
"src": "AJOUT",
"phase": "DEF",
"q": "SIPOC signifie :",
"o": [
"Suppliers, Inputs, Process, Outputs, Customers",
"Strategy, Indicators, Process, Objectives, Control",
"Suppliers, Indicators, Problem, Outputs, Costs",
"Standard, Inputs, Pilot, Outputs, Customers"
],
"a": [
0
],
"p": [
451,
59
],
"e": "SIPOC : Fournisseurs, Entrées, Processus, Sorties, Clients (p. 451).",
"hc": false,
"multi": false
},
{
"id": "N4",
"src": "AJOUT",
"phase": "DEF",
"q": "Selon le modèle de Kano, une attente « obligatoire » (« devrait être ») bien satisfaite provoque :",
"o": [
"L'indifférence du client",
"L'insatisfaction du client",
"Une satisfaction proportionnelle",
"L'enthousiasme du client"
],
"a": [
0
],
"p": [
448,
449
],
"e": "Attente obligatoire : faible ou absente → insatisfaction ; bien satisfaite → indifférence (p. 448).",
"hc": false,
"multi": false
},
{
"id": "N5",
"src": "AJOUT",
"phase": "DEF",
"q": "Quels critères utilise la matrice d'analyse des parties prenantes ? (plusieurs réponses)",
"o": [
"L'engagement",
"Le pouvoir",
"L'ancienneté",
"L'intérêt"
],
"a": [
0,
1,
3
],
"p": [
445
],
"e": "Matrice des parties prenantes : Pouvoir (1 à 5), Intérêt (−5 à +5), Engagement (0 à 5) (p. 445).",
"hc": false,
"multi": true
},
{
"id": "N6",
"src": "AJOUT",
"phase": "DEF",
"q": "L'outil « Dedans / Dehors » sert à :",
"o": [
"Classer les causes par famille",
"Définir les frontières du projet",
"Choisir entre plusieurs solutions",
"Mesurer la capabilité"
],
"a": [
1
],
"p": [
454
],
"e": "Dedans/Dehors fixe la frontière, le périmètre de l'étude (p. 454).",
"hc": false,
"multi": false
},
{
"id": "N7",
"src": "AJOUT",
"phase": "DEF",
"q": "Critères de sélection d'un projet 6σ (plusieurs réponses) :",
"o": [
"Pas de solution connue a priori",
"Une solution déjà validée par la direction",
"Des données quantifiées disponibles",
"Un lien avec la stratégie de l'entreprise"
],
"a": [
0,
2,
3
],
"p": [
436
],
"e": "Parmi les 7 critères : problème connu, SMART, pas de solution a priori, lien avec la stratégie, outils 6σ applicables, données quantifiées (p. 436).",
"hc": false,
"multi": true
},
{
"id": "N8",
"src": "AJOUT",
"phase": "DEF",
"q": "Les 3 critères de performance d'un projet 6σ sont (plusieurs réponses) :",
"o": [
"Les gains financiers",
"Le bénéfice pour le client",
"Le nombre d'outils statistiques utilisés",
"L'amélioration de la sortie Y"
],
"a": [
0,
1,
3
],
"p": [
437
],
"e": "Bénéfice client, gains financiers, amélioration de Y (p. 437).",
"hc": false,
"multi": true
},
{
"id": "N9",
"src": "AJOUT",
"phase": "DEF",
"q": "Dans une matrice RACI, le « I » désigne la personne :",
"o": [
"Informée",
"Impliquée dans la réalisation",
"Initiatrice du projet",
"Indépendante du projet"
],
"a": [
0
],
"p": [
57,
463
],
"e": "R réalise, A approuve (autorité), C est consulté, I est informé (exemple p. 463 : le DG est « I »).",
"hc": false,
"multi": false
},
{
"id": "N10",
"src": "AJOUT",
"phase": "DEF",
"q": "Selon la norme NF X06-091, un Green Belt Lean Six Sigma doit savoir :",
"o": [
"Conduire des projets complexes multisites",
"Conduire un projet simple et animer un atelier simple",
"Définir la stratégie de déploiement",
"Former et certifier les Black Belts"
],
"a": [
1
],
"p": [
253,
244
],
"e": "GB : conduire un projet simple et animer un atelier simple. Le BB conduit les projets complexes (p. 253).",
"hc": false,
"multi": false
},
{
"id": "N11",
"src": "AJOUT",
"phase": "MES",
"q": "Méthode de Charbonneau : le moyen de mesure est jugé capable si :",
"o": [
"Cmc > 1,33",
"Cmc > 2",
"Cmc > 1",
"Cmc > 4"
],
"a": [
3
],
"p": [
401,
479,
482
],
"e": "Cmc = (TS − TI) / (6 σmesure) ; capable si Cmc > 4 (p. 401, 479). En dessous de 3, il faut améliorer (p. 482).",
"hc": false,
"multi": false
},
{
"id": "N12",
"src": "AJOUT",
"phase": "MES",
"q": "Une étude R&R donne %R&R = 25 %. Le système de mesure est :",
"o": [
"Acceptable selon l'application et les coûts",
"Inacceptable dans tous les cas",
"Excellent",
"Impossible à juger"
],
"a": [
0
],
"p": [
471,
910
],
"e": "%R&R entre 20 et 30 % : acceptable selon l'application et les coûts (p. 471, 910). Minitab classe 10-30 % en « limite » (p. 911).",
"hc": false,
"multi": false
},
{
"id": "N13",
"src": "AJOUT",
"phase": "MES",
"q": "Tolérance 10 ± 0,3 et σ = 0,05. Que vaut Cp ?",
"o": [
"1,33",
"2",
"1",
"6"
],
"a": [
1
],
"p": [
788
],
"e": "Cp = IT / 6σ = 0,6 / 0,3 = 2 (p. 788).",
"hc": false,
"multi": false
},
{
"id": "N14",
"src": "AJOUT",
"phase": "MES",
"q": "TI = 9,7, TS = 10,3, moyenne 10,1 et σ = 0,05. Que vaut Cpk ?",
"o": [
"1,33",
"2,67",
"2",
"0,67"
],
"a": [
0
],
"p": [
788
],
"e": "Cpk = min(TS − X̄ ; X̄ − TI) / 3σ = min(0,2 ; 0,4) / 0,15 = 1,33 (p. 788).",
"hc": false,
"multi": false
},
{
"id": "N15",
"src": "AJOUT",
"phase": "MES",
"q": "Pp et Ppk se calculent avec :",
"o": [
"L'étendue maximale",
"Les tolérances seules",
"L'écart type court terme",
"L'écart type global (long terme)"
],
"a": [
3
],
"p": [
788,
1033
],
"e": "Cp et Cpk utilisent la dispersion court terme ; Pp et Ppk la dispersion globale, long terme (p. 788). ⚠ Le formulaire (p. 1033) calcule Cp avec la dispersion globale et précise que Cp est « parfois nommé Pp » : vérifiez toujours quel σ est donné.",
"hc": false,
"multi": false
},
{
"id": "N16",
"src": "AJOUT",
"phase": "MES",
"q": "Moyenne 50, σ = 2, TI = 44, TS = 60. Que vaut le z du processus ?",
"o": [
"4",
"8",
"3",
"5"
],
"a": [
2
],
"p": [
532,
426
],
"e": "z = min((TS − X̄)/σ ; (X̄ − TI)/σ) = min(5 ; 3) = 3, la tolérance la plus proche (p. 532).",
"hc": false,
"multi": false
},
{
"id": "N17",
"src": "AJOUT",
"phase": "MES",
"q": "La variabilité observée sur un procédé provient :",
"o": [
"Du système de mesure seul",
"Uniquement des opérateurs",
"Du procédé seul",
"Du procédé et du système de mesure"
],
"a": [
3
],
"p": [
468,
470
],
"e": "Variabilité perçue = variabilité du processus + variabilité des moyens de mesure (p. 468-470).",
"hc": false,
"multi": false
},
{
"id": "N18",
"src": "AJOUT",
"phase": "MES",
"q": "Pour un essai destructif, l'étude R&R est de type :",
"o": [
"Impossible",
"Aux attributs uniquement",
"Croisé",
"Emboîté"
],
"a": [
3
],
"p": [
474
],
"e": "Essai destructif : R&R emboîtée ; sinon croisée, de préférence par l'ANOVA (p. 474).",
"hc": false,
"multi": false
},
{
"id": "N19",
"src": "AJOUT",
"phase": "ANA",
"q": "Boîte à moustaches avec Q1 = 10 et Q3 = 14. Une valeur de 21 est :",
"o": [
"Une valeur aberrante",
"La médiane",
"Dans la moustache supérieure",
"Impossible à classer"
],
"a": [
0
],
"p": [
501,
965
],
"e": "La moustache s'arrête à Q3 + 1,5 × (Q3 − Q1) = 14 + 6 = 20 ; au-delà, la valeur est aberrante (*) (p. 501).",
"hc": false,
"multi": false
},
{
"id": "N20",
"src": "AJOUT",
"phase": "ANA",
"q": "Y continu et X continu : quel outil utiliser ?",
"o": [
"Test t",
"ANOVA",
"Régression",
"Khi 2"
],
"a": [
2
],
"p": [
508,
966
],
"e": "Y continu, X continu : régression (p. 508, 966).",
"hc": false,
"multi": false
},
{
"id": "N21",
"src": "AJOUT",
"phase": "ANA",
"q": "Test du Khi 2 d'indépendance sur un tableau à 3 lignes et 4 colonnes : nombre de degrés de liberté ?",
"o": [
"12",
"6",
"5",
"7"
],
"a": [
1
],
"p": [
975
],
"e": "ddl = (r − 1)(c − 1) = 2 × 3 = 6 (p. 975).",
"hc": false,
"multi": false
},
{
"id": "N22",
"src": "AJOUT",
"phase": "ANA",
"q": "Test de normalité d'Anderson-Darling : p = 0,02 (α = 5 %). Conclusion ?",
"o": [
"Il faut faire un test t",
"L'échantillon est trop petit",
"On rejette la normalité",
"Les données sont normales"
],
"a": [
2
],
"p": [
883,
954
],
"e": "Le test de normalité est un test de non-normalité : p < 0,05 → on rejette H0, la distribution n'est pas normale (« p bas → Ha », p. 883, 954).",
"hc": false,
"multi": false
},
{
"id": "N23",
"src": "AJOUT",
"phase": "IMP",
"q": "Que fait-on en phase Améliorer ? (plusieurs réponses)",
"o": [
"Analyser les risques de la solution (AMDEC)",
"Générer des solutions",
"Valider par un pilote ou des essais de confirmation",
"Rédiger la charte du projet"
],
"a": [
0,
1,
2
],
"p": [
517,
518,
432
],
"e": "Améliorer : imaginer des solutions, expérimenter, analyser les risques (AMDEC), planifier, valider par un pilote (p. 432, 517-518).",
"hc": false,
"multi": true
},
{
"id": "N24",
"src": "AJOUT",
"phase": "IMP",
"q": "Lors d'un brainstorming, quelle consigne est contraire aux règles ?",
"o": [
"Évaluer chaque idée dès qu'elle est émise",
"Interdiction de critiquer",
"Pas d'autocensure",
"Toutes les idées sont bonnes"
],
"a": [
0
],
"p": [
361
],
"e": "Règles : interdiction de critiquer, pas d'autocensure, toutes les idées sont bonnes. On trie seulement une fois la production terminée (p. 361).",
"hc": false,
"multi": false
},
{
"id": "N25",
"src": "AJOUT",
"phase": "IMP",
"q": "AMDEC : fréquence 4, gravité 5, détection 3. Que vaut l'IPR (la criticité) ?",
"o": [
"20",
"60",
"4",
"12"
],
"a": [
1
],
"p": [
292,
639
],
"e": "IPR = F × G × D = 4 × 5 × 3 = 60 (p. 292).",
"hc": false,
"multi": false
},
{
"id": "N26",
"src": "AJOUT",
"phase": "IMP",
"q": "Pour réduire la criticité d'un mode de défaillance, on peut agir sur (plusieurs réponses) :",
"o": [
"Le seuil de criticité retenu",
"La détection",
"La gravité",
"La fréquence"
],
"a": [
1,
2,
3
],
"p": [
300
],
"e": "On réduit la criticité en agissant sur G, F ou D (p. 300). Relever le seuil ne réduit pas le risque.",
"hc": false,
"multi": true
},
{
"id": "N27",
"src": "AJOUT",
"phase": "IMP",
"q": "En AMDEC, une note de non-détection élevée signifie que :",
"o": [
"La défaillance risque d'atteindre l'utilisateur sans être détectée",
"La défaillance est très fréquente",
"La défaillance est très grave",
"La défaillance est facilement détectée"
],
"a": [
0
],
"p": [
291
],
"e": "La note est forte si la défaillance n'est pas détectée et risque d'atteindre l'utilisateur (p. 291).",
"hc": false,
"multi": false
},
{
"id": "N28",
"src": "AJOUT",
"phase": "IMP",
"q": "Les trois types d'AMDEC (plusieurs réponses) :",
"o": [
"AMDEC fournisseur",
"AMDEC produit",
"AMDEC moyen de production",
"AMDEC processus"
],
"a": [
1,
2,
3
],
"p": [
271
],
"e": "Produit (« concevoir bien du 1er coup »), processus (« fabriquer bien du 1er coup »), moyen de production (sécurité, disponibilité) (p. 271).",
"hc": false,
"multi": true
},
{
"id": "N29",
"src": "AJOUT",
"phase": "IMP",
"q": "Fiche outil plan d'expériences : les 3 types d'exploitation sont (plusieurs réponses) :",
"o": [
"Capabilité",
"Optimisation",
"Vérification",
"Filtrage"
],
"a": [
1,
2,
3
],
"p": [
644,
92
],
"e": "Filtrage (paramètres critiques), optimisation (affiner les niveaux), vérification (confirmer). On finit par un essai de confirmation (p. 644).",
"hc": false,
"multi": true
},
{
"id": "N30",
"src": "AJOUT",
"phase": "IMP",
"q": "La matrice de Pugh sert à :",
"o": [
"Calculer la capabilité",
"Mesurer la satisfaction client",
"Classer les causes en 6M",
"Sélectionner les meilleures solutions par tri croisé"
],
"a": [
3
],
"p": [
93,
39
],
"e": "La matrice de Pugh sert à synthétiser et sélectionner des solutions par tri croisé (p. 93).",
"hc": false,
"multi": false
},
{
"id": "N31",
"src": "AJOUT",
"phase": "IMP",
"q": "Dans un vote pondéré par critères, les notes utilisées sont souvent :",
"o": [
"La criticité AMDEC",
"1, 3, 9 (ou 1 à 9), avec des poids par critère",
"Le nombre de voix brut, sans critère",
"Uniquement 0 ou 1"
],
"a": [
1
],
"p": [
375
],
"e": "Vote pondéré par critères : notes de 1 à 9 ou 1, 3, 9, multipliées par le poids de chaque critère (p. 375).",
"hc": false,
"multi": false
},
{
"id": "N32",
"src": "AJOUT",
"phase": "IMP",
"q": "En SMED, une opération externe se réalise :",
"o": [
"Machine arrêtée",
"Hors de l'atelier uniquement",
"Pendant la maintenance",
"Machine en marche"
],
"a": [
3
],
"p": [
636,
27
],
"e": "Interne = machine arrêtée ; externe = machine en marche. On convertit l'interne en externe (p. 27, 636).",
"hc": false,
"multi": false
},
{
"id": "N33",
"src": "AJOUT",
"phase": "IMP",
"q": "Dans le 5S, Seiri correspond à :",
"o": [
"Ranger",
"Standardiser",
"Nettoyer et inspecter",
"Trier et débarrasser l'inutile"
],
"a": [
3
],
"p": [
261,
255
],
"e": "Seiri = trier/débarrasser, Seiton = ranger, Seiso = nettoyer, Seiketsu = standardiser, Shitsuke = rigueur (p. 255, 261).",
"hc": false,
"multi": false
},
{
"id": "N34",
"src": "AJOUT",
"phase": "IMP",
"q": "Livrable typique de la phase Améliorer :",
"o": [
"La charte du projet",
"Le plan de collecte des données",
"Un chantier pilote",
"L'étude R&R"
],
"a": [
2
],
"p": [
543,
432
],
"e": "Améliorer : réalisation d'un chantier pilote et validation (p. 432, 543).",
"hc": false,
"multi": false
},
{
"id": "N35",
"src": "AJOUT",
"phase": "CTL",
"q": "Règles de pilotage d'une carte X̄-R : plus de 7 points consécutifs du même côté de la moyenne. Que faire ?",
"o": [
"Recalculer les limites",
"Arrêter la production",
"Régler le procédé",
"Rien, c'est le hasard"
],
"a": [
2
],
"p": [
1038
],
"e": "Plus de 7 points consécutifs du même côté ou en tendance : régler (p. 1038).",
"hc": false,
"multi": false
},
{
"id": "N36",
"src": "AJOUT",
"phase": "CTL",
"q": "Quelle carte pour suivre une proportion de non-conformes avec des échantillons de taille variable ?",
"o": [
"c",
"p",
"X̄-R",
"np"
],
"a": [
1
],
"p": [
792,
827
],
"e": "p = proportion de NC, taille variable ; np = nombre de NC, taille constante ; c = nombre de non-conformités (p. 792).",
"hc": false,
"multi": false
},
{
"id": "N37",
"src": "AJOUT",
"phase": "CTL",
"q": "Carte X̄-R avec n = 5 (A2 = 0,577), X̿ = 20 et R̄ = 2. Quelles sont les limites de la carte des moyennes ?",
"o": [
"(19,42 ; 20,58)",
"(17,7 ; 22,3)",
"(14 ; 26)",
"(18,85 ; 21,15)"
],
"a": [
3
],
"p": [
808
],
"e": "LSC/LIC = X̿ ± A2 × R̄ = 20 ± 1,154 (p. 808).",
"hc": false,
"multi": false
},
{
"id": "N38",
"src": "AJOUT",
"phase": "CTL",
"q": "Maîtriser (dernière phase du DMAIC) regroupe :",
"o": [
"Contrôler et standardiser",
"Innover et tester",
"Mesurer et analyser",
"Former et licencier"
],
"a": [
0
],
"p": [
520,
521
],
"e": "Maîtriser = contrôler (MSP sur les points critiques) + standardiser (cliquets anti-retour) (p. 520).",
"hc": false,
"multi": false
},
{
"id": "N39",
"src": "AJOUT",
"phase": "MGT",
"q": "Lequel N'EST PAS un des 5 principes clés du Lean ?",
"o": [
"Identifier la valeur ajoutée client",
"Identifier et réduire les non-valeurs ajoutées",
"Impliquer tous les collaborateurs",
"Tendre les flux",
"Maximiser le taux de charge de chaque machine"
],
"a": [
4
],
"p": [
3
],
"e": "Les 5 principes : identifier la VA client, réduire la NVA, tendre les flux, impliquer tous les collaborateurs, admettre que l'amélioration est infinie (p. 3).",
"hc": false,
"multi": false
},
{
"id": "N40",
"src": "AJOUT",
"phase": "MGT",
"q": "Selon les anti-sèches, l'objectif du Six Sigma est surtout de :",
"o": [
"Supprimer les stocks",
"Réduire la variabilité du processus",
"Augmenter la cadence",
"Réduire le temps de traversée"
],
"a": [
1
],
"p": [
3
],
"e": "Le Lean réduit les gaspillages dans les flux ; le Six Sigma est un outil « chirurgical » qui réduit la variabilité grâce aux statistiques (p. 3).",
"hc": false,
"multi": false
},
{
"id": "N41",
"src": "AJOUT",
"phase": "MGT",
"q": "L'acronyme DAMNESS désigne :",
"o": [
"Les gaspillages (mudas)",
"Les 6M d'Ishikawa",
"Les phases du DMAIC",
"Les étapes du 5S"
],
"a": [
0
],
"p": [
4
],
"e": "DAMNESS = Déplacements inutiles, Attentes, Mouvements inutiles, Non-qualité, En-cours en excès, Surproduction, Surprocessing (p. 4).",
"hc": false,
"multi": false
},
{
"id": "N42",
"src": "AJOUT",
"phase": "MGT",
"q": "Le client demande 12 drones par période de 60 s. Que vaut le takt time ?",
"o": [
"60 s",
"5 s",
"12 s",
"0,2 s"
],
"a": [
1
],
"p": [
26,
8
],
"e": "Takt time = temps disponible / demande = 60 / 12 = 5 s par produit (p. 26).",
"hc": false,
"multi": false
},
{
"id": "N43",
"src": "AJOUT",
"phase": "MGT",
"q": "Équilibrage de ligne : somme des temps de cycle 18 s, takt time 5 s. Avec la marge de 30 % du cours, combien de postes faut-il prévoir ?",
"o": [
"2 postes",
"Environ 4,7, donc 5 postes",
"18 postes",
"3,6 postes"
],
"a": [
1
],
"p": [
26
],
"e": "(18 s + 30 %) = 23,4 s ; 23,4 / 5 ≈ 4,7 postes, puis on ajuste à ±20 % (p. 26).",
"hc": false,
"multi": false
},
{
"id": "N44",
"src": "AJOUT",
"phase": "MGT",
"q": "16 000 pièces par mois, 2 équipes de 8 h, 20 jours. Que vaut le takt time ?",
"o": [
"0,83 min",
"2,4 min",
"1,2 min",
"12 min"
],
"a": [
2
],
"p": [
711
],
"e": "Temps d'ouverture = 20 × 16 h = 19 200 min ; 19 200 / 16 000 = 1,2 min (p. 711).",
"hc": false,
"multi": false
},
{
"id": "N45",
"src": "AJOUT",
"phase": "MGT",
"q": "Temps de cycle optimal 30 s par pièce, 80 pièces bonnes par heure. Que vaut le TRS ?",
"o": [
"80 %",
"30 %",
"≈ 50 %",
"≈ 66 %"
],
"a": [
3
],
"p": [
713
],
"e": "TRS = 80 × 30 s / 3 600 s = 2 400 / 3 600 ≈ 66 % (p. 713).",
"hc": false,
"multi": false
},
{
"id": "N46",
"src": "AJOUT",
"phase": "MGT",
"q": "Selon la TPM, le TRS se calcule comme :",
"o": [
"Pièces bonnes / pièces produites",
"Disponibilité + performance + qualité",
"Temps d'ouverture / temps total",
"Disponibilité × performance × qualité"
],
"a": [
3
],
"p": [
715
],
"e": "TRS (TPM) = taux de disponibilité × taux de performance × taux de qualité (p. 715). Exemple d'objectif chez un équipementier auto : 85 %.",
"hc": false,
"multi": false
},
{
"id": "N47",
"src": "AJOUT",
"phase": "MGT",
"q": "NF E 60-182 : la pause, le nettoyage et la maintenance préventive font partie :",
"o": [
"Du temps utile",
"Du temps requis",
"Du temps d'ouverture, mais pas du temps requis",
"Du temps de fonctionnement"
],
"a": [
2
],
"p": [
714
],
"e": "Le temps d'ouverture inclut les arrêts de désengagement (nettoyage, pause, préventif…). Le temps requis ne garde que les périodes où l'on veut produire, avec les arrêts subis : pannes, changements de série, réglages (p. 714).",
"hc": false,
"multi": false
},
{
"id": "N48",
"src": "AJOUT",
"phase": "MGT",
"q": "Rituels d'animation : la boucle « terrain », une par équipe, s'appelle :",
"o": [
"Le comité de direction",
"L'AIC (animation à intervalle court)",
"Le Gemba walk",
"La revue de direction"
],
"a": [
1
],
"p": [
16,
17
],
"e": "Boucle terrain = AIC (quotidienne, par équipe) ; boucle fonctions support = rituel 2 ; comité de direction (hebdomadaire) = rituel 3 (p. 16).",
"hc": false,
"multi": false
},
{
"id": "N49",
"src": "AJOUT",
"phase": "MGT",
"q": "Une réunion inefficace (pas de décision, pas d'action) est classée dans quel muda ?",
"o": [
"Sur-processus",
"Surstock",
"Défauts",
"Transport"
],
"a": [
0
],
"p": [
15
],
"e": "Les réunions inefficaces sont un gaspillage de type sur-processus (p. 15).",
"hc": false,
"multi": false
},
{
"id": "N50",
"src": "AJOUT",
"phase": "MGT",
"q": "Laquelle fait partie des 10 règles du Kaizen ?",
"o": [
"Investir d'abord dans de nouveaux équipements",
"Ne pas chercher la perfection : gagner 40 à 60 % dès maintenant",
"Rechercher le responsable de l'erreur",
"Attendre l'idée géniale d'un expert"
],
"a": [
1
],
"p": [
15
],
"e": "Règles du Kaizen : s'attaquer aux processus, jamais aux personnes ; 40-60 % tout de suite ; utiliser l'intelligence plutôt que le portefeuille ; les idées de 10 personnes… (p. 15).",
"hc": false,
"multi": false
},
{
"id": "N51",
"src": "AJOUT",
"phase": "MGT",
"q": "Fréquence d'approvisionnement 1 h, consommation maximale 100 pièces par heure. Stock du supermarché selon la formule du cours ?",
"o": [
"100 pièces",
"50 pièces",
"200 pièces",
"400 pièces"
],
"a": [
2
],
"p": [
28
],
"e": "Stock du supermarché = (2 × fréquence d'appro) × consommation max = 2 × 1 h × 100 = 200 pièces (p. 28).",
"hc": false,
"multi": false
},
{
"id": "N52",
"src": "AJOUT",
"phase": "MGT",
"q": "Dans un système Kanban, l'indice vert correspond :",
"o": [
"Au stock de sécurité",
"Au délai de réaction",
"À la consommation journalière",
"Au lot de fabrication"
],
"a": [
3
],
"p": [
664
],
"e": "Indice rouge : kanbans revenus au planning pendant le délai de réaction ; indice vert : lot de fabrication (p. 664).",
"hc": false,
"multi": false
},
{
"id": "N53",
"src": "AJOUT",
"phase": "MGT",
"q": "En théorie des contraintes, le Throughput (T) est :",
"o": [
"La valeur des produits finis en stock",
"Revenu des ventes − coûts variables",
"Le temps de cycle du goulot",
"La production totale de l'usine"
],
"a": [
1
],
"p": [
689
],
"e": "Throughput = revenu des ventes − coûts variables : l'argent réellement obtenu, pas la valeur potentielle du stock (p. 689).",
"hc": false,
"multi": false
},
{
"id": "N54",
"src": "AJOUT",
"phase": "MGT",
"q": "Pour dessiner la VSM de l'état actuel, on parcourt le flux :",
"o": [
"Dans un ordre quelconque",
"En partant du fournisseur, vers l'aval",
"Sur plan, sans aller sur le terrain",
"En partant du client, vers l'amont"
],
"a": [
3
],
"p": [
695,
842
],
"e": "On relève la VSM actuelle en remontant le flux depuis le client, à pied, en mesurant soi-même (p. 695, 842).",
"hc": false,
"multi": false
},
{
"id": "N55",
"src": "AJOUT",
"phase": "MGT",
"q": "Sur une VSM, les stocks sont indiqués :",
"o": [
"En mètres carrés",
"En pièces et en jours de couverture",
"En nombre de palettes uniquement",
"En euros uniquement"
],
"a": [
1
],
"p": [
845
],
"e": "Stocks = « avertissements » : volumes en pièces et couverture en jours (p. 845).",
"hc": false,
"multi": false
},
{
"id": "N56",
"src": "AJOUT",
"phase": "MGT",
"q": "Dans la norme ISO 9001, le verbe « doit » exprime :",
"o": [
"Une autorisation",
"Une exigence",
"Une possibilité",
"Une recommandation"
],
"a": [
1
],
"p": [
198
],
"e": "« Doit » = exigence ; « il convient » = recommandation ; « peut » = autorisation ou possibilité (p. 198).",
"hc": false,
"multi": false
},
{
"id": "N57",
"src": "AJOUT",
"phase": "MGT",
"q": "Dans l'ISO 9001, le chapitre 9 porte sur :",
"o": [
"L'évaluation des performances",
"La réalisation des activités",
"L'amélioration",
"Le leadership"
],
"a": [
0
],
"p": [
199,
213
],
"e": "Chapitres : 4 contexte, 5 leadership, 6 planification, 7 support, 8 réalisation, 9 évaluation des performances, 10 amélioration (p. 199).",
"hc": false,
"multi": false
},
{
"id": "N58",
"src": "AJOUT",
"phase": "MGT",
"q": "Lequel N'EST PAS un des 7 principes du management de la qualité ?",
"o": [
"Prise de décision fondée sur des preuves",
"Orientation client",
"Approche processus",
"Leadership",
"Contrôle à 100 % des produits"
],
"a": [
4
],
"p": [
160,
196
],
"e": "Les 7 principes : orientation client, leadership, implication du personnel, approche processus, amélioration, décision fondée sur des preuves, management des relations avec les parties intéressées (p. 196).",
"hc": false,
"multi": false
},
{
"id": "N59",
"src": "AJOUT",
"phase": "MGT",
"q": "Quelle norme de la famille ISO 9000 donne les lignes directrices pour l'audit ?",
"o": [
"ISO 9004",
"ISO 19011",
"ISO 9000",
"ISO 9001"
],
"a": [
1
],
"p": [
156,
157
],
"e": "ISO 9000 : principes et vocabulaire ; 9001 : exigences ; 9004 : performances durables ; 19011 : audit (p. 156-157).",
"hc": false,
"multi": false
},
{
"id": "N60",
"src": "AJOUT",
"phase": "MGT",
"q": "Quels sont les 3 types de processus ? (plusieurs réponses)",
"o": [
"Processus de réalisation",
"Processus de management (pilotage)",
"Processus de contrôle final",
"Processus support"
],
"a": [
0,
1,
3
],
"p": [
173,
176
],
"e": "Processus de réalisation, de support et de management/pilotage (p. 173, 176).",
"hc": false,
"multi": true
},
{
"id": "N61",
"src": "AJOUT",
"phase": "MGT",
"q": "Le Heijunka consiste à :",
"o": [
"Lisser la production en volume et en mix",
"Arrêter la ligne dès qu'un défaut apparaît",
"Ranger le poste de travail",
"Changer d'outil en moins de 10 minutes"
],
"a": [
0
],
"p": [
640,
256
],
"e": "Heijunka = nivellement : lisser le volume et le mix (p. 640).",
"hc": false,
"multi": false
},
{
"id": "N62",
"src": "AJOUT",
"phase": "MGT",
"q": "NPS : 50 % de promoteurs, 30 % de neutres, 20 % de détracteurs. Que vaut le NPS ?",
"o": [
"−20",
"50",
"30",
"70"
],
"a": [
2
],
"p": [
641
],
"e": "NPS = % promoteurs (notes 9-10) − % détracteurs (0-6) = 50 − 20 = 30 (p. 641).",
"hc": false,
"multi": false
},
{
"id": "N63",
"src": "AJOUT",
"phase": "MGT",
"q": "Le FIFO est :",
"o": [
"Une condition nécessaire du flux tiré",
"Un outil de calcul du takt time",
"Un indicateur de TRS",
"Une méthode de rangement"
],
"a": [
0
],
"p": [
638,
256
],
"e": "FIFO (premier entré, premier sorti) est strictement nécessaire en flux tiré (p. 638).",
"hc": false,
"multi": false
},
{
"id": "N64",
"src": "AJOUT",
"phase": "MGT",
"q": "Le 8e gaspillage ajouté aux 7 mudas classiques est :",
"o": [
"La sous-utilisation des compétences",
"Le surstock",
"Le transport",
"La surproduction"
],
"a": [
0
],
"p": [
631,
720
],
"e": "7 + 1 : le potentiel humain inexploité, la sous-utilisation des compétences (p. 631).",
"hc": false,
"multi": false
},
{
"id": "N65",
"src": "AJOUT",
"phase": "MGT",
"q": "Le Jidoka trouve son origine dans :",
"o": [
"Les cartes de Shewhart",
"La chaîne de montage Ford",
"Le métier à tisser de Sakichi Toyoda",
"Le Kanban de supermarché"
],
"a": [
2
],
"p": [
257
],
"e": "Jidoka (autonomation) : Sakichi Toyoda et son métier à tisser qui s'arrête en cas de problème (p. 257).",
"hc": false,
"multi": false
},
{
"id": "N66",
"src": "AJOUT",
"phase": "MGT",
"q": "Le Lean (« au plus juste ») et le Six Sigma sont :",
"o": [
"Réservés à l'automobile",
"Complémentaires",
"Identiques",
"Incompatibles"
],
"a": [
1
],
"p": [
3
],
"e": "« Le Six Sigma est complémentaire au Lean » (p. 3).",
"hc": false,
"multi": false
},
{
"id": "N67",
"src": "AJOUT",
"phase": "DEF",
"q": "Selon la synthèse de Définir, la formulation du problème doit être :",
"o": [
"Factuelle et chiffrée (QQOQCPC)",
"Générale, pour laisser de la marge",
"Accompagnée de la solution",
"Rédigée par le sponsor seul"
],
"a": [
0
],
"p": [
464,
547
],
"e": "Définir, point 2 : formulation factuelle et chiffrée, avec le QQOQCPC (p. 464).",
"hc": false,
"multi": false
},
{
"id": "N68",
"src": "AJOUT",
"phase": "DEF",
"q": "CTS signifie :",
"o": [
"Customer Time Service",
"Critical To Satisfaction (CTQ, CTC, CTD)",
"Control The Standard",
"Critical Time to Ship"
],
"a": [
1
],
"p": [
55
],
"e": "CTS = Critical To Satisfaction, qui regroupe Critical To Quality, To Cost et To Delivery (p. 55).",
"hc": false,
"multi": false
},
{
"id": "N69",
"src": "AJOUT",
"phase": "DEF",
"q": "Jalon DMAIC du cours : à quelle phase appartient le « plan de collecte des données » ?",
"o": [
"Définir",
"Mesurer",
"Analyser",
"Contrôler"
],
"a": [
1
],
"p": [
556
],
"e": "Jalon : D = charte, parties prenantes, SIPOC, VOC ; M = CTQ et Y, plan de collecte, stats descriptives des Y ; A = causes potentielles (p. 556).",
"hc": false,
"multi": false
},
{
"id": "N70",
"src": "AJOUT",
"phase": "DEF",
"q": "Quels livrables le jalon DMAIC du cours rattache-t-il à Définir ? (plusieurs réponses)",
"o": [
"Les statistiques descriptives des Y",
"Le SIPOC",
"L'analyse des parties prenantes",
"La charte complète et synthétique"
],
"a": [
1,
2,
3
],
"p": [
556
],
"e": "D : charte, parties prenantes, SIPOC, VOC/VOE/VOS/VOB. Les statistiques descriptives des Y relèvent de M (p. 556).",
"hc": false,
"multi": true
},
{
"id": "N71",
"src": "AJOUT",
"phase": "DEF",
"q": "Kano : une fonction « attractive » (séduction) absente provoque :",
"o": [
"Le rejet du produit",
"Une insatisfaction proportionnelle",
"Pas d'insatisfaction",
"Une forte insatisfaction"
],
"a": [
2
],
"p": [
448,
643
],
"e": "Une attente de séduction surprend quand elle est présente ; absente, elle ne crée pas d'insatisfaction (p. 448).",
"hc": false,
"multi": false
},
{
"id": "N72",
"src": "AJOUT",
"phase": "DEF",
"q": "En phase Définir, les gains du projet se classent en :",
"o": [
"Gains de capabilité uniquement",
"Gains directs uniquement",
"Gains mesurables et non mesurables",
"Gains fiscaux"
],
"a": [
2
],
"p": [
455,
464
],
"e": "Gains et coûts : coûts de non-qualité, gains mesurables, apports non mesurables (p. 455, 464).",
"hc": false,
"multi": false
},
{
"id": "N73",
"src": "AJOUT",
"phase": "DEF",
"q": "Le test de Belbin (rôles en équipe) s'utilise surtout en phase :",
"o": [
"Mesurer",
"Définir (constitution de l'équipe)",
"Analyser",
"Contrôler"
],
"a": [
1
],
"p": [
432
],
"e": "Définir : définition de l'équipe projet, compétences, Belbin, RACI (p. 432).",
"hc": false,
"multi": false
},
{
"id": "N74",
"src": "AJOUT",
"phase": "DEF",
"q": "Le DMAIC est présenté par les anti-sèches comme :",
"o": [
"Une méthode de rangement",
"Une norme ISO",
"Un outil de calcul de capabilité",
"Une évolution du PDCA (roue de Deming)"
],
"a": [
3
],
"p": [
4
],
"e": "« Cette méthode est une évolution du PDCA ou roue de Deming » (p. 4).",
"hc": false,
"multi": false
},
{
"id": "N75",
"src": "AJOUT",
"phase": "DEF",
"q": "Lors d'un Gemba walk, on demande notamment aux opérateurs : (plusieurs réponses)",
"o": [
"Avez-vous des idées d'amélioration ?",
"Quels problèmes rencontrez-vous ?",
"Quelles tâches réalisez-vous ?",
"Qui est responsable des erreurs ?"
],
"a": [
0,
1,
2
],
"p": [
3
],
"e": "Le Lean privilégie les informations des personnes les plus proches des problèmes ; il ne cherche pas de coupable (p. 3).",
"hc": false,
"multi": true
},
{
"id": "N76",
"src": "AJOUT",
"phase": "MES",
"q": "Synthèse de Mesurer : une fois le moyen de mesure validé, on :",
"o": [
"Supprime le contrôle",
"Rédige la charte",
"Verrouille le processus par une instruction de contrôle",
"Lance immédiatement les solutions"
],
"a": [
2
],
"p": [
548
],
"e": "Mesurer, point 3 : valider l'étalonnage, R&R (Cmc < 3 améliorer, > 4 continuer), verrouiller par une instruction de contrôle (p. 548).",
"hc": false,
"multi": false
},
{
"id": "N77",
"src": "AJOUT",
"phase": "MES",
"q": "Dans la « boîte noire » du processus, on distingue : (plusieurs réponses)",
"o": [
"Les facteurs de bruit",
"Les variables d'entrée",
"Les facteurs de pilotage",
"Les variables de sortie"
],
"a": [
0,
1,
2,
3
],
"p": [
450,
548
],
"e": "Boîte noire : variables d'entrée, facteurs de bruit, facteurs de pilotage, variables de sortie Y (p. 450).",
"hc": false,
"multi": true
},
{
"id": "N78",
"src": "AJOUT",
"phase": "MES",
"q": "Exemple du cours : moyenne 100, σ = 3, tolérances 98 à 104. Que vaut Cp ?",
"o": [
"1",
"1,33",
"2",
"0,33"
],
"a": [
3
],
"p": [
783,
785,
788
],
"e": "Cp = IT / 6σ = 6 / 18 = 0,33 : non capable ; environ 34 % de non-conformes (p. 785).",
"hc": false,
"multi": false
},
{
"id": "N79",
"src": "AJOUT",
"phase": "MES",
"q": "Exemple du cours : moyenne 103,5, σ = 0,5, TS = 104. Le procédé :",
"o": [
"A une dispersion faible mais il est décentré : ≈ 16 % hors tolérance",
"A une dispersion trop forte",
"Est parfaitement capable",
"Ne produit aucun non-conforme"
],
"a": [
0
],
"p": [
786,
787
],
"e": "TS est à 1σ de la moyenne : environ 16 % au-dessus de TS ; il faut recentrer (p. 787).",
"hc": false,
"multi": false
},
{
"id": "N80",
"src": "AJOUT",
"phase": "MES",
"q": "Quelle précision minimale le formulaire demande-t-il à un appareil de mesure ?",
"o": [
"Égale à la tolérance",
"1/10 de la dispersion",
"1/2 de la tolérance",
"1/100 de la moyenne"
],
"a": [
1
],
"p": [
1033
],
"e": "La précision de l'appareil doit être au moins le dixième de la dispersion (p. 1033).",
"hc": false,
"multi": false
},
{
"id": "N81",
"src": "AJOUT",
"phase": "MES",
"q": "Cm et Cmk se distinguent de Cp et Cpk car ils concernent :",
"o": [
"Le fournisseur",
"Le processus sur le long terme",
"La machine (dispersion instantanée)",
"Le moyen de mesure"
],
"a": [
2
],
"p": [
1033
],
"e": "Cm/Cmk : capabilité machine (dispersion instantanée), exigée > 2 ; Cp/Cpk : processus (dispersion globale, 5M) (p. 1033).",
"hc": false,
"multi": false
},
{
"id": "N82",
"src": "AJOUT",
"phase": "MES",
"q": "Charbonneau : TS − TI = 0,4 et σmesure = 0,01. Le moyen de mesure est :",
"o": [
"Non capable (Cmc ≈ 0,4)",
"Capable (Cmc ≈ 6,7)",
"Juste capable (Cmc = 1)",
"Impossible à évaluer"
],
"a": [
1
],
"p": [
401
],
"e": "Dispersion = 6σ = 0,06 ; Cmc = 0,4 / 0,06 ≈ 6,7 > 4, donc capable (p. 401).",
"hc": false,
"multi": false
},
{
"id": "N83",
"src": "AJOUT",
"phase": "MES",
"q": "Un taux de conformité de 99,99966 % correspond à :",
"o": [
"Un processus 3σ",
"Un Cp de 1",
"Un processus 4σ",
"Un processus 6σ"
],
"a": [
3
],
"p": [
428
],
"e": "6σ = 99,99966 % conformes, soit 3,4 DPMO, contre 99 % pour z ≈ 3,8 (p. 428).",
"hc": false,
"multi": false
},
{
"id": "N84",
"src": "AJOUT",
"phase": "MES",
"q": "Une variable « temps de traversée en heures » est :",
"o": [
"Discrète",
"Continue",
"Binaire",
"Ordinale"
],
"a": [
1
],
"p": [
63,
949
],
"e": "Une durée mesurée est une variable continue (p. 63).",
"hc": false,
"multi": false
},
{
"id": "N85",
"src": "AJOUT",
"phase": "MES",
"q": "Que calcule-t-on en phase Mesurer sur les relevés des Y ? (plusieurs réponses)",
"o": [
"La représentation en fréquences",
"Le plan d'expériences de confirmation",
"Cp, Cpk et le z du processus",
"La moyenne et l'écart type"
],
"a": [
0,
2,
3
],
"p": [
480,
549
],
"e": "Mesurer : campagne de relevés, graphique en fréquences, position et dispersion, Cp, Cpk, z (p. 480).",
"hc": false,
"multi": true
},
{
"id": "N86",
"src": "AJOUT",
"phase": "ANA",
"q": "Dans les niveaux d'analyse, un diagramme de Pareto relève du niveau :",
"o": [
"4 : la statistique descriptive",
"1 : l'expérience",
"5 : la statistique inférentielle",
"3 : les graphiques"
],
"a": [
3
],
"p": [
551,
485
],
"e": "1 expérience, 2 chiffres, 3 graphiques (Pareto), 4 descriptive (histogramme, boîte à moustaches), 5 inférentielle (tests) (p. 551).",
"hc": false,
"multi": false
},
{
"id": "N87",
"src": "AJOUT",
"phase": "ANA",
"q": "Rendement de deux variétés de blé mesuré sur les mêmes parcelles : quel test ?",
"o": [
"Khi 2",
"Régression",
"Test t à 2 échantillons indépendants",
"Test t apparié"
],
"a": [
3
],
"p": [
977,
968
],
"e": "Mêmes individus mesurés deux fois : test t apparié, avec des différences normales (p. 968, 977).",
"hc": false,
"multi": false
},
{
"id": "N88",
"src": "AJOUT",
"phase": "ANA",
"q": "Test t à 2 échantillons avec des variances inégales : on utilise :",
"o": [
"Le test de Welch",
"Aucun test",
"Le test de Bartlett",
"Le test du Khi 2"
],
"a": [
0
],
"p": [
968,
970
],
"e": "Variances inégales : test t de Welch, moins puissant (p. 970).",
"hc": false,
"multi": false
},
{
"id": "N89",
"src": "AJOUT",
"phase": "ANA",
"q": "Pour une corrélation sans hypothèse de normalité, on utilise :",
"o": [
"Spearman",
"Anderson-Darling",
"Pearson",
"Bartlett"
],
"a": [
0
],
"p": [
968
],
"e": "Pearson suppose chaque variable normale ; sinon Spearman (p. 968).",
"hc": false,
"multi": false
},
{
"id": "N90",
"src": "AJOUT",
"phase": "ANA",
"q": "Un coefficient de corrélation R = −0,80 indique :",
"o": [
"Aucune corrélation",
"Une corrélation négative forte",
"Une corrélation positive faible",
"Une relation de causalité"
],
"a": [
1
],
"p": [
512,
511
],
"e": "R proche de −1 : corrélation négative forte (exemples p. 512). Corrélation ne veut pas dire causalité.",
"hc": false,
"multi": false
},
{
"id": "N91",
"src": "AJOUT",
"phase": "ANA",
"q": "Khi 2 : certains effectifs théoriques sont inférieurs à 5. Que faire ?",
"o": [
"Doubler les effectifs observés",
"Regrouper des cellules",
"Faire un test t",
"Ignorer et conclure"
],
"a": [
1
],
"p": [
976,
967
],
"e": "Condition du Khi 2 : effectifs théoriques ≥ 5 (p. 967), sinon on collecte plus de données ou on regroupe des cellules (p. 976).",
"hc": false,
"multi": false
},
{
"id": "N92",
"src": "AJOUT",
"phase": "ANA",
"q": "Pour comparer deux modèles de régression avec des nombres de X différents, on regarde :",
"o": [
"L'écart type de Y",
"La p-value du test de normalité",
"Le R² ajusté",
"Le R² simple"
],
"a": [
2
],
"p": [
985
],
"e": "R² ajusté pour comparer des modèles à nombre de X différent ; R² prévu pour la capacité de prévision (p. 985).",
"hc": false,
"multi": false
},
{
"id": "N93",
"src": "AJOUT",
"phase": "ANA",
"q": "Des données Y non normales peuvent être transformées par :",
"o": [
"Box-Cox",
"SMED",
"Kano",
"Pareto"
],
"a": [
0
],
"p": [
894,
895
],
"e": "Non-normalité : valeurs aberrantes, autre loi, ou transformation de Box-Cox (p. 894-895).",
"hc": false,
"multi": false
},
{
"id": "N94",
"src": "AJOUT",
"phase": "ANA",
"q": "Synthèse d'Analyser : comment hiérarchise-t-on les X ?",
"o": [
"Par ordre alphabétique",
"Par vote du sponsor seul",
"Par le coût",
"Par l'ANAVAR ou la régression"
],
"a": [
3
],
"p": [
550,
515
],
"e": "Hiérarchiser les X : pertinence par ANAVAR ou régression, puis plan d'expériences (p. 550).",
"hc": false,
"multi": false
},
{
"id": "N95",
"src": "AJOUT",
"phase": "IMP",
"q": "La « technique de l'inversion » en phase Améliorer consiste à se demander :",
"o": [
"Qui est responsable du problème ?",
"Quel est le coût du problème ?",
"Quand le problème a-t-il commencé ?",
"Que faudrait-il faire pour générer le problème ?"
],
"a": [
3
],
"p": [
553,
517
],
"e": "Imaginer des solutions : brainstorming, créativité, vote pondéré, technique de l'inversion (p. 553).",
"hc": false,
"multi": false
},
{
"id": "N96",
"src": "AJOUT",
"phase": "IMP",
"q": "Pour valider une solution, la synthèse d'Améliorer demande : (plusieurs réponses)",
"o": [
"Calculer les nouvelles capabilités",
"Fixer les X pour réduire le ratio signal/bruit",
"Rédiger la charte",
"Réaliser des essais de confirmation"
],
"a": [
0,
1,
3
],
"p": [
552
],
"e": "Validation : processus expérimental, essais, fixer les X (signal/bruit), essais de confirmation, nouvelles capabilités (p. 552). ⚠ « Réduire le ratio signal/bruit » est la formulation du cours ; dans la méthode Taguchi, on cherche au contraire à augmenter ce rapport.",
"hc": false,
"multi": true
},
{
"id": "N97",
"src": "AJOUT",
"phase": "IMP",
"q": "Combien de personnes compte un groupe AMDEC selon le cours ?",
"o": [
"5 à 8, avec un animateur garant de la méthode",
"15 à 20",
"Toute l'usine",
"1 expert seul"
],
"a": [
0
],
"p": [
273
],
"e": "Groupe de 5 à 8 personnes, avec un animateur garant de la méthode (p. 273).",
"hc": false,
"multi": false
},
{
"id": "N98",
"src": "AJOUT",
"phase": "IMP",
"q": "L'AMDEC (FMEA) est née :",
"o": [
"En France dans l'agroalimentaire",
"Dans les années 1960 aux USA, dans l'aéronautique",
"Chez Motorola en 1986",
"Au Japon chez Toyota"
],
"a": [
1
],
"p": [
266
],
"e": "Années 1960, USA, sécurité des avions ; puis nucléaire, chimie, automobile (p. 266).",
"hc": false,
"multi": false
},
{
"id": "N99",
"src": "AJOUT",
"phase": "IMP",
"q": "Quelle méthode proche de l'AMDEC est utilisée dans l'agroalimentaire ?",
"o": [
"SMED",
"HACCP",
"HAZOP",
"TRIZ"
],
"a": [
1
],
"p": [
302
],
"e": "HACCP (agroalimentaire), HAZOP (chimie), HFMEA (santé) (p. 302).",
"hc": false,
"multi": false
},
{
"id": "N100",
"src": "AJOUT",
"phase": "IMP",
"q": "Planifier la mise en œuvre de la solution, c'est : (plusieurs réponses)",
"o": [
"Recalculer le takt time",
"Planifier le changement",
"Identifier les acteurs",
"Identifier les étapes, les liens et les jalons"
],
"a": [
1,
2,
3
],
"p": [
552
],
"e": "Améliorer, point 5 : acteurs, étapes, liens, jalons, plan de changement (p. 552).",
"hc": false,
"multi": true
},
{
"id": "N101",
"src": "AJOUT",
"phase": "IMP",
"q": "Le TRIZ repose sur :",
"o": [
"Les 5 Pourquoi",
"40 principes d'innovation et la résolution des contradictions",
"La carte de contrôle",
"Le calcul du TRS"
],
"a": [
1
],
"p": [
647
],
"e": "TRIZ : 40 principes, matrice des contradictions (p. 647).",
"hc": false,
"multi": false
},
{
"id": "N102",
"src": "AJOUT",
"phase": "CTL",
"q": "Synthèse de Contrôler : pour éliminer les causes d'erreurs, on :",
"o": [
"Élargit les tolérances",
"Augmente le contrôle final",
"Change d'opérateur",
"Met en place des systèmes « zéro défaut » et documente le poste"
],
"a": [
3
],
"p": [
554,
521
],
"e": "Contrôler, point 4 : systèmes zéro défaut là où c'est possible, et documentation du poste (procédures, instructions) (p. 554).",
"hc": false,
"multi": false
},
{
"id": "N103",
"src": "AJOUT",
"phase": "CTL",
"q": "Le bilan d'un projet 6σ comprend : (plusieurs réponses)",
"o": [
"Un bilan technique",
"Un bilan méthodologique",
"Un bilan humain",
"Un bilan financier"
],
"a": [
0,
1,
2,
3
],
"p": [
555,
522
],
"e": "Bilan technique, financier, humain et méthodologique (p. 555).",
"hc": false,
"multi": true
},
{
"id": "N104",
"src": "AJOUT",
"phase": "CTL",
"q": "À la clôture d'un projet 6σ, on : (plusieurs réponses)",
"o": [
"Fête la fin du projet",
"Supprime les indicateurs",
"Diffuse le document de présentation aux Black Belts",
"Documente les éléments de suivi"
],
"a": [
0,
2,
3
],
"p": [
555,
522
],
"e": "Clôture : documenter, présenter, diffuser à tous les BB, fêter la fin du projet (p. 555).",
"hc": false,
"multi": true
},
{
"id": "N105",
"src": "AJOUT",
"phase": "CTL",
"q": "Carte c avec c̄ = 9 : quelles sont les limites de contrôle ?",
"o": [
"9 et 27",
"6 et 12",
"3 et 15",
"0 et 18"
],
"a": [
3
],
"p": [
827,
1036
],
"e": "c̄ ± 3√c̄ = 9 ± 9, soit LIC = 0 et LSC = 18 (p. 827).",
"hc": false,
"multi": false
},
{
"id": "N106",
"src": "AJOUT",
"phase": "CTL",
"q": "La fréquence de prélèvement d'une carte de contrôle doit être :",
"o": [
"Une fois par an",
"Égale au takt time",
"Au moins 4 fois la fréquence des actions correctives",
"Libre"
],
"a": [
2
],
"p": [
1037,
819
],
"e": "Prélever au moins 4 fois plus souvent que la fréquence des actions correctives (déréglages) (p. 1037).",
"hc": false,
"multi": false
},
{
"id": "N107",
"src": "AJOUT",
"phase": "CTL",
"q": "Carte X̄-R : tous les points sont proches de la ligne centrale. Que faire ?",
"o": [
"Arrêter la production",
"Rien, jamais",
"Recalculer les limites et espacer les prélèvements",
"Régler immédiatement"
],
"a": [
2
],
"p": [
1038
],
"e": "Règles de pilotage : tous les points au centre → recalculer les limites, espacer les prélèvements (p. 1038).",
"hc": false,
"multi": false
},
{
"id": "N108",
"src": "AJOUT",
"phase": "CTL",
"q": "Carte R : un point passe sous la limite inférieure. Cela signifie :",
"o": [
"Que l'instrument est faux",
"Que la capabilité s'améliore (dispersion plus faible)",
"Qu'il faut arrêter",
"Que le procédé est déréglé en position"
],
"a": [
1
],
"p": [
1038
],
"e": "Limite inférieure de la carte R franchie : la dispersion diminue, la capabilité s'améliore (p. 1038).",
"hc": false,
"multi": false
},
{
"id": "N109",
"src": "AJOUT",
"phase": "CTL",
"q": "Face aux causes communes (aléatoires), il faut :",
"o": [
"Arrêter la production",
"Vivre avec, ou changer le système",
"Chercher un coupable",
"Régler la machine à chaque point"
],
"a": [
1
],
"p": [
780
],
"e": "Causes communes : on vit avec ; causes spéciales (assignables) : actions correctives (p. 780).",
"hc": false,
"multi": false
},
{
"id": "N110",
"src": "AJOUT",
"phase": "CTL",
"q": "Carte p : le taux de non-conformes passe de 5 % à 1 %. C'est :",
"o": [
"Une erreur de calcul",
"Aussi une cause spéciale, à identifier pour la conserver",
"Un déréglage à corriger en remontant le taux",
"Sans importance"
],
"a": [
1
],
"p": [
822
],
"e": "Une amélioration nette est aussi une cause spéciale : on l'analyse pour la conserver (p. 822).",
"hc": false,
"multi": false
},
{
"id": "N111",
"src": "AJOUT",
"phase": "ANA",
"q": "Problème « Poids du pain » : on compare les poids des baguettes de Bernard et de Kevin. Quelles sont les conclusions du test t ci-dessous ? (2 réponses)",
"o": [
"Bernard fait en moyenne des baguettes plus légères que Kevin",
"Vous n'avez pas la preuve qu'une différence existe entre les deux boulangers",
"Kevin fait en moyenne des baguettes plus légères que Bernard",
"Vous acceptez l'hypothèse nulle H0 : µ(Bernard) = µ(Kevin)",
"Vous retenez l'hypothèse alternative H1 : µ(Bernard) ≠ µ(Kevin)"
],
"a": [
0,
4
],
"p": [
887,
883
],
"e": "p = 0,022 < 0,05 : « P est bas = Ha » (p. 883). La différence Bernard − Kevin vaut −3,32 g avec un IC à 95 % (−6,15 ; −0,48) qui ne contient pas 0 : Bernard fait des baguettes plus légères (p. 887).",
"hc": false,
"multi": true,
"sortie": "Test T à deux échantillons : Poids en fonction de Boulanger\n\nBoulanger    N   Moyenne  EcTyp\nBernard     62    271,60   8,57\nKevin      115    274,91  10,02\n\nDifférence = µ (Bernard) - µ (Kevin)\nEstimation de la différence : -3,32\nIC à 95 % pour la différence : (-6,15 ; -0,48)\nValeur de p = 0,022"
},
{
"id": "N112",
"src": "AJOUT",
"phase": "ANA",
"q": "Problème « Poids du pain » : test d'égalité des variances entre les boulangers Bernard et Kevin. Que conclure ?",
"o": [
"Le test est invalide car la valeur de p de Levene est inférieure à 0,10",
"Non concluant : pas de preuve que les écarts types diffèrent",
"Les écarts types sont significativement différents",
"Il est prouvé que Kevin a une dispersion plus grande que Bernard"
],
"a": [
1
],
"p": [
887
],
"e": "Les deux valeurs de p (0,173 et 0,062) sont supérieures à 0,05 : « non concluant », même si les baguettes de Kevin semblent plus dispersées (p. 887). Le graphique n'est pas une preuve (p. 883).",
"hc": false,
"multi": false,
"sortie": "Test de l'égalité des variances : Poids en fonction de Boulanger\nIntervalles de comparaisons multiples pour l'écart type, α = 0,05\n\nComparaisons multiples   Valeur de P  0,173\nTest de Levene           Valeur de P  0,062\n\nEcTyp : Bernard 8,57   Kevin 10,02"
},
{
"id": "N113",
"src": "AJOUT",
"phase": "MES",
"q": "Rapports récapitulatifs du poids des baguettes, par boulanger. Quelles affirmations sont justes ? (2 réponses)",
"o": [
"Les poids de Bernard sont normaux puisque p < 0,05",
"Les poids des baguettes de Bernard ne suivent pas une loi normale",
"Avec N > 30, la normalité est forcément acquise pour les deux boulangers",
"Rien ne permet de rejeter la normalité des poids des baguettes de Kevin",
"Les poids de Kevin ne sont pas normaux puisque p > 0,05"
],
"a": [
1,
3
],
"p": [
886,
884,
883
],
"e": "Bernard : p < 0,005, on rejette la normalité ; Kevin : p = 0,107, on garde H0 (p. 886). Le test de normalité est un test de non-normalité (p. 883). Confondre « p < 0,05 » avec « normale » et invoquer N > 30 sont deux erreurs relevées à l'examen (p. 884).",
"hc": false,
"multi": true,
"sortie": "Test de normalité d'Anderson-Darling\n                 Bernard     Kevin\nA au carré         2,46       0,62\nValeur de P      < 0,005      0,107\nMoyenne          271,60     274,91\nEcTyp              8,57      10,02\nN                    62        115"
},
{
"id": "N114",
"src": "AJOUT",
"phase": "ANA",
"q": "Rapport récapitulatif de la distance (cm) obtenue avec un élastique usé. Quelles affirmations sont justes ? (2 réponses)",
"o": [
"Avec 95 % de confiance, la moyenne de la population est comprise entre 339,17 et 342,27 cm",
"Rien ne permet de rejeter l'hypothèse de normalité",
"95 % des distances mesurées sont comprises entre 339,17 et 342,27 cm",
"La moitié des distances sont inférieures à 340,72 cm",
"La distribution n'est pas normale car p > 0,05"
],
"a": [
0,
1
],
"p": [
499,
883
],
"e": "p = 0,131 > 0,05 : on ne rejette pas H0 (normalité). L'intervalle 339,17 – 342,27 est l'IC de la moyenne, pas l'étendue des mesures (de 309,88 à 372,13). C'est la médiane (341,51), pas la moyenne, qui partage les données en deux (p. 499).",
"hc": false,
"multi": true,
"sortie": "Rapport récapitulatif pour Distance (cm) — Elastique = Usé\nTest de normalité d'Anderson-Darling\n  A au carré   0,58\n  Valeur de P  0,131\nMoyenne 340,72   EcTyp 11,10   N 200\nMinimum 309,88   1er quartile 334,09   Médiane 341,51\n3e quartile 347,45   Maximum 372,13\nIC à 95 % pour la moyenne : 339,17 ; 342,27"
},
{
"id": "N115",
"src": "AJOUT",
"phase": "MES",
"q": "Analyse de capabilité de la distance (cm), spécifications 400 à 600. Quelles affirmations sont justes ? (2 réponses)",
"o": [
"Le procédé est centré sur la tolérance",
"Le procédé est décentré vers la limite supérieure",
"Le procédé n'est pas capable",
"Moins de 1 % des valeurs sont hors spécifications",
"Le procédé est capable puisque Cpk > 0"
],
"a": [
1,
2
],
"p": [
884,
789
],
"e": "Pp = 0,36 et Cpk = 0,29, très loin de 1,33 (p. 789) : non capable. PPS (0,27) < PPI (0,45) et la moyenne 524,6 est au-dessus du milieu (500) : décentré vers la LSS. Environ 27 % de valeurs observées hors spécifications (p. 884).",
"hc": false,
"multi": true,
"sortie": "Rapport de capabilité du procédé pour Distance (cm)\nLSI 400   LSS 600   Moyenne 524,587   N 106\nCapabilité globale :     Pp 0,36  PPI 0,45  PPS 0,27  Ppk 0,27\nCapabilité potentielle : Cp 0,38  CPI 0,48  CPS 0,29  Cpk 0,29\nPPM Total observé : 273 584,91"
},
{
"id": "N116",
"src": "AJOUT",
"phase": "MES",
"q": "Étude R&R : 10 pièces représentatives, 3 opérateurs, 2 répétitions. Que concluez-vous ? (2 réponses)",
"o": [
"Il faut regarder la répétabilité et la reproductibilité pour orienter les améliorations",
"Le système de mesure est inacceptable",
"Le procédé est non capable",
"On peut lancer directement l'étude de capabilité du procédé",
"Le système de mesure est acceptable"
],
"a": [
0,
1
],
"p": [
911,
910
],
"e": "32,7 % > 30 % : inacceptable selon les règles rappelées par Minitab (p. 911). Minitab invite alors à examiner les composantes répétabilité et reproductibilité. Un %R&R ne dit rien de la capabilité du procédé.",
"hc": false,
"multi": true,
"sortie": "Etude R&R de l'instrumentation pour Mesures — Rapport récapitulatif\nNombre de pièces 10 ; opérateurs 3 ; répétitions 2\nLa variation du système de mesure est égale à 32,7 % de la variation du procédé.\nRègles générales : < 10 % acceptable ; 10 % - 30 % limite ; > 30 % inacceptable"
},
{
"id": "N117",
"src": "AJOUT",
"phase": "ANA",
"q": "Problème « Transmission » : ANOVA à un facteur de la transmission selon le réacteur (4 réacteurs). Conclusions ? (2 réponses)",
"o": [
"Vous retenez l'hypothèse alternative H1",
"Aucune preuve de différence entre les réacteurs",
"Tous les réacteurs ont des moyennes différentes",
"Le réacteur 2 est significativement différent des autres",
"Vous ne rejetez pas l'hypothèse nulle H0"
],
"a": [
1,
4
],
"p": [
920,
883
],
"e": "p = 0,37 > 0,05 : aucune preuve de différence. Le réacteur 2 paraît décalé sur le graphique, mais ce n'est qu'une intuition (p. 920) : le graphique n'est pas une preuve (p. 883).",
"hc": false,
"multi": true,
"sortie": "ANOVA à un facteur contrôlé : Transmission en fonction de Réacteur\nFacteur Réacteur : 4 niveaux (1 ; 2 ; 3 ; 4)\nValeur de p = 0,37\nGraphique des intervalles (IC à 95 %) : réacteur 2 un peu plus bas que les trois autres"
},
{
"id": "N118",
"src": "AJOUT",
"phase": "ANA",
"q": "Problème « Transmission » : régression linéaire de la transmission en fonction du temps de séchage. Conclusions ? (2 réponses)",
"o": [
"Le temps de séchage explique 97,8 % de la variation de la transmission",
"Le lien n'est pas prouvé au seuil α = 0,05",
"Le temps de séchage explique très peu de la variation de la transmission",
"La régression prouve une relation de cause à effet",
"Vous retenez H1 : le lien est prouvé"
],
"a": [
1,
2
],
"p": [
917,
920,
883
],
"e": "p = 0,075, proche mais supérieur à 0,05 ; R² ajusté = 2,2 % : lien non prouvé et très faible (p. 917). Le cours le garde comme piste d'amélioration (p. 920). Les statistiques montrent une corrélation, pas une cause (p. 883).",
"hc": false,
"multi": true,
"sortie": "Régression : Transmission en fonction de Temps de séchage\nValeur de p = 0,075\nR carré (ajust) = 2,2 %\nRésidus : OK"
},
{
"id": "N119",
"src": "AJOUT",
"phase": "ANA",
"q": "Problème « Lead time labo » : ANOVA de Welch de la racine du lead time selon le produit (6 produits). Conclusions ? (2 réponses)",
"o": [
"Au moins un produit a un lead time moyen différent des autres",
"Le facteur « N° Produit » explique environ 44 % de la variation",
"Les variances ont été supposées égales",
"Tous les produits ont des lead times moyens différents",
"Vous n'avez pas la preuve d'une différence entre produits"
],
"a": [
0,
1
],
"p": [
926
],
"e": "p = 0,000 : on retient Ha « toutes les moyennes ne sont pas égales », ce qui ne veut pas dire qu'elles diffèrent toutes (les produits 1 et 3 ont des moyennes presque identiques). R² = 43,98 %. Le test de Welch ne suppose pas les variances égales (p. 926).",
"hc": false,
"multi": true,
"sortie": "ANOVA à un facteur contrôlé : Racine LeadTime en fonction de N° Produit\nLes variances n'ont pas été supposées égales pour l'analyse.\nTest de Welch\nSource      DL Num  DL Dén   Valeur F  Valeur de p\nN° Produit     5   147,318    79,92      0,000\nR carré 43,98 %   R carré (ajust) 43,25 %\nMoyennes : 1 → 3,59 ; 2 → 2,30 ; 3 → 3,59 ; 4 → 2,23 ; 5 → 2,61 ; 6 → 2,95"
},
{
"id": "N120",
"src": "AJOUT",
"phase": "ANA",
"q": "Pour comparer les rendements de deux variétés de blé A et B, on ensemence 10 couples de parcelles voisines (une A, une B), dans des localités différentes. Quel test utiliser ?",
"o": [
"Un test t à 2 échantillons indépendants",
"Un test du Khi² d'ajustement",
"Une étude R&R",
"Un test t pour données appariées"
],
"a": [
3
],
"p": [
977,
978
],
"e": "Mesures appariées (une parcelle A et une B par localité) : test t apparié, c'est-à-dire un test t à 1 échantillon sur la différence, avec n − 1 degrés de liberté. Ho : la différence est nulle (p. 977).",
"hc": false,
"multi": false
},
{
"id": "N121",
"src": "AJOUT",
"phase": "ANA",
"q": "Test t apparié, valeur de p = 0,21. Que concluez-vous ? (2 réponses)",
"o": [
"Il existe une différence réelle entre les deux moyennes",
"Vous n'avez pas la preuve qu'une différence existe",
"Soit il n'y a pas de différence, soit l'échantillon est trop petit",
"Vous retenez l'hypothèse alternative",
"Il est prouvé que les deux moyennes sont égales"
],
"a": [
1,
2
],
"p": [
978
],
"e": "p ≥ 0,05 : « Ne rejetez pas Ho : vous n'avez pas la preuve qu'une différence existe. Soit il n'y a pas de différence, soit votre échantillon est trop petit » (p. 978).",
"hc": false,
"multi": true
},
{
"id": "N122",
"src": "AJOUT",
"phase": "ANA",
"q": "Test d'indépendance du Khi² entre la tranche d'âge (7 modalités) et le niveau de satisfaction (4 modalités). Combien de degrés de liberté ?",
"o": [
"18",
"24",
"28",
"21"
],
"a": [
0
],
"p": [
975
],
"e": "dl = (7 − 1) × (4 − 1) = 18 (p. 975).",
"hc": false,
"multi": false
},
{
"id": "N123",
"src": "AJOUT",
"phase": "MES",
"q": "Un test d'Anderson-Darling donne p = 0,02. Un candidat écrit : « p < 0,05, donc la distribution est normale ». Qu'en pensez-vous ?",
"o": [
"C'est juste si N > 30",
"C'est juste : p < 0,05 confirme la normalité",
"On ne peut rien conclure d'un test de normalité",
"C'est faux : p bas, on retient Ha, la distribution n'est pas normale"
],
"a": [
3
],
"p": [
884,
883
],
"e": "C'est l'erreur relevée chez plus d'un tiers des candidats (p. 884). Le test de normalité est un test de non-normalité : p bas = Ha = non normale (p. 883).",
"hc": false,
"multi": false
},
{
"id": "N124",
"src": "AJOUT",
"phase": "ANA",
"q": "Dans un rapport d'analyse, quelles phrases sont correctes ? (2 réponses)",
"o": [
"Le graphique prouve une différence de moyenne entre les deux populations",
"« Ha, c'est conclure (et agir) ; Ho, c'est ne pas conclure et rester comme on est »",
"Les statistiques prouvent un lien de cause à effet",
"Le graphique n'est pas une preuve",
"p est la probabilité que Ha soit vraie"
],
"a": [
1,
3
],
"p": [
883
],
"e": "Phrases types du rapport (p. 883). « p » est la probabilité que le hasard puisse expliquer à lui seul une différence au moins aussi grande que celle observée. Les statistiques identifient une corrélation, pas une cause.",
"hc": false,
"multi": true
},
{
"id": "N125",
"src": "AJOUT",
"phase": "MES",
"q": "Variabilité obtenue par des mesures répétées, avec la même méthode, sur des échantillons identiques, avec les mêmes instruments et le même opérateur. C'est :",
"o": [
"La justesse",
"La linéarité",
"La reproductibilité",
"La répétabilité"
],
"a": [
3
],
"p": [
469
],
"e": "Définition de la répétabilité (p. 469).",
"hc": false,
"multi": false
},
{
"id": "N126",
"src": "AJOUT",
"phase": "MES",
"q": "Variabilité obtenue en répétant les mesures avec la même méthode sur des échantillons identiques, mais avec des opérateurs, des instruments ou des réactifs différents. C'est :",
"o": [
"La discrimination",
"La stabilité",
"La reproductibilité",
"La répétabilité"
],
"a": [
2
],
"p": [
469
],
"e": "Définition de la reproductibilité (p. 469).",
"hc": false,
"multi": false
},
{
"id": "N127",
"src": "AJOUT",
"phase": "MES",
"q": "Dans la dispersion des moyens de mesure, à quoi correspondent ces termes ? (2 réponses)",
"o": [
"Linéarité : justesse sur la plage d'utilisation",
"Discrimination : écart moyen par rapport à l'étalon",
"Linéarité : variation sur une période de temps",
"Justesse : écart moyen par rapport à une référence étalon",
"Stabilité : dispersion des mesures"
],
"a": [
0,
3
],
"p": [
468
],
"e": "Justesse = écart moyen / étalon ; discrimination = dispersion des mesures ; linéarité = justesse sur la plage d'utilisation ; stabilité = variation sur une période de temps (p. 468).",
"hc": false,
"multi": true
},
{
"id": "N128",
"src": "AJOUT",
"phase": "MES",
"q": "Selon le cours de MSA, quand faut-il recalibrer un appareil de mesure ?",
"o": [
"À chaque prise de poste",
"Jamais, si l'étude R&R est acceptable",
"Chaque fois qu'une mesure sort de la tolérance",
"Uniquement lorsqu'il présente la preuve d'une dérive statistique"
],
"a": [
3
],
"p": [
906
],
"e": "« Les appareils de mesure devraient être recalibrés uniquement lorsqu'ils présentent la preuve d'une dérive statistique » (p. 906).",
"hc": false,
"multi": false
},
{
"id": "N129",
"src": "AJOUT",
"phase": "MES",
"q": "Valeur observée = ?",
"o": [
"Moyenne + 3 écarts types",
"Valeur réelle + erreur du système de mesure",
"Valeur réelle × erreur du système de mesure",
"Valeur réelle − variabilité du processus"
],
"a": [
1
],
"p": [
906
],
"e": "Valeur observée = valeur réelle + erreur du système de mesure ; variabilité observée = variabilité du processus + variabilité du système de mesure (p. 906).",
"hc": false,
"multi": false
},
{
"id": "N130",
"src": "AJOUT",
"phase": "MGT",
"q": "Les 3 sources d'inefficacité du Lean : quelles associations sont justes ? (2 réponses)",
"o": [
"Muda : surcharges",
"Muri : variations",
"Mura : gaspillages",
"Mura : variations",
"Muri : surcharges"
],
"a": [
3,
4
],
"p": [
671
],
"e": "Muda = gaspillages, Mura = variations, Muri = surcharges (p. 671).",
"hc": false,
"multi": true
},
{
"id": "N131",
"src": "AJOUT",
"phase": "MES",
"q": "Problème « Transmission » (100 lots, limite inférieure 88). Que peut-on dire de la distribution ? (2 réponses)",
"o": [
"On ne rejette pas H0 : la normalité est acceptable, d'autant que N est grand",
"L'intervalle 88,930 – 89,120 estime la moyenne de tous les lots, pas l'étendue des lots",
"95 % des lots ont une transmission comprise entre 88,930 et 89,120",
"Tous les lots respectent la spécification, puisque la moyenne dépasse 88",
"La valeur de p de 0,365 prouve que 36,5 % des lots sont non normaux"
],
"a": [
0,
1
],
"p": [
915,
956
],
"e": "p = 0,365 > 0,05 et N = 100 : on accepte H0 (p. 915, p. 956). L'IC porte sur la moyenne. Le minimum observé, 87,800, est sous la limite de 88.",
"hc": false,
"multi": true,
"dur": true,
"sortie": "Rapport récapitulatif pour Transmission\nTest de normalité d'Anderson-Darling\n  A au carré   0,40\n  Valeur de P  0,365\nMoyenne 89,025   EcTyp 0,481   N 100\nMinimum 87,800   Médiane 89,000   Maximum 90,300\nIC à 95 % pour la moyenne : 88,930 ; 89,120"
},
{
"id": "N132",
"src": "AJOUT",
"phase": "MES",
"q": "Problème « Transmission » (limite inférieure 88) : rapport de capabilité, avec une seule limite de spécification. Quelles lectures sont justes ? (2 réponses)",
"o": [
"Pp et Cp sont absents parce que les données ne sont pas normales",
"Pp et Cp sont absents parce qu'il n'y a pas de limite supérieure",
"Le procédé n'est pas capable vis-à-vis de la limite inférieure",
"Le procédé est capable, car Ppk et CPI sont presque égaux",
"Ppk = 0,71 signifie que 71 % des lots sont conformes"
],
"a": [
1,
2
],
"p": [
916,
789,
917
],
"e": "Ppk = PPI = 0,71 < 1 : non capable (p. 789). Pp et Cp ont besoin des deux limites (IT = TS − TI). La non-qualité attendue est de 1,6 % environ (p. 917).",
"hc": false,
"multi": true,
"dur": true,
"sortie": "Rapport de capabilité du procédé pour Transmission\nLSI 88   LSS *   Moyenne 89,025   N 100\nEcart type (global) 0,480609   Ecart type (à l'intérieur) 0,464754\nCapabilité globale :     Pp *   PPI 0,71   PPS *   Ppk 0,71\nCapabilité potentielle : Cp *   CPI 0,74"
},
{
"id": "N133",
"src": "AJOUT",
"phase": "MES",
"q": "Problème « Poids du pain » : récapitulatif pour les lundis. Quelle conclusion est correcte au risque de 5 % ?",
"o": [
"Le test est inutilisable, car N est inférieur à 50",
"Les poids du lundi suivent une loi normale, car N = 30 suffit au théorème central limite",
"Les poids du lundi ne suivent pas une loi normale, mais de justesse",
"On accepte H0, car 0,044 est très proche de 0,05"
],
"a": [
2
],
"p": [
890,
956
],
"e": "p = 0,044 < 0,05 : on rejette la normalité. Le cours dit « tout juste non normal » (p. 890). Le seuil est fixé avant le test : « proche » ne change pas la décision.",
"hc": false,
"multi": false,
"dur": true,
"sortie": "Rapport récapitulatif pour Poids — Jour = 1-lundi\nTest de normalité d'Anderson-Darling\n  A au carré   0,75\n  Valeur de P  0,044\nMoyenne 273,93   EcTyp 7,95   N 30"
},
{
"id": "N134",
"src": "AJOUT",
"phase": "MES",
"q": "Délai de traitement d'un laboratoire, en jours. Quelle est la première question à se poser d'après le cours ?",
"o": [
"Combien de valeurs extrêmes faut-il supprimer pour que la valeur de p dépasse 0,05 ?",
"Faut-il augmenter N, puisque 390 valeurs ne suffisent pas ?",
"Est-ce normal que ce ne soit pas normal ? Un délai est souvent asymétrique",
"L'instrument de mesure est-il capable, puisque p est faible ?"
],
"a": [
2
],
"p": [
922,
895
],
"e": "p < 0,005 : non normal. Mais une donnée de temps a un comportement asymétrique : on envisage une autre loi ou une transformation (p. 922). On n'écarte des valeurs que si elles sont expliquées (p. 895).",
"hc": false,
"multi": false,
"dur": true,
"sortie": "Rapport récapitulatif pour Lead Time\nTest de normalité d'Anderson-Darling\n  A au carré   4,63\n  Valeur de P  < 0,005\nMoyenne 7,75   EcTyp 4,30   Asymétrie 0,71   N 390\nMinimum 0,22   Médiane 6,89   Maximum 20,39"
},
{
"id": "N135",
"src": "AJOUT",
"phase": "MES",
"q": "Identification de loi pour un délai de traitement en laboratoire (N = 390). Quel choix le cours fait-il, et pourquoi ?",
"o": [
"Box-Cox : la transformation est simple (racine carrée) et p = 0,268 suffit",
"Johnson : c'est la valeur de p la plus élevée, donc le seul choix valable",
"Loi normale : c'est la plus connue, même si p < 0,005",
"Log-normale : un délai suit toujours cette loi"
],
"a": [
0
],
"p": [
923,
922
],
"e": "Johnson a la meilleure valeur de p (0,460), mais le cours préfère une transformation simple de type puissance. On ne se fie pas seulement à la valeur de p pour choisir (p. 923).",
"hc": false,
"multi": false,
"dur": true,
"sortie": "Test d'adéquation de l'ajustement — Lead Time\nLoi                          AD     Valeur de p\nNormale                    4,629      < 0,005\nBox-Cox (lambda = 0,5)     0,455        0,268\nLog-normale                3,982      < 0,005\nLogistique                 3,827      < 0,005\nTransformation de Johnson  0,355        0,460"
},
{
"id": "N136",
"src": "AJOUT",
"phase": "MES",
"q": "Une transformation de Box-Cox propose λ = 0,5. Quelles affirmations sont justes ? (2 réponses)",
"o": [
"On divise toutes les valeurs de Y par 2",
"La transformation supprime la cause spéciale du processus",
"On travaille sur la racine carrée de Y",
"Les conclusions qualitatives obtenues sur Y transformé restent valables pour Y",
"Les moyennes calculées sur Y transformé se lisent directement en jours"
],
"a": [
2,
3
],
"p": [
923,
895
],
"e": "λ est une puissance : Y^0,5 = √Y (p. 923). Les conclusions qualitatives sur Y transformé valent pour le Y d'origine (p. 895). La transformation est mathématique : elle n'agit pas sur le processus.",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N137",
"src": "AJOUT",
"phase": "MES",
"q": "Test de normalité sur des notes de classement de 1 à 5 (N = 50). Comment expliquer le résultat ?",
"o": [
"La moyenne et la médiane sont trop proches",
"Une cause spéciale agit : il faut supprimer les notes extrêmes, 1 et 5",
"La variable est ordinale : on ne s'attend pas à une loi normale",
"L'échantillon est trop petit pour conclure"
],
"a": [
2
],
"p": [
957,
949
],
"e": "Le cours présente cet exemple comme un test sur un Y ordinal (p. 957). Une note de 1 à 5 est une donnée ordinale, pas une mesure continue (p. 949).",
"hc": false,
"multi": false,
"dur": true,
"sortie": "Rapport récapitulatif pour Résultat\nTest de normalité d'Anderson-Darling\n  A au carré   2,24\n  Valeur de P  < 0,005\nMoyenne 2,54   EcTyp 1,18   N 50\nMinimum 1   Médiane 3   Maximum 5"
},
{
"id": "N138",
"src": "AJOUT",
"phase": "MES",
"q": "Étude R&R : la répétabilité est bien plus élevée que la reproductibilité (r > R). Quelles pistes le cours donne-t-il ? (2 réponses)",
"o": [
"Il faut remplacer les pièces de l'étude par des pièces identiques",
"L'instrument nécessite une maintenance",
"La fixation ou la localisation de l'instrument est à améliorer",
"Les graduations de l'instrument ne sont pas claires",
"Il faut reformer les opérateurs à la lecture de l'instrument"
],
"a": [
1,
2
],
"p": [
473
],
"e": "r > R : le problème vient de l'instrument (maintenance, rigidité, fixation). Former les opérateurs et clarifier les graduations correspond au cas r < R (p. 473).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N139",
"src": "AJOUT",
"phase": "MES",
"q": "Étude R&R : la reproductibilité est bien plus élevée que la répétabilité (r < R). Quelles pistes le cours donne-t-il ? (2 réponses)",
"o": [
"Vérifier que les graduations sont claires",
"Reformer les opérateurs à l'utilisation et à la lecture de l'instrument",
"Augmenter la tolérance de la pièce",
"Lancer une maintenance de l'instrument",
"Redessiner l'instrument pour le rendre plus rigide et améliorer sa fixation"
],
"a": [
0,
1
],
"p": [
473
],
"e": "r < R : l'écart vient des opérateurs (formation, instrument difficile à utiliser, graduations). Rigidité et maintenance correspondent au cas r > R (p. 473).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N140",
"src": "AJOUT",
"phase": "MES",
"q": "Graphiques d'une étude R&R : presque tous les points de la carte X̄ sont à l'intérieur des limites. Que faut-il comprendre ?",
"o": [
"Le système de mesure ne distingue pas les pièces : il n'est pas adapté",
"Le système de mesure est stable et sous contrôle : il est donc bien adapté",
"Le procédé de fabrication est capable",
"Les opérateurs mesurent tous de façon identique"
],
"a": [
0
],
"p": [
477
],
"e": "Piège classique : ici, au moins 50 % des points doivent être hors limites. La zone entre les limites est le « point aveugle » du système de mesure (p. 477).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N141",
"src": "AJOUT",
"phase": "MES",
"q": "Graphiques d'une étude R&R : quelles lectures sont correctes ? (2 réponses)",
"o": [
"Une ligne horizontale sur le graphique par opérateur révèle un effet opérateur",
"Des lignes d'opérateurs qui se croisent révèlent une interaction opérateur/pièce",
"Un point hors limites sur la carte des étendues révèle un manque de constance dans la répétition des mesures",
"La carte des étendues doit avoir au moins 50 % de points hors limites",
"Des lignes d'opérateurs parallèles révèlent une interaction opérateur/pièce"
],
"a": [
1,
2
],
"p": [
477
],
"e": "La carte R doit toujours rester dans les limites. Lignes parallèles : un opérateur mesure toujours plus haut. Lignes croisées : interaction. Ligne horizontale : pas d'influence de l'opérateur (p. 477).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N142",
"src": "AJOUT",
"phase": "MES",
"q": "Pourquoi Minitab et le cours préfèrent-ils la méthode ANOVA à la méthode X̄-R pour une étude R&R croisée ?",
"o": [
"Elle convient aussi aux essais destructifs, où la pièce n'est mesurée qu'une fois",
"Elle donne toujours un %R&R plus faible",
"Elle ne demande qu'un seul opérateur",
"Elle sépare l'effet de l'opérateur et l'interaction opérateur/pièce"
],
"a": [
3
],
"p": [
474
],
"e": "Avec l'ANOVA, la reproductibilité est scindée en « opérateur » et « interaction opérateur × pièce » : la méthode est plus juste et plus riche (p. 474).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N143",
"src": "AJOUT",
"phase": "MES",
"q": "Méthode de Charbonneau : 10 pièces, 3 contrôleurs, cote 10,025 ± 0,02 mm, R̄ = 0,001 mm, d2 = 1,693. Quelles conclusions ? (2 réponses)",
"o": [
"Cmc ≈ 11,3 : le moyen de mesure est capable",
"L'indice Ici doit dépasser 25 % pour accepter le moyen",
"Cmc ≈ 5,6, car l'intervalle de tolérance vaut 0,02",
"L'indice Ici vaut environ 9 %, sous la limite de 25 %",
"Cmc ≈ 0,09 : le moyen de mesure n'est pas capable"
],
"a": [
0,
3
],
"p": [
401,
402
],
"e": "σ = 0,001 / 1,693 = 0,00059 ; dispersion = 6σ = 0,00354 ; IT = 0,04 (± 0,02). Cmc = 0,04 / 0,00354 ≈ 11,3 > 4. Ici = 0,00354 / 0,04 ≈ 8,9 % < 25 % (p. 401).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N144",
"src": "AJOUT",
"phase": "MES",
"q": "Un procédé a z = 6 et se dérègle de 1,5σ vers la tolérance inférieure. À quelles distances de la moyenne se trouvent alors les tolérances ?",
"o": [
"4,5σ de chaque côté",
"3σ pour TI et 9σ pour TS",
"4,5σ pour TI et 7,5σ pour TS",
"6σ de chaque côté"
],
"a": [
2
],
"p": [
535,
534
],
"e": "6 − 1,5 = 4,5σ côté TI et 6 + 1,5 = 7,5σ côté TS. C'est l'aire au-delà de 4,5σ qui donne les 3,4 ppm (p. 535).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N145",
"src": "AJOUT",
"phase": "MES",
"q": "D'où viennent les 3,4 ppm associés au niveau 6 sigma ?",
"o": [
"De la différence entre Cp et Pp",
"De l'aire hors de ± 6σ pour un procédé parfaitement centré",
"De la prise en compte d'un déréglage de 1,5σ non détecté",
"De l'incertitude du système de mesure"
],
"a": [
2
],
"p": [
534,
1034
],
"e": "On se pénalise de 1,5σ, car le processus peut se dérégler sans que l'on s'en rende compte (p. 534). Un procédé centré à ± 6σ aurait bien moins de 3,4 ppm.",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N146",
"src": "AJOUT",
"phase": "MES",
"q": "Un procédé a Cp = 1,8 et Cpk = 0,7. Quelle action est la plus logique ?",
"o": [
"Réduire d'abord la dispersion",
"Recentrer la moyenne sur la cible",
"Ne rien faire, car Cp est supérieur à 1,33",
"Changer de machine, car le procédé est trop dispersé"
],
"a": [
1
],
"p": [
789,
788
],
"e": "Cp > 1,33 : la dispersion est bonne. Cpk < 1 : le procédé est mal centré (indicateur de centrage, p. 789). On règle la position.",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N147",
"src": "AJOUT",
"phase": "MES",
"q": "Quelle situation est impossible ?",
"o": [
"Cpk = 1,5 et Cp = 1,2",
"Cp = 1,2 et Cpk = 1,2",
"Cp = 1,5 et Cpk = 1,2",
"Cp = 1,5 et Cpk = −0,2"
],
"a": [
0
],
"p": [
788
],
"e": "Cpk ≤ Cp toujours, avec égalité si le procédé est centré. Un Cpk négatif est possible : la moyenne est alors hors tolérance (p. 788).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N148",
"src": "AJOUT",
"phase": "MES",
"q": "Que mesurent Cm et Cmk, par rapport à Cp et Cpk ?",
"o": [
"La dispersion globale du processus avec ses 5M, avec un seuil plus souple (> 1,33)",
"La dispersion à long terme, avec un seuil plus souple (> 1)",
"La dispersion instantanée de la machine, avec un seuil plus exigeant (> 2)",
"La capabilité du moyen de mesure"
],
"a": [
2
],
"p": [
1033,
828
],
"e": "Cm et Cmk portent sur la seule machine, dans un contexte figé. On demande Cm et Cmk > 2, contre 1,33 ou 1,66 pour Cp et Cpk (p. 1033, p. 828).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N149",
"src": "AJOUT",
"phase": "MES",
"q": "Machine 1 : 40 pièces hors tolérance sur 1 000. Machine 2 : 0 pièce hors tolérance. Que dirait Taguchi pour choisir ?",
"o": [
"Les deux machines se valent si l'on trie les pièces",
"La machine 2 est forcément la meilleure : une pièce dans la tolérance ne cause aucune perte à personne",
"La machine 1 est meilleure si sa production est plus rapide",
"Le nombre de pièces hors tolérance ne suffit pas : il faut regarder l'écart à la cible et la dispersion"
],
"a": [
3
],
"p": [
768,
772,
774
],
"e": "Pour Taguchi, plus on s'éloigne du nominal, plus les pertes sont grandes, même dans la tolérance (p. 772). Il faut viser la cible et réduire la dispersion (p. 774).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N150",
"src": "AJOUT",
"phase": "MES",
"q": "Fonction de perte de Taguchi : l'écart à la cible passe de 0,1 à 0,3 mm. La perte est multipliée par :",
"o": [
"3",
"6",
"9",
"0, si la pièce reste dans la tolérance"
],
"a": [
2
],
"p": [
778
],
"e": "L = K(X − cible)² : la perte varie avec le carré de l'écart, donc 3² = 9 (p. 778). Être dans la tolérance n'annule pas la perte.",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N151",
"src": "AJOUT",
"phase": "MES",
"q": "Que signifie un intervalle de confiance à 95 % sur une moyenne ?",
"o": [
"95 % des individus de la population sont dans l'intervalle",
"95 % des prochaines mesures du processus tomberont dans l'intervalle, tant qu'il reste stable",
"Pour 19 échantillons sur 20 tirés de la même population, l'intervalle contient la vraie moyenne",
"La moyenne de l'échantillon a 95 % de chances d'être exacte"
],
"a": [
2
],
"p": [
962
],
"e": "L'intervalle de confiance porte sur le paramètre estimé (moyenne, proportion, écart type), pas sur les individus (p. 962).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N152",
"src": "AJOUT",
"phase": "MES",
"q": "Parmi ces données, lesquelles sont continues ? (2 réponses)",
"o": [
"Le poids d'une pièce",
"La taille des jantes : 15, 16, 17 ou 18 pouces",
"Le nombre de défauts sur un produit",
"Un indice de satisfaction de 0 à 10",
"Le temps mis pour fabriquer un produit"
],
"a": [
0,
4
],
"p": [
949
],
"e": "Le nombre de défauts et la taille des jantes sont discrets, même s'ils sont chiffrés. La satisfaction de 0 à 10 est ordinale (p. 949).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N153",
"src": "AJOUT",
"phase": "MES",
"q": "Y suit une loi normale. Peut-on en déduire que le processus est maîtrisé ?",
"o": [
"Non : un Y non normal révèle une cause spéciale, mais la réciproque est fausse",
"Oui : la normalité suffit à prouver la maîtrise",
"Non : un processus maîtrisé n'est jamais normal",
"Oui, si N est supérieur à 30 : un Y normal prouve l'absence de cause spéciale"
],
"a": [
0
],
"p": [
956,
894
],
"e": "« Réciproque fausse » (p. 956). La maîtrise demande 3 conditions : pas de dérive dans le temps, normalité et respect des spécifications (p. 894).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N154",
"src": "AJOUT",
"phase": "ANA",
"q": "Dix lancers de dé de chaque main : quelles conclusions tirer ? (2 réponses)",
"o": [
"L'intervalle de confiance contient 0, ce qui est cohérent avec la valeur de p",
"La main droite donne en moyenne des résultats plus élevés, c'est prouvé",
"On n'a pas la preuve d'une différence entre les deux mains",
"Il y a 76,8 % de chances que la main droite soit meilleure",
"Les deux moyennes sont égales, c'est prouvé"
],
"a": [
0,
2
],
"p": [
955,
970
],
"e": "p = 0,768 : le hasard explique facilement l'écart observé (p. 955). « Pas de preuve » ne veut pas dire « égalité prouvée » : l'échantillon peut être trop petit (p. 970).",
"hc": false,
"multi": true,
"dur": true,
"sortie": "Test t à 2 échantillons de MG et MD\n      N  Moyenne  EcTyp\nMG   10    3,90    1,85\nMD   10    4,100   0,994\n\nDifférence = µ (MG) - µ (MD)\nEstimation de la différence : -0,200\nIC à 95 % pour la différence : (-1,637 ; 1,237)\nValeur de T = -0,30   Valeur de p = 0,768   DL = 13"
},
{
"id": "N155",
"src": "AJOUT",
"phase": "ANA",
"q": "Test des variances selon les réacteurs (« Transmission »). Quelle conclusion est la bonne ?",
"o": [
"Les moyennes des réacteurs sont égales",
"Pas de preuve : les réacteurs 3 et 4 paraissent différents, sans que ce soit démontré",
"Au moins une variance diffère, car les deux valeurs de p sont inférieures à 0,10",
"Les réacteurs 3 et 4 ont des variances différentes, c'est prouvé"
],
"a": [
1
],
"p": [
919
],
"e": "0,098 et 0,086 sont supérieures à 0,05 : « rien de probant » (p. 919). Ce test porte sur les dispersions, pas sur les moyennes.",
"hc": false,
"multi": false,
"dur": true,
"sortie": "Test de l'égalité des variances : Transmission en fonction de Réacteur\nComparaisons multiples   Valeur de P  0,098\nTest de Levene           Valeur de P  0,086\n\nRéacteur    1       2       3       4\nEcTyp     0,4351  0,5006  0,3920  0,5830\nN           20      28      29      23"
},
{
"id": "N156",
"src": "AJOUT",
"phase": "ANA",
"q": "Groupes non normaux : le test des comparaisons multiples donne p = 0,03 et celui de Levene p = 0,09. Que conclure sur les variances ?",
"o": [
"Au moins une variance est différente : un seul des deux tests significatif suffit",
"Pas de différence : Levene est toujours prioritaire",
"Le test est invalide, car les groupes ne sont pas normaux",
"Rien : avec des groupes non normaux, il faut que les deux tests soient significatifs"
],
"a": [
0
],
"p": [
971
],
"e": "Si un groupe n'est pas normal, les deux tests sont complémentaires : un des deux p < 0,05 permet de conclure Ha (p. 971).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N157",
"src": "AJOUT",
"phase": "ANA",
"q": "Racine du lead time selon le code retouche (code 1, ou codes 2 et 3 regroupés). Que conclure ? (2 réponses)",
"o": [
"Le test de Welch est interdit, car les variances diffèrent",
"Les retouches expliquent 100 % du délai, puisque p = 0,000",
"Les dispersions des deux groupes sont différentes",
"Le groupe 2-3 a la plus grande dispersion",
"Les délais du groupe 2-3 sont en moyenne plus longs"
],
"a": [
2,
4
],
"p": [
938,
937
],
"e": "Levene p = 0,002 : variances différentes (0,68 contre 0,45, donc le groupe 1 est le plus dispersé). Welch p = 0,000 : moyennes différentes, 3,77 contre 2,49. R² ≈ 31 % : le reste vient d'autres causes (p. 938).",
"hc": false,
"multi": true,
"dur": true,
"sortie": "Test de l'égalité des variances : Levene, valeur de P = 0,002\n\nANOVA à un facteur contrôlé (test de Welch)\nRacine LeadTime en fonction de Code retouche recodé\nValeur F 321,42   Valeur de p 0,000\nR carré 31,44 %   R carré (prév) 30,89 %\nCode      N   Moyenne   EcTyp\n1       336    2,4929   0,6817\n2-3      54    3,7731   0,4480"
},
{
"id": "N158",
"src": "AJOUT",
"phase": "ANA",
"q": "Sur la racine du lead time, le test de Levene selon le code retouche donne p = 0,002. On le refait sur le lead time brut : que montre la comparaison ?",
"o": [
"La conclusion sur les variances change selon que Y est transformé ou non",
"Les retouches n'ont aucun effet sur le délai",
"Le premier test était faux, car Levene ne marche pas sur une racine",
"Les moyennes des deux groupes sont égales"
],
"a": [
0
],
"p": [
939,
938
],
"e": "Sur √Y : p = 0,002. Sur Y brut : p = 0,980, plus de différence de variances. Le cours souligne ce point : ce sont les conditions remplies par le Y normalisé qui permettent de conclure (p. 939).",
"hc": false,
"multi": false,
"dur": true,
"sortie": "Test de l'égalité des variances : Lead Time en fonction du Code retouche recodé\nCode      N   EcTyp\n1       336   3,37037\n2-3      54   3,32407\nComparaisons multiples   Valeur de P  0,899\nTest de Levene           Valeur de P  0,980"
},
{
"id": "N159",
"src": "AJOUT",
"phase": "ANA",
"q": "Khi² entre le code retouche et le produit. Où faut-il regarder pour interpréter ? (2 réponses)",
"o": [
"Nulle part : p = 0,000 signifie qu'il n'y a pas de lien",
"Le produit 2, car il a le plus de retouches 2-3",
"Le produit 1, car son effectif observé est presque égal à l'effectif attendu",
"Les produits 3 et 4 : leurs contributions au Khi² sont les plus fortes",
"Le produit 3 a plus de retouches 2-3 qu'attendu, le produit 4 en a moins"
],
"a": [
3,
4
],
"p": [
939,
976
],
"e": "p = 0,000 : les proportions diffèrent. On observe alors les contributions les plus élevées (p. 976) : produit 3 (13 observés pour 6,09 attendus) et produit 4 (4 pour 16,89) (p. 939).",
"hc": false,
"multi": true,
"dur": true,
"sortie": "Test d'association du Khi deux : Code retouche ; N° Produit\nLigne « retouches 2-3 »\nProduit           1      2      3      4      5      6\nObservé           5     14     13      4      8     10\nAttendu         5,12  11,22   6,09  16,89   8,58   6,09\nContribution    0,00   0,69   7,83   9,84   0,04   2,51\n\nKhi deux de Pearson 24,273   DL 5   Valeur de P 0,000"
},
{
"id": "N160",
"src": "AJOUT",
"phase": "ANA",
"q": "Khi² entre la taille de série et le produit. Quelle réaction est la bonne ?",
"o": [
"Regrouper des modalités ou collecter plus de données avant de conclure",
"Conclure à un lien : p = 0,000 est sans appel, quels que soient les effectifs attendus",
"Remplacer le Khi² par une étude R&R",
"Rejeter tout lien, car il y a trop de degrés de liberté"
],
"a": [
0
],
"p": [
932,
976
],
"e": "5 cellules ont un effectif attendu inférieur à 5 : la condition du Khi² n'est pas remplie. On collecte davantage ou on regroupe (p. 976).",
"hc": false,
"multi": false,
"dur": true,
"sortie": "Tableau de statistiques : Taille série ; N° Produit\nTest du Khi deux\n              Khi deux   DL   Valeur de P\nPearson        118,902   10         0,000\n5 cellules avec des dénombrements attendus inférieurs à 5."
},
{
"id": "N161",
"src": "AJOUT",
"phase": "ANA",
"q": "Khi² d'indépendance entre la taille de série (3 modalités) et le produit (6 modalités). Combien de degrés de liberté Minitab doit-il afficher ?",
"o": [
"17",
"9",
"10",
"18"
],
"a": [
2
],
"p": [
932,
972
],
"e": "(3 − 1) × (6 − 1) = 10, ce que confirme la sortie de la page 932.",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N162",
"src": "AJOUT",
"phase": "ANA",
"q": "ANOVA de la racine du lead time selon la charge de travail : p = 0,048, R² prévu = 0 %, résidus corrects. Quelle est la meilleure conclusion ?",
"o": [
"Il n'y a pas d'effet, puisque le R² prévu est nul",
"L'effet est significatif : la charge de travail est donc la cause principale du délai",
"Les résidus invalident le test",
"L'effet est significatif, mais ce facteur n'aide pas à prévoir le délai"
],
"a": [
3
],
"p": [
931,
985
],
"e": "p < 0,05 : une différence existe. Le R² prévu à 0 % dit que le modèle ne prédit rien pour de nouvelles observations (p. 985) : ce n'est pas un levier prioritaire (p. 931).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N163",
"src": "AJOUT",
"phase": "ANA",
"q": "Racine du lead time selon la lettre du lot (9 lettres). Quelles lectures sont justes ? (2 réponses)",
"o": [
"Toutes les lettres de lot ont des moyennes différentes",
"Le modèle prévoit bien le délai d'un nouveau lot",
"Au moins une lettre de lot a une moyenne différente",
"p = 0,001 signifie que la lettre explique 99,9 % de la variation",
"La lettre du lot explique une part très faible de la variation"
],
"a": [
2,
4
],
"p": [
934,
985
],
"e": "p = 0,001 : au moins une moyenne diffère. Mais le R² est de 6,8 % et le R² prévu de 2,1 % : ne pas confondre significatif et important (p. 934, p. 985).",
"hc": false,
"multi": true,
"dur": true,
"sortie": "ANOVA à un facteur contrôlé : Racine LeadTime en fonction de Lot lettre\nTest de Welch\nSource       DL Num   DL Dén   Valeur F   Valeur de p\nLot lettre        8  147,148       3,56         0,001\nR carré 6,82 %   R carré (ajust) 4,76 %   R carré (prév) 2,12 %"
},
{
"id": "N164",
"src": "AJOUT",
"phase": "ANA",
"q": "ANOVA des distances de quatre lanceurs : p = 0,000 et R² prévu = 35 %. Les résidus ne sont pas normaux et dépendent des valeurs ajustées. Que conclure ?",
"o": [
"Le R² prévu de 35 % suffit à valider le modèle",
"Il n'y a pas de différence, car les résidus ne sont pas normaux",
"Un lien semble exister, mais aucune conclusion formelle n'est possible",
"Les moyennes diffèrent, c'est prouvé, car p = 0,000"
],
"a": [
2
],
"p": [
984,
985
],
"e": "L'algorithme du cours : si les résidus ne sont pas corrects, « aucune conclusion formelle : un lien semble exister, analyses complémentaires nécessaires » (p. 985).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N165",
"src": "AJOUT",
"phase": "ANA",
"q": "Graphique « 4 en 1 » des résidus d'une régression : la droite de Henry affiche une valeur de P de 0,211. Que signifie-t-elle ?",
"o": [
"La régression n'est pas significative",
"On ne rejette pas la normalité des résidus",
"X n'explique que 21,1 % de Y",
"Les résidus dépendent des valeurs ajustées"
],
"a": [
1
],
"p": [
981
],
"e": "Piège signalé par le cours : cette valeur de p est celle du test d'Anderson-Darling sur les résidus, « pas la valeur de p du test de régression » (p. 981).",
"hc": false,
"multi": false,
"dur": true,
"sortie": "Diagrammes des valeurs résiduelles pour Prix K$\nDroite de Henry\n  N            518\n  AD           0,497\n  Valeur de P  0,211"
},
{
"id": "N166",
"src": "AJOUT",
"phase": "ANA",
"q": "ANOVA : quelles conditions les résidus doivent-ils remplir ? (3 réponses)",
"o": [
"Être stables dans le temps",
"Être normalement distribués",
"Avoir une moyenne égale à celle de Y",
"Être indépendants du niveau du facteur",
"Avoir des variances forcément égales entre groupes"
],
"a": [
0,
1,
3
],
"p": [
983,
981
],
"e": "Trois conditions : normalité, indépendance vis-à-vis du facteur, stabilité dans le temps. L'égalité des variances n'est pas obligatoire : on utilise le test de Welch (p. 983).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N167",
"src": "AJOUT",
"phase": "ANA",
"q": "Dans une ANOVA à un facteur, que vaut la « valeur ajustée » d'une observation ?",
"o": [
"La moyenne générale de toutes les données",
"L'écart entre la mesure et la moyenne générale",
"La moyenne de son groupe",
"La médiane de son groupe"
],
"a": [
2
],
"p": [
980
],
"e": "Valeur résiduelle = valeur observée − valeur ajustée, et la valeur ajustée est la moyenne du groupe (p. 980).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N168",
"src": "AJOUT",
"phase": "ANA",
"q": "« Transmission » en fonction du numéro de lot. À quoi sert cette régression, et que dit-elle ? (2 réponses)",
"o": [
"Elle prouve que le procédé est capable",
"Un R² de 0 % signifie que les données sont fausses",
"Elle cherche une dérive dans le temps, et n'en montre pas de linéaire",
"Elle ne détecterait pas forcément une variation cyclique",
"Elle montre que la transmission baisse nettement au fil des lots"
],
"a": [
2,
3
],
"p": [
916
],
"e": "p = 0,8, R² = 0 et pente quasi nulle : pas de dérive linéaire. Le cours précise que la méthode convient aux phénomènes linéaires (fatigue), pas aux cycles (p. 916).",
"hc": false,
"multi": true,
"dur": true,
"sortie": "Droite d'ajustement\nTransmission = 89,04 - 0,000226 Lot\nS 0,483010   R carré 0,0 %   R carré (ajust) 0,0 %\nValeur de p = 0,8\nRésidus : AD 0,322   Valeur de P 0,525"
},
{
"id": "N169",
"src": "AJOUT",
"phase": "ANA",
"q": "GLM du poids des baguettes. Quels facteurs garde-t-on dans le modèle d'après les valeurs de p ? (3 réponses)",
"o": [
"Les précipitations",
"Le type de farine",
"La quantité produite",
"Le boulanger",
"Le type de levure"
],
"a": [
1,
2,
3
],
"p": [
901,
902
],
"e": "On supprime les facteurs non significatifs (p ≥ 0,05) : levure (0,955) et précipitations (0,673). Farine, boulanger et quantité ont p = 0,000 (p. 901, p. 902).",
"hc": false,
"multi": true,
"dur": true,
"sortie": "Analyse de variance (extrait)\nSource               Valeur F   Valeur de p\nPrécipitation (mm)       0,18         0,673\nQté produite            24,48         0,000\nBoulanger               26,73         0,000\nType de farine          75,54         0,000\nType de levure           0,05         0,955\n\nR carré 74,64 %   R carré (ajust) 71,93 %   R carré (prév) 68,82 %"
},
{
"id": "N170",
"src": "AJOUT",
"phase": "ANA",
"q": "GLM du poids des baguettes : la quantité produite et le poids de pâte crue ont un FIV proche de 15. Que faut-il faire ?",
"o": [
"Retirer des facteurs un à un, jusqu'à ce que tous les FIV soient inférieurs à 5",
"Rien : le FIV ne concerne que les variables discrètes",
"Ajouter des facteurs pour faire baisser les FIV",
"Garder les deux : leur valeur de p de 0,000 est prioritaire, et un FIV élevé prouve un effet fort"
],
"a": [
0
],
"p": [
902,
903
],
"e": "FIV > 5 : ces X sont corrélés entre eux. On retire des facteurs jusqu'à ce que tous les FIV passent sous 5 (p. 903).",
"hc": false,
"multi": false,
"dur": true,
"sortie": "Terme                     Coeff   Valeur de p     FIV\nQté produite           -0,04827         0,000   14,78\nPoids de pâte crue       0,1764         0,000   14,51\nTempérature matin       -0,0823         0,333    1,33"
},
{
"id": "N171",
"src": "AJOUT",
"phase": "ANA",
"q": "Un GLM sur le lead time affiche un R² prévu de 97 %, mais des résidus non normaux et liés aux valeurs ajustées. Quel est le verdict du cours ?",
"o": [
"Le modèle est validé grâce à son R² prévu",
"Il faut supprimer les observations gênantes jusqu'à valider les résidus",
"Il faut remplacer le GLM par une étude R&R",
"Le modèle n'est pas validé : il donne seulement des pistes de X"
],
"a": [
3
],
"p": [
926,
985
],
"e": "« GLM non validé (malgré un R² prévu de 97 %), des pistes de X intéressantes » (p. 926). Un R² élevé ne prouve pas que les hypothèses sont vérifiées (p. 985).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N172",
"src": "AJOUT",
"phase": "ANA",
"q": "Pourquoi le R² ajusté est-il plus prudent que le R² pour comparer deux modèles ?",
"o": [
"Il mesure la qualité des prévisions sur de nouvelles données",
"Il corrige la non-normalité des résidus",
"Il tient compte du nombre de X dans le modèle",
"Il est toujours supérieur au R²"
],
"a": [
2
],
"p": [
985
],
"e": "Plus il y a de X, plus le R² ajusté s'éloigne du R². La capacité de prévision, c'est le R² prévu (p. 985).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N173",
"src": "AJOUT",
"phase": "ANA",
"q": "ANOVA du poids selon le type de farine : p = 0, résidus non normaux, alors que le poids global est normal. Quelle est l'interprétation du cours ?",
"o": [
"Une autre cause spéciale, cachée jusque-là, agit encore sur le poids",
"Le type de farine n'a aucun effet",
"L'effet de la farine est annulé : seuls des résidus normaux révèlent un effet",
"L'ANOVA doit être remplacée par un Khi²"
],
"a": [
0
],
"p": [
889
],
"e": "En isolant la farine, la partie non expliquée devient non normale : il reste une cause spéciale, maintenant visible (p. 889).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N174",
"src": "AJOUT",
"phase": "ANA",
"q": "Khi² entre le boulanger et le jour de la semaine : p = 0. Bernard travaille surtout le dimanche et le lundi. Quel risque cela crée-t-il dans l'analyse du poids ?",
"o": [
"Aucun : le Khi² prouve que les deux facteurs sont indépendants",
"Obtenir un poids moyen négatif",
"Attribuer au boulanger un effet qui vient en fait du jour",
"Rendre la mesure du poids non répétable"
],
"a": [
2
],
"p": [
892,
883
],
"e": "Les deux X sont liés (p. 892). Une différence entre boulangers peut donc cacher un effet du jour : une corrélation n'est pas une cause (p. 883).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N175",
"src": "AJOUT",
"phase": "ANA",
"q": "Quelles affirmations sur la puissance d'un test sont justes ? (2 réponses)",
"o": [
"Plus elle est élevée, plus on risque d'accepter H0 à tort",
"Elle vaut 1 − β",
"Elle vaut 1 − α",
"C'est la probabilité de rejeter H0 quand H0 est fausse",
"Elle se calcule aussi pour les tests de normalité"
],
"a": [
1,
3
],
"p": [
912
],
"e": "Puissance = 1 − β : aptitude à détecter une différence réelle. Pas de calcul de puissance pour les tests de normalité (p. 912).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N176",
"src": "AJOUT",
"phase": "ANA",
"q": "Pour préparer un test t, on veut calculer la taille d'échantillon. Quelles valeurs prudentes faut-il saisir ?",
"o": [
"La moyenne de la population et la valeur de p visée",
"La plus grande différence et le plus grand écart type",
"La plus petite différence à détecter et le plus grand écart type",
"La plus petite différence à détecter et le plus petit écart type observé"
],
"a": [
2
],
"p": [
913
],
"e": "On renseigne les données « les plus contraignantes » : différence mini, écart type maxi, α = 0,05 (p. 913).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N177",
"src": "AJOUT",
"phase": "ANA",
"q": "Le tribunal acquitte un suspect qui est en réalité coupable (H0 : il est innocent). De quoi s'agit-il ?",
"o": [
"D'une conclusion juste",
"De la puissance du test",
"Du risque α : rejeter H0 alors qu'elle est vraie",
"Du risque β : garder H0 alors que Ha est vraie"
],
"a": [
3
],
"p": [
964,
947
],
"e": "Condamner un innocent = α ; acquitter un coupable = β (p. 964).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N178",
"src": "AJOUT",
"phase": "ANA",
"q": "Test de normalité avec N = 12 et p = 0,40. Que dit l'algorithme du cours ?",
"o": [
"Pas assez de données : il faut compléter les mesures",
"Il faut appliquer une transformation de Box-Cox",
"La normalité est acceptée",
"La normalité est rejetée"
],
"a": [
0
],
"p": [
956
],
"e": "N < 15 : pas assez de données. Entre 15 et 30 : voir le BB. Au-delà de 30 : les données suffisent (p. 956).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N179",
"src": "AJOUT",
"phase": "ANA",
"q": "Y est discret (conforme / non conforme) et X continu (température). Que propose le cours ? (2 réponses)",
"o": [
"Inverser X et Y pour revenir à un test classique",
"Un test de Levene",
"Une régression logistique",
"Une ANOVA avec Y comme réponse et X comme facteur",
"Un test t apparié"
],
"a": [
0,
2
],
"p": [
508,
966
],
"e": "Tableau du choix des tests : X continu et Y discret → régression logistique (p. 508), ou inverser X et Y (p. 966).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N180",
"src": "AJOUT",
"phase": "ANA",
"q": "La boîte à moustaches de l'équipe 3 est plus courte que les autres. Que peut-on affirmer ?",
"o": [
"L'équipe 3 a moins de mesures que les autres",
"Rien de définitif : c'est une hypothèse, à confirmer par un test d'égalité des variances",
"L'équipe 3 a la meilleure moyenne",
"L'équipe 3 a une dispersion plus faible : des boîtes de longueurs différentes suffisent à le prouver"
],
"a": [
1
],
"p": [
953,
965
],
"e": "Le graphique permet de faire une hypothèse. Seul le test confirme ou non (p. 953). Pour une étendue, il s'agit du test d'égalité des variances (p. 965).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N181",
"src": "AJOUT",
"phase": "ANA",
"q": "Pourquoi l'auteur du cours préfère-t-il l'ANOVA au test t, même pour deux groupes ?",
"o": [
"Elle ne demande jamais de vérifier les résidus",
"Elle compare les variances plutôt que les moyennes",
"Elle donne directement l'intervalle de confiance de la différence",
"Elle fournit aussi le R² prévu et l'analyse des résidus"
],
"a": [
3
],
"p": [
888
],
"e": "L'ANOVA est « plus riche » : résidus, dérive dans le temps, R² prévu. C'est le test t qui donne directement l'IC sur la différence (p. 888).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N182",
"src": "AJOUT",
"phase": "ANA",
"q": "Que peut-on conclure d'un diagramme multi-vari où une équipe se détache nettement ?",
"o": [
"L'équipe est la cause racine : le graphique le démontre statistiquement",
"La variation est forcément cyclique",
"Il n'y a pas d'interaction entre les facteurs",
"C'est une piste : seule une analyse de variance permet de conclure"
],
"a": [
3
],
"p": [
505,
502
],
"e": "Le multi-vari ne fournit pas de preuve statistique : seule l'ANAVAR permet de conclure (p. 505).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N183",
"src": "AJOUT",
"phase": "DEF",
"q": "Un client dit : « Je veux être servi vite au guichet. » Dans le tableau des CTQ, à quoi correspond « 5 minutes maximum » ?",
"o": [
"À la caractéristique",
"À la spécification",
"Au besoin",
"À l'exigence"
],
"a": [
1
],
"p": [
446
],
"e": "Besoin → exigence (être servi vite) → caractéristique (le temps d'attente) → spécification (la valeur limite : 5 min) (p. 446).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N184",
"src": "AJOUT",
"phase": "DEF",
"q": "Dans le tableau des CTQ (besoin, exigences, caractéristiques, spécification), qu'est-ce qu'une « caractéristique » ?",
"o": [
"La valeur cible exigée par le client",
"Ce qui permet de mesurer la satisfaction du client",
"Ce qui amène le client à utiliser le produit",
"La fonction que le produit doit remplir"
],
"a": [
1
],
"p": [
446
],
"e": "Besoin = raison d'être ; exigences = fonctions ; caractéristiques = critères mesurables ; spécification = niveau des critères (p. 446).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N185",
"src": "AJOUT",
"phase": "DEF",
"q": "Kano : pour une caractéristique donnée, une forte performance laisse le client indifférent et une faible performance le mécontente. Elle est :",
"o": [
"Attractive (séduction)",
"Obligatoire (« devrait être »)",
"Indifférente",
"Proportionnelle (performance)"
],
"a": [
1
],
"p": [
448
],
"e": "C'est la définition des caractéristiques obligatoires. L'attractive est l'inverse : indifférence si elle est absente, délice si elle est présente (p. 448).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N186",
"src": "AJOUT",
"phase": "DEF",
"q": "Kano : les réponses des utilisateurs sur une caractéristique sont incohérentes entre elles. Dans quelle catégorie la classer ?",
"o": [
"Questionnable",
"Opposée",
"Proportionnelle",
"Indifférente"
],
"a": [
0
],
"p": [
448
],
"e": "Questionnable = avis incohérents. Opposée = réponses contraires aux attentes du questionnaire (p. 448).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N187",
"src": "AJOUT",
"phase": "DEF",
"q": "Quels éléments font partie des 7 critères de sélection d'un projet 6 sigma ? (3 réponses)",
"o": [
"La solution a déjà été validée et chiffrée sur un autre site",
"Le projet s'appuie sur des données quantifiées",
"Le projet dure moins d'une semaine",
"Il n'y a pas de solution a priori",
"Les problèmes sont connus et compris par toute l'équipe"
],
"a": [
1,
3,
4
],
"p": [
436
],
"e": "Les 7 critères : perçu par le client, problème compris par l'équipe, objectifs SMART, pas de solution a priori, lien avec la stratégie, outils 6σ utiles, données quantifiées (p. 436).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N188",
"src": "AJOUT",
"phase": "DEF",
"q": "À quoi sert surtout le diagramme « Est / N'est pas » en phase Définir ?",
"o": [
"À ne pas adopter trop vite une solution et à faire apparaître des oppositions",
"À répartir les responsabilités dans l'équipe",
"À fixer, avec tout le groupe, ce qui entre dans le périmètre du projet et ce qui reste en dehors",
"À classer les attentes du client"
],
"a": [
0
],
"p": [
452,
454
],
"e": "Couplé au QQOQCP, il évite la solution a priori (p. 452). Le périmètre relève du « Dedans / Dehors » (p. 454).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N189",
"src": "AJOUT",
"phase": "DEF",
"q": "Dedans / Dehors : que fait le groupe d'un post-it sur lequel il n'y a pas de consensus ?",
"o": [
"Il le met « Dehors » par prudence, pour ne pas élargir le périmètre du projet",
"Il le retire du tableau",
"Il le place à la frontière, pour le clarifier et en rediscuter plus tard",
"Il laisse l'animateur trancher tout de suite"
],
"a": [
2
],
"p": [
454
],
"e": "Les post-it à la frontière sont clarifiés et rediscutés plus tard (p. 454).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N190",
"src": "AJOUT",
"phase": "DEF",
"q": "Quelle description correspond à la charte de projet dans le cours ?",
"o": [
"Un compte rendu rédigé à la clôture du projet",
"Un contrat entre le sponsor et le chef de projet, mis à jour à chaque phase",
"Un plan de contrôle destiné aux opérateurs",
"Un document signé par le sponsor, puis figé jusqu'à la clôture du projet"
],
"a": [
1
],
"p": [
456
],
"e": "La charte est un moyen de communication, un document de référence et un contrat. Elle est mise à jour à chaque phase (p. 456).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N191",
"src": "AJOUT",
"phase": "DEF",
"q": "Matrice des parties prenantes : que représentent l'intérêt et l'engagement ? (2 réponses)",
"o": [
"L'intérêt : les résultats du projet vont dans le sens de la partie prenante ou contre elle",
"L'engagement : la participation de la partie prenante au projet",
"L'intérêt : la capacité de la partie prenante à agir sur le coût, la qualité et le délai du projet",
"L'engagement : le budget qu'elle apporte",
"L'intérêt se note toujours de 0 à 5"
],
"a": [
0,
1
],
"p": [
445
],
"e": "Intérêt de −5 (contre) à +5 (vers) ; engagement de 0 à 5 ; la capacité à agir, c'est le pouvoir (p. 445).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N192",
"src": "AJOUT",
"phase": "DEF",
"q": "Dans l'exemple du cours, une association professionnelle a un pouvoir de 5, un intérêt de −5 et un engagement de 1. Quelle est la bonne approche ?",
"o": [
"L'associer au projet pour augmenter son intérêt ou son engagement",
"Demander au sponsor de l'exclure du projet",
"L'informer une fois la solution choisie, pour éviter les blocages",
"L'ignorer pour l'instant, car un engagement de 1 la rend inoffensive"
],
"a": [
0
],
"p": [
445
],
"e": "Il faut déplacer un maximum de parties prenantes à fort pouvoir vers la zone favorable. Dans l'exemple, l'action prévue est de l'associer au projet (p. 445).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N193",
"src": "AJOUT",
"phase": "DEF",
"q": "SIPOC d'un atelier de soudure : où placer « tôle » et « rebut » ?",
"o": [
"Tôle : Input ; rebut : Output",
"Tôle : Supplier ; rebut : Output",
"Tôle : Process ; rebut : Customer",
"Tôle : Input ; rebut : Process"
],
"a": [
0
],
"p": [
451
],
"e": "La tôle est une entrée, dont Ascométal est le fournisseur. Déchets, rebut et produit fini sont des sorties (p. 451).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N194",
"src": "AJOUT",
"phase": "DEF",
"q": "Quels sont les trois livrables de la phase Définir selon le cours ? (3 réponses)",
"o": [
"La description à haut niveau du processus ou du produit",
"L'étude de capabilité du processus et du moyen de mesure",
"Le plan de contrôle",
"La charte du projet",
"La synthèse de la voix du client et des parties prenantes"
],
"a": [
0,
3,
4
],
"p": [
443
],
"e": "La capabilité appartient à Mesurer, le plan de contrôle à Maîtriser (p. 443).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N195",
"src": "AJOUT",
"phase": "DEF",
"q": "Pourquoi un questionnaire fermé est-il risqué au tout début d'un projet ?",
"o": [
"Il coûte toujours plus cher et prend plus de temps que des entretiens",
"Ses réponses ne peuvent pas être comptées",
"Il est interdit par la norme NF X06-091",
"On n'en sait pas encore assez pour poser les bonnes questions"
],
"a": [
3
],
"p": [
950
],
"e": "« Au départ, vous n'en savez pas assez pour pouvoir exploiter un questionnaire fermé. » L'entretien aide à comprendre et à préparer l'enquête (p. 950).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N196",
"src": "AJOUT",
"phase": "DEF",
"q": "Selon le cours, quelle phrase résume le lien entre coûts et qualité ?",
"o": [
"Qualité et coûts évoluent sans lien",
"S'intéresser à la qualité fait diminuer les coûts",
"S'intéresser aux coûts fait augmenter la qualité",
"Améliorer la qualité augmente toujours les coûts"
],
"a": [
1
],
"p": [
526
],
"e": "« Si vous vous intéressez aux coûts, la qualité diminue. Si vous vous intéressez à la qualité, les coûts diminuent. » (p. 526)",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N197",
"src": "AJOUT",
"phase": "MGT",
"q": "Quelle définition correspond au Jidoka ?",
"o": [
"La machine distingue une pièce non conforme et s'arrête sans qu'un opérateur la surveille",
"Le signal d'un poste aval autorise la production",
"L'équipe revient sur ses erreurs pour en tirer des leçons",
"Le volume et le mix de production sont lissés sur une période fixe pour éviter les gros lots"
],
"a": [
0
],
"p": [
257
],
"e": "Jidoka = « autonomation », l'automatisation avec une touche d'intelligence humaine. Les autres définitions : Heijunka, Kanban, Hansei (p. 257).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N198",
"src": "AJOUT",
"phase": "MGT",
"q": "Quelles sont les deux fonctions d'un kanban ? (2 réponses)",
"o": [
"Autoriser le déplacement des produits (kanban de prélèvement)",
"Mesurer le TRS du poste",
"Calculer le stock de sécurité",
"Prévoir la demande à long terme et planifier la capacité des postes",
"Autoriser la fabrication (kanban de production)"
],
"a": [
0,
4
],
"p": [
257
],
"e": "Kanban de production et kanban de prélèvement (p. 257).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N199",
"src": "AJOUT",
"phase": "MGT",
"q": "Quelle est la différence entre un système « milkman » et un système kanban ?",
"o": [
"Le milkman réapprovisionne une fois la dernière pièce prise, sans calcul de stock de sécurité",
"Le milkman demande un calcul plus précis du stock de sécurité et de la quantité à réapprovisionner",
"Le milkman ne concerne que les produits finis",
"Le milkman fonctionne en flux poussé, piloté par le MRP"
],
"a": [
0
],
"p": [
258
],
"e": "Le milkman est proche du kanban, mais moins élaboré : il met en évidence les manquants et réduit le temps de rupture (p. 258).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N200",
"src": "AJOUT",
"phase": "MGT",
"q": "Quelle est la différence entre le « pace maker » et le goulot ?",
"o": [
"Le pace maker donne le rythme ; le goulot limite l'écoulement par manque de capacité",
"Le goulot donne le rythme de toute la chaîne ; le pace maker limite l'écoulement vers l'aval",
"Ce sont deux noms pour le même poste",
"Le pace maker est toujours le dernier poste de la ligne"
],
"a": [
0
],
"p": [
258
],
"e": "Le cours met en garde contre la confusion entre procédé « cadenceur » et procédé « goulet » (p. 258).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N201",
"src": "AJOUT",
"phase": "MGT",
"q": "L'archivage obligatoire des factures est :",
"o": [
"Un gaspillage à supprimer immédiatement",
"Une valeur ajoutée",
"Une non-valeur ajoutée obligatoire",
"Une surproduction"
],
"a": [
2
],
"p": [
631
],
"e": "C'est l'exemple du cours : une tâche sans valeur pour le client, mais nécessaire à l'entreprise. On optimise son temps de traitement (p. 631).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N202",
"src": "AJOUT",
"phase": "MGT",
"q": "Quel est le bon enchaînement du principe des 5S ?",
"o": [
"Nettoyer pour inspecter, inspecter pour détecter, détecter pour corriger",
"Trier pour corriger, corriger pour nettoyer, nettoyer pour standardiser",
"Inspecter pour nettoyer, nettoyer pour ranger, ranger pour trier",
"Détecter pour nettoyer, nettoyer pour corriger, corriger pour inspecter"
],
"a": [
0
],
"p": [
632
],
"e": "Principe de la fiche 5S : le nettoyage sert à inspecter, donc à prévenir les pannes (p. 632).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N203",
"src": "AJOUT",
"phase": "MGT",
"q": "Quelles affirmations décrivent le SMED ? (2 réponses)",
"o": [
"On commence par distinguer les opérations internes et externes",
"La première étape est d'investir dans un outillage plus rapide",
"Le changement se mesure de la dernière pièce bonne à la première pièce bonne",
"Le changement se mesure de l'arrêt de la machine à son redémarrage, réglages exclus",
"Une opération interne se fait pendant que la machine tourne"
],
"a": [
0,
2
],
"p": [
258
],
"e": "Interne = machine à l'arrêt. On commence par l'organisation, sans investissement, puis on transforme l'interne en externe et on rationalise (p. 258).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N204",
"src": "AJOUT",
"phase": "MGT",
"q": "Dans le PDCA, que recouvre l'étape « Act » (ou « Adjust ») ?",
"o": [
"Suivre et tester les résultats obtenus, puis les comparer à ceux de la situation initiale",
"Ancrer l'amélioration pour ne pas revenir en arrière, ou ajuster le plan si le problème persiste",
"Réaliser les actions prévues",
"Planifier les ressources nécessaires"
],
"a": [
1
],
"p": [
258
],
"e": "Do = réaliser ; Check = comparer ; Plan = préparer ; Act = modifier les règles ou ajuster le plan (p. 258).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N205",
"src": "AJOUT",
"phase": "MGT",
"q": "Quel outil met en évidence les déplacements inutiles dans un atelier ?",
"o": [
"La Heijunka box",
"Le diagramme spaghetti",
"Le Hansei",
"L'analyse ABC"
],
"a": [
1
],
"p": [
256,
640
],
"e": "Le diagramme spaghetti représente les flux physiques sur un plan. La Heijunka box nivelle volumes et mix, l'ABC segmente les articles, le Hansei est un retour critique (p. 256, p. 640).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N206",
"src": "AJOUT",
"phase": "MGT",
"q": "Quels avantages le cours attribue-t-il au FIFO ? (2 réponses)",
"o": [
"Il lutte contre la péremption",
"Il supprime tout besoin d'organisation physique",
"Il est nécessaire au flux tiré",
"Il permet aux flux de se croiser",
"Il augmente la taille des lots"
],
"a": [
0,
2
],
"p": [
638,
256
],
"e": "Le FIFO garantit des flux qui ne se croisent pas. Son inconvénient est de demander une organisation physique adaptée (p. 638).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N207",
"src": "AJOUT",
"phase": "MGT",
"q": "Théorie des contraintes : on gagne une heure sur un poste qui n'est pas le goulot. Quel est l'effet sur le débit du système ?",
"o": [
"Le débit augmente d'une heure de production",
"Le goulot se déplace forcément",
"Le débit augmente de la moitié",
"Aucun : un gain sur un non-goulot est un leurre"
],
"a": [
3
],
"p": [
683,
684
],
"e": "Une heure gagnée hors goulot ne change pas le débit ; une heure perdue au goulot est perdue pour tout le système (p. 683, p. 684).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N208",
"src": "AJOUT",
"phase": "MGT",
"q": "Calcul du takt time : quel temps faut-il mettre au numérateur ?",
"o": [
"Le temps de traversée du produit",
"Le temps total de 24 heures",
"Le temps d'ouverture hors pauses",
"Le temps de cycle du goulot"
],
"a": [
2
],
"p": [
633
],
"e": "Takt = temps d'ouverture (hors pauses) / demande client. Il dépend du client, pas de la machine (p. 633).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N209",
"src": "AJOUT",
"phase": "MGT",
"q": "Quel ordre de lecture est celui d'un A3 ?",
"o": [
"Contexte, objectifs, problème, plan d'action, causes probables, mesures possibles, contrôle des résultats",
"Contexte, problème, objectifs, causes, mesures possibles, plan d'action, contrôle des résultats",
"Problème, plan d'action, causes, contexte, objectifs, contrôle",
"Objectifs, contrôle, contexte, problème, mesures, causes"
],
"a": [
1
],
"p": [
255
],
"e": "L'A3 se lit du haut à gauche au bas à droite et « raconte » la démarche dans l'ordre (p. 255).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N210",
"src": "AJOUT",
"phase": "IMP",
"q": "AMDEC : quelles règles de cotation sont justes ? (2 réponses)",
"o": [
"Plus le moyen de détection en place est efficace, plus la note de détection est forte",
"La gravité dépend de la fréquence d'apparition",
"Plus la défaillance risque de passer inaperçue, plus la note de détection est forte",
"La gravité dépend de l'effet, pas de la cause",
"La fréquence est celle de l'effet chez le client"
],
"a": [
2,
3
],
"p": [
291
],
"e": "G : la cause n'a pas d'incidence sur la gravité. F : probabilité que la cause apparaisse et entraîne le mode. ND : note forte si le risque de ne pas détecter est grand (p. 291).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N211",
"src": "AJOUT",
"phase": "IMP",
"q": "Trois modes de défaillance : A (F2, G4, D4), B (F4, G2, D3), C (F1, G4, D4). Seuil de criticité : 20. Lesquels traiter, et dans quel ordre ?",
"o": [
"A, C puis B",
"A puis B",
"B seulement, car sa fréquence est la plus forte",
"A, puis C, car ils ont la même gravité"
],
"a": [
1
],
"p": [
292
],
"e": "IPR : A = 32, B = 24, C = 16. Au-delà du seuil de 20, on agit sur A puis B. Plus l'IPR est élevé, plus le problème est prioritaire (p. 292).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N212",
"src": "AJOUT",
"phase": "IMP",
"q": "Matrice de criticité du cours : une défaillance « occasionnelle » aux conséquences « critiques » est classée :",
"o": [
"Négligeable",
"Acceptable",
"Indésirable",
"Inacceptable"
],
"a": [
2
],
"p": [
295
],
"e": "Ligne « Occasionnel » : acceptable, indésirable, indésirable, inacceptable (p. 295).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N213",
"src": "AJOUT",
"phase": "IMP",
"q": "Quels paramètres une matrice de criticité utilise-t-elle ?",
"o": [
"La gravité et la détection",
"La fréquence et la gravité",
"La fréquence, la gravité et la détection",
"Le coût et la faisabilité"
],
"a": [
1
],
"p": [
294
],
"e": "La matrice de criticité ne fait intervenir que F et G ; l'IPR en utilise trois (p. 294).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N214",
"src": "AJOUT",
"phase": "IMP",
"q": "AMDEC : « la vanne reste ouverte » est un exemple de :",
"o": [
"Cause",
"Mode de défaillance",
"Effet",
"Moyen de détection"
],
"a": [
1
],
"p": [
284,
283
],
"e": "« Défaillance en position ouverte » est un mode générique (p. 284). Le mode est la manière dont le système cesse de fonctionner ou fonctionne mal (p. 283).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N215",
"src": "AJOUT",
"phase": "IMP",
"q": "Que se passe-t-il après la mise en œuvre des actions d'une AMDEC ?",
"o": [
"On relève le seuil de criticité",
"On archive l'AMDEC, qui n'est plus utile",
"On vérifie leur efficacité et on recalcule les criticités",
"On supprime de la grille les modes déjà traités et on la clôture"
],
"a": [
2
],
"p": [
639,
300
],
"e": "« Vérifier l'efficacité des actions et recalculer les criticités » (p. 639). Le plan d'action comporte une colonne « criticité après action » (p. 300).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N216",
"src": "AJOUT",
"phase": "IMP",
"q": "Quelle AMDEC choisir pour réduire les risques de produits non conformes liés à la fabrication ?",
"o": [
"L'AMDEC moyen de production",
"L'AMDEC produit",
"L'AMDEC fonctionnelle du client",
"L'AMDEC processus"
],
"a": [
3
],
"p": [
271
],
"e": "Produit : conception. Processus : procédé de fabrication. Moyen de production : sécurité et disponibilité des équipements (p. 271).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N217",
"src": "AJOUT",
"phase": "IMP",
"q": "Quelles étapes suivent la réalisation des essais, dans la validation d'une solution ?",
"o": [
"Réaliser l'AMDEC de toutes les solutions, calculer les capabilités, puis fixer les X",
"Fixer les X, refaire des essais de confirmation, calculer les nouvelles capabilités",
"Mettre à jour la voix du client, puis refaire le SIPOC",
"Déployer partout, puis mesurer les gains"
],
"a": [
1
],
"p": [
518
],
"e": "Ordre de la synthèse : essais, X fixés, essais de confirmation, nouvelles capabilités ; l'AMDEC vient ensuite, sur la solution retenue (p. 518).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N218",
"src": "AJOUT",
"phase": "IMP",
"q": "Sur quels critères la synthèse du cours sélectionne-t-elle les solutions ? (3 réponses)",
"o": [
"L'effet",
"L'économie",
"La faisabilité",
"L'ancienneté de l'idée",
"Le nombre de personnes qui l'ont proposée"
],
"a": [
0,
1,
2
],
"p": [
518
],
"e": "Effet : cela résout-il le problème ? Faisabilité : est-ce techniquement faisable ? Économie : à quel coût ? (p. 518)",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N219",
"src": "AJOUT",
"phase": "IMP",
"q": "Vote pondéré rapide : que fait-on d'une idée sur laquelle les avis sont partagés ?",
"o": [
"On en rediscute avant de décider",
"On l'adopte par défaut, pour avancer",
"On l'abandonne",
"On double son poids"
],
"a": [
0
],
"p": [
375
],
"e": "Unanimité : adoptée. Presque pas de vote : abandonnée. Avis partagés : nouvelles discussions (p. 375).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N220",
"src": "AJOUT",
"phase": "IMP",
"q": "Quelle méthode, fondée sur des mots clés (« aucun », « plus », « moins »…), s'applique à la pression, à la température ou au débit ?",
"o": [
"HACCP",
"Matrice de Pugh",
"HAZOP",
"HFMEA"
],
"a": [
2
],
"p": [
302
],
"e": "HAZOP : mots clés appliqués à des paramètres physiques. HACCP : points critiques en agroalimentaire. HFMEA : santé (p. 302).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N221",
"src": "AJOUT",
"phase": "IMP",
"q": "Technique de l'inversion, plan d'expériences, AMDEC, gestion de projet : dans quel ordre la phase Améliorer les mobilise-t-elle ?",
"o": [
"Plan d'expériences, inversion, AMDEC, gestion de projet",
"Inversion, AMDEC, plan d'expériences, gestion de projet",
"Inversion, plan d'expériences, AMDEC, gestion de projet",
"AMDEC, inversion, gestion de projet, plan d'expériences"
],
"a": [
2
],
"p": [
517
],
"e": "1. Imaginer des solutions ; 2. expérimenter pour valider ; 3. analyser les risques ; 4. planifier (p. 517).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N222",
"src": "AJOUT",
"phase": "CTL",
"q": "Lots de 50 articles, 20 % de non-conformes en moyenne. Quelles sont les limites d'une carte np ?",
"o": [
"Environ 0,03 et 0,37",
"0 et 20",
"Environ 1,5 et 18,5",
"Environ 7,2 et 12,8"
],
"a": [
2
],
"p": [
827,
823
],
"e": "np̄ = 10 ; 3√(10 × 0,8) ≈ 8,5, donc 1,5 et 18,5 (p. 827). Les valeurs 0,03 et 0,37 sont celles d'une carte p : une proportion, pas un nombre.",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N223",
"src": "AJOUT",
"phase": "CTL",
"q": "4 000 articles présentent 1 290 défauts, et un article peut en avoir plusieurs. On prélève des lots de taille constante. Quelle carte choisir ?",
"o": [
"Carte c",
"Carte np",
"Carte p",
"Carte u"
],
"a": [
0
],
"p": [
823,
792
],
"e": "On compte des non-conformités (défauts), pas des articles non conformes, avec un échantillon constant : carte c. Taille variable : carte u (p. 792).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N224",
"src": "AJOUT",
"phase": "CTL",
"q": "Quelle loi justifie les limites des cartes aux attributs ? (2 réponses)",
"o": [
"Poisson pour np et p",
"Binomiale pour np et p",
"Poisson pour c et u",
"Student pour toutes les cartes",
"Binomiale pour c et u"
],
"a": [
1,
2
],
"p": [
824
],
"e": "Articles non conformes : loi binomiale. Non-conformités : loi de Poisson, où σ = √λ, d'où le 3√c̄ (p. 824).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N225",
"src": "AJOUT",
"phase": "CTL",
"q": "Probabilité de détecter un déréglage dès le premier échantillon. Quelle lecture du tableau est juste ? (2 réponses)",
"o": [
"Avec n = 5, un déréglage de 1σ est détecté dès le premier point dans environ 78 % des cas",
"Avec n = 1, on détecte mieux qu'avec n = 5",
"Augmenter n améliore la détection à déréglage égal",
"Avec n = 5, un déréglage de 1σ passe inaperçu dans environ 78 % des cas",
"Le tableau donne le risque α"
],
"a": [
2,
3
],
"p": [
818,
817
],
"e": "Le tableau donne 1 − β. Pour n = 5 et k = 1 : 22,4 % de détection, donc β ≈ 77,6 % (p. 818).",
"hc": false,
"multi": true,
"dur": true,
"sortie": "Probabilité (en %) de détecter un déréglage de k écarts types\n  k      0,5     1    1,5     2    2,5\nn = 1    0,6   2,3    6,7  15,9   30,8\nn = 4    2,3  15,9   50,0  84,1   97,7\nn = 5    3,0  22,4   63,7  92,9   99,5"
},
{
"id": "N226",
"src": "AJOUT",
"phase": "CTL",
"q": "Un point sort des limites, on règle la machine, alors qu'elle était bien réglée. De quel risque s'agit-il ?",
"o": [
"Le risque β, dit risque client",
"Le risque β, dit risque fournisseur",
"Le risque α, dit risque client",
"Le risque α, dit risque fournisseur"
],
"a": [
3
],
"p": [
811
],
"e": "α : conclure à un déréglage qui n'existe pas (fournisseur). β : ne pas voir un vrai déréglage (client) (p. 811).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N227",
"src": "AJOUT",
"phase": "CTL",
"q": "Huit points consécutifs de la carte des étendues sont sous la moyenne. Quelle est la bonne réaction ?",
"o": [
"Régler le procédé de l'écart moyen",
"Chercher l'origine de l'amélioration pour la maintenir",
"Ne rien faire : aucun point n'est hors limites",
"Augmenter la dispersion pour revenir à la moyenne"
],
"a": [
1
],
"p": [
1038
],
"e": "Sur la carte R, une tendance inférieure signifie que la capabilité machine s'améliore. Régler de l'écart moyen, c'est la règle de la carte des moyennes (p. 1038).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N228",
"src": "AJOUT",
"phase": "CTL",
"q": "Carte des moyennes : huit points consécutifs au-dessus de la moyenne, tous dans les limites. Que faire ?",
"o": [
"Régler de l'écart entre le dernier point et la cible",
"Recalculer les limites sur ces huit points",
"Continuer à produire : aucun point n'est hors des limites de contrôle",
"Régler le procédé de l'écart moyen entre la tendance et la cible"
],
"a": [
3
],
"p": [
1038
],
"e": "Plus de 7 points du même côté : on règle de l'écart moyen. L'écart du dernier point sert pour un point hors limites ou une série croissante (p. 1038).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N229",
"src": "AJOUT",
"phase": "CTL",
"q": "Quelles étapes précèdent la mise en place des cartes de contrôle en production ? (2 réponses)",
"o": [
"Attendre l'apparition d'une cause spéciale",
"Observer le procédé avec une carte sans limites",
"Supprimer les prélèvements pour ne pas gêner la production",
"Vérifier la capabilité et, au besoin, améliorer d'abord le procédé",
"Fixer les limites de contrôle égales aux tolérances du client"
],
"a": [
1,
3
],
"p": [
828
],
"e": "Observation (normalité), capabilité (Cp et Cpk > 1,66 ; Cm et Cmk > 2), amélioration si besoin, puis calcul des limites (p. 828).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N230",
"src": "AJOUT",
"phase": "CTL",
"q": "Un procédé est réglé en moyenne une fois toutes les 8 heures. Quelle fréquence de prélèvement minimale respecte la règle empirique du cours ?",
"o": [
"Toutes les 2 heures",
"Toutes les 8 heures",
"Une fois par semaine",
"Toutes les 4 heures"
],
"a": [
0
],
"p": [
819
],
"e": "Le prélèvement doit être au moins 4 fois plus fréquent que les actions correctives : 8 h / 4 = 2 h (p. 819).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N231",
"src": "AJOUT",
"phase": "CTL",
"q": "Expérience de Deming sur le lanceur : quelle leçon en tirer ?",
"o": [
"La dispersion n'a pas d'importance si la moyenne est bonne",
"Il faut corriger le réglage après chaque pièce, de l'écart mesuré, pour rester sur la cible",
"Un procédé bien réglé ne varie plus",
"Décider ou régler à partir d'une seule mesure est irréaliste : il faut un échantillon"
],
"a": [
3
],
"p": [
420,
419
],
"e": "« Régler une machine ou décider à partir d'une mesure est irréaliste. » On raisonne en position ET en dispersion (p. 420).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N232",
"src": "AJOUT",
"phase": "CTL",
"q": "Que faut-il faire pour standardiser une solution, d'après la synthèse du cours ? (2 réponses)",
"o": [
"Refaire la charte du projet",
"Interdire toute modification du nouveau standard, même si un point demande un effort particulier",
"Laisser chaque opérateur choisir sa méthode",
"Réaliser un audit de poste pour repérer les écarts entre le standard et la pratique",
"Mettre en place des indicateurs de performance"
],
"a": [
3,
4
],
"p": [
555
],
"e": "Simplifier (audit de poste, points mal formalisés), puis pérenniser (documentation, bonnes pratiques, indicateurs) (p. 555).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N233",
"src": "AJOUT",
"phase": "CTL",
"q": "Dans la phase Contrôler, sur quoi place-t-on les limites de contrôle et sur quoi suit-on la capabilité ?",
"o": [
"Limites de contrôle sur les tolérances du client, capabilité sur les X",
"Les deux sur Y uniquement",
"Limites de contrôle sur Y, capabilité sur les X",
"Limites de contrôle sur les X critiques, capabilité sur Y"
],
"a": [
3
],
"p": [
554
],
"e": "On définit le contrôle de chaque X et ses limites, puis on recalcule les capabilités sur la caractéristique Y (p. 554).",
"hc": false,
"multi": false,
"dur": true
},
{
"id": "N234",
"src": "AJOUT",
"phase": "CTL",
"q": "Quel est l'inconvénient du contrôle par attributs par rapport au contrôle par mesure ? (2 réponses)",
"o": [
"Il est moins riche en information",
"Il ne permet pas de distinguer les causes spéciales",
"Il exige des critères de non-conformité clairs",
"Il impose un contrôle à 100 %",
"Il coûte toujours plus cher"
],
"a": [
0,
2
],
"p": [
822,
821
],
"e": "Moins riche et dépendant de critères clairs (p. 822). Il sert justement à réduire le coût ou à compter quand on ne peut pas mesurer (p. 821).",
"hc": false,
"multi": true,
"dur": true
},
{
"id": "N235",
"src": "AJOUT",
"phase": "MGT",
"q": "Une ligne contient 240 pièces en cours et en sort 40 par heure. Quel est le temps de traversée ?",
"o": [
"6 h",
"0,17 h",
"9 600 h",
"4 h"
],
"a": [
0
],
"p": [
12
],
"e": "Loi de Little : temps de traversée = en-cours / débit = 240 / 40 = 6 h (p. 12).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N236",
"src": "AJOUT",
"phase": "MGT",
"q": "Un service traite 100 affaires par an sur 250 jours ouvrés, avec 12 affaires en cours. Quel est le temps de traversée moyen ?",
"o": [
"30 jours",
"12 jours",
"2,5 jours",
"4,8 jours"
],
"a": [
0
],
"p": [
24,
12
],
"e": "Takt = 250 / 100 = 2,5 jours par affaire ; 12 × 2,5 = 30 jours (p. 24). 4,8 vient d'une multiplication par le débit (0,4) au lieu du takt.",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N237",
"src": "AJOUT",
"phase": "MGT",
"q": "Deux équipes de 8 h, 30 min de pause par équipe, demande de 900 pièces par jour. Quel est le takt time ?",
"o": [
"1 min",
"1,07 min",
"0,94 min",
"0,5 min"
],
"a": [
0
],
"p": [
633
],
"e": "Temps d'ouverture hors pauses : 2 × (480 − 30) = 900 min. 900 / 900 = 1 min (p. 633). 1,07 min oublie de retirer les pauses.",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N238",
"src": "AJOUT",
"phase": "MGT",
"q": "Ouverture 480 min, dont 60 min de pause et de maintenance préventive. La machine produit 600 pièces bonnes, au temps de cycle de référence de 0,5 min. Quels sont le TRS et le TRG ?",
"o": [
"TRS ≈ 80 %, TRG ≈ 63 %",
"TRS ≈ 63 %, TRG ≈ 71 %",
"TRS ≈ 71 %, TRG ≈ 63 %",
"TRS ≈ 71 %, TRG ≈ 71 %"
],
"a": [
2
],
"p": [
714
],
"e": "Temps utile = 600 × 0,5 = 300 min. Temps requis = 480 − 60 = 420 min. TRS = 300 / 420 ≈ 71,4 % ; TRG = 300 / 480 = 62,5 % (p. 714).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N239",
"src": "AJOUT",
"phase": "MGT",
"q": "Une machine fabrique 500 pièces, dont 50 non conformes, en 360 min de temps requis. Le temps de cycle de référence est de 0,6 min. Quel est le TRS ?",
"o": [
"90 %",
"83,3 %",
"75 %",
"67,5 %"
],
"a": [
2
],
"p": [
712,
714
],
"e": "Seules les pièces bonnes comptent : 450 × 0,6 / 360 = 75 % (p. 712). 83,3 % compte aussi les rebuts ; 90 % est le seul taux de qualité.",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N240",
"src": "AJOUT",
"phase": "MGT",
"q": "Disponibilité 90 %, performance 80 %, qualité 95 %. Quel est le TRS ?",
"o": [
"80 %",
"65 %",
"68,4 %",
"88,3 %"
],
"a": [
2
],
"p": [
715
],
"e": "TRS = 0,90 × 0,80 × 0,95 = 68,4 % (p. 715). On multiplie les taux, on n'en fait pas la moyenne (88,3 %).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N241",
"src": "AJOUT",
"phase": "MGT",
"q": "Takt time de 1,2 min et TRS de 75 %. Quel temps de cycle cible (TCT) permet de suivre le client malgré les arrêts et les défauts ?",
"o": [
"1,6 min",
"0,45 min",
"0,9 min",
"1,2 min"
],
"a": [
2
],
"p": [
712
],
"e": "TCT = TT × TRS = 1,2 × 0,75 = 0,9 min (p. 712). Il faut aller plus vite que le takt, pas plus lentement.",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N242",
"src": "AJOUT",
"phase": "MGT",
"q": "Kanban : consommation moyenne de 10 conteneurs par heure, délai de réaction de 2 h, lot de fabrication de 60 conteneurs. Un kanban par conteneur. Combien de kanbans en circulation ?",
"o": [
"60",
"120",
"80",
"20"
],
"a": [
2
],
"p": [
665
],
"e": "Total = indice rouge + indice vert = 10 × 2 + 60 = 80 (p. 665).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N243",
"src": "AJOUT",
"phase": "MGT",
"q": "EPEI : 16 h disponibles, 12 h de production, 4 séries avec 1,5 h de changement chacune. Quel est le facteur de taille de lot selon la méthode du cours ?",
"o": [
"0,67",
"1,5",
"0,5",
"4"
],
"a": [
1
],
"p": [
27
],
"e": "Temps de changement nécessaire : 4 × 1,5 = 6 h. Temps disponible pour changer : 16 − 12 = 4 h. Facteur = 6 / 4 = 1,5 : les lots augmentent (p. 27).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N244",
"src": "AJOUT",
"phase": "MGT",
"q": "Sur une VSM, un produit passe 2 h dans l'atelier, dont 6 min de transformation. Quelle est l'efficience de cycle ?",
"o": [
"20 %",
"3 %",
"95 %",
"5 %"
],
"a": [
3
],
"p": [
256,
848
],
"e": "Temps à valeur ajoutée / temps total d'écoulement = 6 / 120 = 5 % (p. 256).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N245",
"src": "AJOUT",
"phase": "MGT",
"q": "Sur une VSM, un stock de 1 200 pièces précède un poste. Le client consomme 300 pièces par jour. Quelle couverture inscrire ?",
"o": [
"3 jours",
"4 jours",
"12 jours",
"0,25 jour"
],
"a": [
1
],
"p": [
845
],
"e": "1 200 / 300 = 4 jours. Une VSM indique le stock en pièces et en jours de couverture (p. 845).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N246",
"src": "AJOUT",
"phase": "MGT",
"q": "Quatre postes en série : 210, 140, 70 et 140 pièces/h. On porte le 3e poste à 120 pièces/h. Que devient le débit de la ligne ?",
"o": [
"140 pièces/h",
"152,5 pièces/h",
"70 pièces/h",
"120 pièces/h"
],
"a": [
3
],
"p": [
684,
12
],
"e": "Le plus petit débit commande : 70 avant, 120 après. Le 3e poste reste le goulot (p. 12, p. 684).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N247",
"src": "AJOUT",
"phase": "MGT",
"q": "Ventes 100 000 €, matières premières 40 000 €, commissions sur ventes 5 000 €, salaires 20 000 €. Quel est le Throughput au sens de la TOC ?",
"o": [
"35 000 €",
"100 000 €",
"60 000 €",
"55 000 €"
],
"a": [
3
],
"p": [
689
],
"e": "T = ventes − coûts variables = 100 000 − (40 000 + 5 000). Les salaires sont des dépenses d'exploitation (OE) (p. 689).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N248",
"src": "AJOUT",
"phase": "MGT",
"q": "VSM : quelles règles suit-on pour tracer l'état actuel ? (2 réponses)",
"o": [
"Partir des données de l'ERP pour gagner du temps",
"Faire soi-même les mesures, sans se fier aux données papier",
"Tracer la carte à la main",
"Ne représenter que les flux de matières",
"Commencer le relevé détaillé par la réception des matières"
],
"a": [
1,
2
],
"p": [
842,
847
],
"e": "On parcourt le flux à pied, puis on relève en partant de l'aval, avec ses propres mesures et à la main (p. 842). Les flux d'information sont aussi tracés (p. 847).",
"hc": false,
"multi": true
},
{
"id": "N249",
"src": "AJOUT",
"phase": "MGT",
"q": "VSM cible : quel mode d'écoulement faut-il privilégier dès que c'est possible ?",
"o": [
"Le flux continu",
"Le flux tiré avec supermarchés partout",
"Le flux piloté par une prévision à chaque poste",
"Le flux poussé avec couloirs FIFO"
],
"a": [
0
],
"p": [
850
],
"e": "« Créer un flux continu chaque fois que possible (et non un flux tiré). » Les stocks en flux tiré servent là où le flux continu ne peut pas se propager (p. 850).",
"hc": false,
"multi": false
},
{
"id": "N250",
"src": "AJOUT",
"phase": "MGT",
"q": "VSM cible : à combien de processus transmet-on la programmation du client ?",
"o": [
"Au premier et au dernier poste",
"À un seul, le processus régulateur",
"À chaque poste, pour bien synchroniser",
"À tous les goulots"
],
"a": [
1
],
"p": [
850,
852
],
"e": "« Appliquer la programmation client à UN SEUL et UNIQUE PROCESSUS » (p. 850).",
"hc": false,
"multi": false
},
{
"id": "N251",
"src": "AJOUT",
"phase": "MGT",
"q": "Dans quel ordre conduit-on le plan d'action vers la VSM cible ?",
"o": [
"Les stocks les plus élevés d'abord, quelle que soit leur position dans le flux",
"Les boucles amont d'abord, puis le processus régulateur, puis la livraison au client",
"La boucle du processus régulateur d'abord, puis les boucles connexes en remontant vers l'amont",
"Toutes les boucles en même temps, pour garder la synchronisation"
],
"a": [
2
],
"p": [
853
],
"e": "On commence par le processus régulateur, puis les boucles connexes, d'aval en amont (p. 853).",
"hc": false,
"multi": false
},
{
"id": "N252",
"src": "AJOUT",
"phase": "MGT",
"q": "Sur la ligne de temps d'une VSM, que cherche-t-on à réduire en priorité ?",
"o": [
"Le takt time, pour livrer plus vite",
"Le temps de séjour, où les produits sont immobilisés",
"Le temps de transformation, car il apporte la valeur",
"Le temps d'ouverture de l'usine"
],
"a": [
1
],
"p": [
848,
709
],
"e": "La ligne de temps sépare séjour et transformation (p. 848). Tendre les flux, c'est réduire les non-valeurs ajoutées (p. 709). Le takt est imposé par le client.",
"hc": false,
"multi": false
},
{
"id": "N253",
"src": "AJOUT",
"phase": "MGT",
"q": "Pour une entreprise de 100 personnes, quelles boucles d'animation le cours recommande-t-il au démarrage ?",
"o": [
"Une par équipe sur le terrain, une par jour avec les fonctions support, une par semaine en comité de direction",
"Une par semaine sur le terrain, une par mois avec les fonctions support, une par an en comité de direction",
"Une seule réunion quotidienne, qui rassemble toute l'entreprise et la direction",
"Cinq boucles, dont deux réservées au comité de direction"
],
"a": [
0
],
"p": [
16
],
"e": "AIC, rituel 2 et rituel 3 : trois boucles (p. 16).",
"hc": false,
"multi": false
},
{
"id": "N254",
"src": "AJOUT",
"phase": "MGT",
"q": "Quelles pratiques sont conformes à une animation à intervalle court (AIC) ? (2 réponses)",
"o": [
"Utiliser des indicateurs simples, rouge ou vert",
"Se limiter à deux ou trois problèmes par jour",
"Ajouter un statut orange pour les cas intermédiaires",
"Attendre un tableau définitif avant de démarrer",
"Résoudre techniquement chaque problème pendant la réunion"
],
"a": [
0,
1
],
"p": [
18,
17
],
"e": "Rouge ou vert, « pas d'entre-deux », et pas de débat technique : on organise la résolution (p. 18). On démarre avec du papier et un tableau blanc (p. 17).",
"hc": false,
"multi": true
},
{
"id": "N255",
"src": "AJOUT",
"phase": "MGT",
"q": "Quand on monte dans les boucles d'animation, du terrain vers la direction, que constate-t-on ?",
"o": [
"Autant de problèmes, traités plus vite",
"Moins de problèmes, avec un impact client plus faible",
"Moins de problèmes, mais un impact client plus fort",
"Plus de problèmes, avec un impact client plus faible"
],
"a": [
2
],
"p": [
17
],
"e": "Terrain : problèmes mineurs et nombreux. Direction : problèmes majeurs et rares (p. 17).",
"hc": false,
"multi": false
},
{
"id": "N256",
"src": "AJOUT",
"phase": "MGT",
"q": "À quoi sert un tableau de polyvalence ? (2 réponses)",
"o": [
"À suivre les pannes des machines",
"À établir un plan de formation",
"À trouver un remplaçant en cas d'absence",
"À fixer les salaires de l'équipe",
"À calculer le TRS de chaque opérateur"
],
"a": [
1,
2
],
"p": [
647
],
"e": "Il donne le niveau de chacun par compétence (débutant à expert) et sert à gérer les absences et la formation (p. 647).",
"hc": false,
"multi": true
},
{
"id": "N257",
"src": "AJOUT",
"phase": "MGT",
"q": "Comment réagir face à une activité à non-valeur ajoutée mais obligatoire ?",
"o": [
"Optimiser son temps de traitement",
"La laisser telle quelle, puisqu'elle est obligatoire",
"La facturer au client",
"La supprimer comme un gaspillage"
],
"a": [
0
],
"p": [
631
],
"e": "« Optimiser les tâches accessoires pour réduire le temps de leur traitement » (p. 631).",
"hc": false,
"multi": false
},
{
"id": "N258",
"src": "AJOUT",
"phase": "MGT",
"q": "Qui décide qu'une étape est à valeur ajoutée ?",
"o": [
"L'opérateur : elle lui demande un effort",
"La comptabilité : elle a un coût mesurable",
"Le client : il accepte de payer pour elle",
"Le responsable de production : elle occupe une machine"
],
"a": [
2
],
"p": [
259,
632
],
"e": "Valeur ajoutée = ce que le client accepte de payer (p. 259).",
"hc": false,
"multi": false
},
{
"id": "N259",
"src": "AJOUT",
"phase": "DEF",
"q": "Quand faut-il estimer les gains et les coûts d'un projet 6 sigma ?",
"o": [
"Seulement en phase Améliorer, quand la solution est connue",
"Une seule fois, dans la charte, sans les revoir",
"Dès le début, puis en les affinant à chaque étape",
"Uniquement à la clôture, pour le bilan financier"
],
"a": [
2
],
"p": [
455
],
"e": "« Estimer les gains et les coûts dès le début du projet » et « les affiner à chaque étape » (p. 455).",
"hc": false,
"multi": false
},
{
"id": "N260",
"src": "AJOUT",
"phase": "DEF",
"q": "Lesquels sont des gains NON mesurables selon le cours ? (2 réponses)",
"o": [
"L'amélioration des conditions de travail",
"L'amélioration du TRS",
"La baisse du taux de rebut",
"La diminution du coût d'un contrôle",
"La notoriété de l'entreprise"
],
"a": [
0,
4
],
"p": [
455
],
"e": "Rebuts, TRS et coût de contrôle se chiffrent. Image, ambiance et ré-achats sont classés non mesurables (p. 455).",
"hc": false,
"multi": true
},
{
"id": "N261",
"src": "AJOUT",
"phase": "DEF",
"q": "Dans l'expression « synthèse des voix » de la phase Définir, que désigne la VOB ?",
"o": [
"La voix des Black Belts",
"La voix de l'entreprise (business)",
"La voix du bureau d'études",
"La voix du client (buyer)"
],
"a": [
1
],
"p": [
433,
443
],
"e": "VOC = client, VOB = business, VOE = employés : la collecte des voix est un livrable de Définir (p. 433).",
"hc": false,
"multi": false
},
{
"id": "N262",
"src": "AJOUT",
"phase": "DEF",
"q": "Quel problème est formulé comme le demande la synthèse de Définir ?",
"o": [
"Il faut acheter un nouveau logiciel de planification pour réduire les retards",
"Les livraisons sont souvent en retard, car l'équipe de nuit est mal organisée",
"Les clients ne sont pas satisfaits de nos délais et la situation s'aggrave",
"Depuis mars, 8 % des colis de la ligne 2 sont livrés avec plus de 2 jours de retard"
],
"a": [
3
],
"p": [
464,
436
],
"e": "Une formulation factuelle et chiffrée (p. 464), sans coupable ni solution a priori (p. 436).",
"hc": false,
"multi": false
},
{
"id": "N263",
"src": "AJOUT",
"phase": "DEF",
"q": "Qui pilote un projet Lean Six Sigma simple, en plus de son activité habituelle ?",
"o": [
"Le Black Belt",
"Le top management",
"Le Green Belt",
"Le sponsor"
],
"a": [
2
],
"p": [
435,
244
],
"e": "Le GB conduit des projets simples à temps partiel ; le BB est dédié à 100 % aux projets complexes (p. 435).",
"hc": false,
"multi": false
},
{
"id": "N264",
"src": "AJOUT",
"phase": "DEF",
"q": "Quel est le rôle du sponsor (champion) après la fin du projet ?",
"o": [
"Former les Green Belts",
"Rédiger la charte du projet suivant",
"Pérenniser les résultats",
"Recalculer les limites de contrôle"
],
"a": [
2
],
"p": [
435,
433
],
"e": "Le sponsor suit l'avancement et pérennise après le projet (p. 435). La remise de responsabilité au sponsor est un livrable de Maîtriser (p. 433).",
"hc": false,
"multi": false
},
{
"id": "N265",
"src": "AJOUT",
"phase": "MES",
"q": "Selon le tableau des principaux livrables, lesquels appartiennent à la phase Mesurer ? (2 réponses)",
"o": [
"L'étude de capabilité du moyen de mesure",
"La description à haut niveau du processus",
"L'étude de capabilité du processus (z)",
"Le plan de contrôle",
"La validation des causes racines"
],
"a": [
0,
2
],
"p": [
433
],
"e": "Mesurer : causes X potentielles, capabilité du moyen de mesure, puis du processus. Causes racines : Analyser. Plan de contrôle : Maîtriser (p. 433).",
"hc": false,
"multi": true
},
{
"id": "N266",
"src": "AJOUT",
"phase": "MES",
"q": "18 défauts sont relevés sur 500 produits qui ont chacun 12 opportunités de défaut. Combien cela fait-il de DPMO ?",
"o": [
"3 000",
"1 500",
"432 000",
"36 000"
],
"a": [
0
],
"p": [
427,
1041
],
"e": "18 / (500 × 12) × 1 000 000 = 3 000, soit un z entre 4,2 et 4,3 dans la table (p. 1041). 36 000 oublie les opportunités.",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N267",
"src": "AJOUT",
"phase": "MES",
"q": "Moyenne 20, écart type 0,5, tolérances 18 et 23. À combien de DPMO la table du cours conduit-elle ?",
"o": [
"6 210",
"66 810",
"3,4",
"233"
],
"a": [
0
],
"p": [
532,
427
],
"e": "z = min((23 − 20) / 0,5 ; (20 − 18) / 0,5) = min(6 ; 4) = 4, donc 6 210 DPMO (p. 427). On prend toujours la tolérance la plus proche.",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N268",
"src": "AJOUT",
"phase": "MES",
"q": "Cpk = 1. Quel z et quel DPMO lire dans la table 6 sigma, qui inclut le déréglage de 1,5σ ?",
"o": [
"z = 1, soit 697 672",
"z = 3, soit 2 700",
"z = 3, soit 66 810",
"z = 6, soit 3,4"
],
"a": [
2
],
"p": [
788,
427,
1034
],
"e": "Cpk = distance à la tolérance / 3σ, donc z = 3 × Cpk = 3 → 66 810 (p. 427). 2 700 ppm (0,27 %) correspond à un procédé centré, sans déréglage.",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N269",
"src": "AJOUT",
"phase": "MES",
"q": "99 % de conformité, est-ce un bon niveau au sens 6 sigma ?",
"o": [
"Non : cela correspond à z ≈ 1",
"Non : cela correspond à z ≈ 3,8, loin de l'objectif",
"Oui : c'est mieux que les 3,4 DPMO visés",
"Oui : cela correspond à z = 6"
],
"a": [
1
],
"p": [
428
],
"e": "99 % de conformité → z = 3,8 ; z = 6 → 99,99966 % (p. 428).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N270",
"src": "AJOUT",
"phase": "MES",
"q": "Intervalle de tolérance de 8 mm. Quel écart type maximal permet d'atteindre Cp = 1,33 ?",
"o": [
"6 mm",
"1 mm",
"2 mm",
"1,33 mm"
],
"a": [
1
],
"p": [
788,
784
],
"e": "σ = IT / (6 × Cp) = 8 / 8 = 1 mm : Cp = 1,33 correspond à IT = 8σ (p. 784).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N271",
"src": "AJOUT",
"phase": "MES",
"q": "σ du système de mesure = 2, σ total observé = 8. Quel est le %R&R ?",
"o": [
"25 %",
"6,25 %",
"4 %",
"75 %"
],
"a": [
0
],
"p": [
471
],
"e": "%R&R = σ système de mesure / σ total = 2 / 8 = 25 % (p. 471). 6,25 % est le rapport des variances, pas celui des écarts types.",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N272",
"src": "AJOUT",
"phase": "MES",
"q": "σ des pièces = 4 et σ du système de mesure = 3. Quel est le %R&R ?",
"o": [
"60 %",
"36 %",
"43 %",
"75 %"
],
"a": [
0
],
"p": [
470,
471
],
"e": "Ce sont les variances qui s'additionnent : σ total = √(4² + 3²) = 5. %R&R = 3 / 5 = 60 % (p. 471). 43 % additionne à tort les écarts types.",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N273",
"src": "AJOUT",
"phase": "MES",
"q": "Loi normale de moyenne 100 et d'écart type 5. Quelle part des valeurs est comprise entre 95 et 110 ?",
"o": [
"Environ 95 %",
"Environ 75 %",
"Environ 82 %",
"Environ 68 %"
],
"a": [
2
],
"p": [
423
],
"e": "De −1σ à +2σ : 68,26 / 2 + 95,44 / 2 = 81,85 % (p. 423).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N274",
"src": "AJOUT",
"phase": "MES",
"q": "Loi normale : la tolérance supérieure est à 2σ de la moyenne, sans tolérance inférieure. Quelle part est hors tolérance ?",
"o": [
"Environ 0,27 %",
"Environ 2,3 %",
"Environ 16 %",
"Environ 4,6 %"
],
"a": [
1
],
"p": [
423
],
"e": "4,56 % des valeurs sont hors de ± 2σ, donc la moitié d'un seul côté : 2,28 % (p. 423).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N275",
"src": "AJOUT",
"phase": "MES",
"q": "Sous-groupes de 5 pièces, R̄ = 4,652 (d2 = 2,326), IT = 16. Que valent l'écart type estimé et Cp ?",
"o": [
"σ = 10,8 et Cp = 0,25",
"σ = 2 et Cp = 1,33",
"σ = 2 et Cp = 2,67",
"σ = 4,652 et Cp = 0,57"
],
"a": [
1
],
"p": [
808,
788
],
"e": "σ = R̄ / d2 = 4,652 / 2,326 = 2 (p. 808). Cp = 16 / (6 × 2) = 1,33. La valeur 2,67 divise par 3σ au lieu de 6σ.",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N276",
"src": "AJOUT",
"phase": "ANA",
"q": "Test du Khi² : une ligne totalise 54, une colonne 122, l'ensemble 390. Quel est l'effectif attendu de la case ?",
"o": [
"Environ 16,9",
"Environ 88",
"Environ 172",
"Environ 0,14"
],
"a": [
0
],
"p": [
939,
975
],
"e": "54 × 122 / 390 ≈ 16,89, la valeur affichée par Minitab p. 939.",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N277",
"src": "AJOUT",
"phase": "ANA",
"q": "Un GLM donne les coefficients suivants pour le poids : farine T55 = −4,206 et farine T65 = +4,206. À autres facteurs égaux, quel écart le modèle prévoit-il entre les deux farines ?",
"o": [
"0 g, car les coefficients s'annulent",
"8,4 g, T55 plus lourde",
"8,4 g, T65 plus lourde",
"4,2 g, T65 plus lourde"
],
"a": [
2
],
"p": [
902
],
"e": "4,206 − (−4,206) = 8,41 g en faveur de la T65 (équation p. 902).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N278",
"src": "AJOUT",
"phase": "ANA",
"q": "Test t à 2 échantillons, variances supposées égales : 62 baguettes de Bernard et 115 de Kevin. Combien de degrés de liberté ?",
"o": [
"61",
"177",
"175",
"176"
],
"a": [
2
],
"p": [
970,
886
],
"e": "n1 + n2 − 2 = 62 + 115 − 2 = 175 (p. 970).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N279",
"src": "AJOUT",
"phase": "ANA",
"q": "Sur 400 clients interrogés, 20 % sont insatisfaits. Quel est l'intervalle de confiance à 95 % de cette proportion ?",
"o": [
"Environ 16 % à 24 %",
"Environ 18 % à 22 %",
"Environ 10 % à 30 %",
"Environ 19,9 % à 20,1 %"
],
"a": [
0
],
"p": [
976,
977
],
"e": "1,96 × √(0,2 × 0,8 / 400) = 3,9 %, donc 16,1 % à 23,9 % (p. 976). 18 à 22 % ne prend qu'un écart type.",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N280",
"src": "AJOUT",
"phase": "ANA",
"q": "Quelle différence le cours fait-il entre les 5 Pourquoi et le diagramme d'Ishikawa ?",
"o": [
"Les 5 Pourquoi remontent à une cause racine ; Ishikawa recense toutes les causes potentielles",
"Les 5 Pourquoi prouvent la cause ; Ishikawa la quantifie",
"Les 5 Pourquoi s'utilisent en Définir ; Ishikawa seulement en Contrôler",
"Les 5 Pourquoi classent les causes par famille ; Ishikawa les hiérarchise"
],
"a": [
0
],
"p": [
365,
366
],
"e": "5 Pourquoi : une cause racine unique. 6M : l'ensemble des causes potentielles (p. 365, p. 366). Aucun des deux ne constitue une preuve.",
"hc": false,
"multi": false
},
{
"id": "N281",
"src": "AJOUT",
"phase": "ANA",
"q": "Quel est le livrable principal de la phase Analyser ?",
"o": [
"Les causes racines validées et priorisées",
"La liste de solutions innovantes",
"L'étude de capabilité du moyen de mesure",
"La standardisation du processus"
],
"a": [
0
],
"p": [
433
],
"e": "Analyser : causes racines, effet sur Y, validation et priorisation (p. 433).",
"hc": false,
"multi": false
},
{
"id": "N282",
"src": "AJOUT",
"phase": "IMP",
"q": "Un mode de défaillance est coté F4, G5, D3. Après action : F2, G5, D2. Que devient l'IPR ?",
"o": [
"Il passe de 60 à 40",
"Il passe de 60 à 20",
"Il passe de 12 à 9",
"Il ne change pas, car G est inchangée"
],
"a": [
1
],
"p": [
292,
300
],
"e": "Avant : 4 × 5 × 3 = 60. Après : 2 × 5 × 2 = 20 (p. 292). On peut réduire la criticité sans toucher à la gravité (p. 300).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N283",
"src": "AJOUT",
"phase": "IMP",
"q": "Vote pondéré. Poids : effet 3, coût 1, faisabilité 2. Notes (effet, coût, faisabilité) : A (9, 3, 1), B (3, 9, 9), C (9, 1, 3). Quelle solution l'emporte ?",
"o": [
"B",
"A",
"C",
"A et C à égalité"
],
"a": [
0
],
"p": [
375
],
"e": "A = 27 + 3 + 2 = 32 ; B = 9 + 9 + 18 = 36 ; C = 27 + 1 + 6 = 34 (p. 375).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N284",
"src": "AJOUT",
"phase": "IMP",
"q": "Changement de série de 60 min, entièrement machine arrêtée : 40 min d'opérations internes et 20 min externes. On sort les externes et on convertit 15 min d'internes en externes. Quelle est la nouvelle durée d'arrêt ?",
"o": [
"40 min",
"25 min",
"35 min",
"45 min"
],
"a": [
1
],
"p": [
258,
27
],
"e": "Il ne reste que les opérations internes : 40 − 15 = 25 min. Les 20 + 15 min externes se font machine en marche (p. 258).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N285",
"src": "AJOUT",
"phase": "IMP",
"q": "SMED : on part de 80 min et on réduit de 50 % à chaque palier. Combien de paliers faut-il pour passer sous 10 min ?",
"o": [
"3",
"8",
"2",
"4"
],
"a": [
3
],
"p": [
258
],
"e": "80 → 40 → 20 → 10 → 5 : au 3e palier, on est à 10 min, pas en dessous (p. 258).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N286",
"src": "AJOUT",
"phase": "IMP",
"q": "Quels livrables appartiennent à la phase Améliorer ? (2 réponses)",
"o": [
"La collecte des voix (VOC, VOB…)",
"L'étude de capabilité du moyen de mesure",
"La duplication éventuelle",
"Le plan d'action",
"La validation de l'impact des solutions proposées"
],
"a": [
3,
4
],
"p": [
433
],
"e": "Améliorer : solutions innovantes, validation de leur impact, plan d'action. La duplication relève de Maîtriser (p. 433).",
"hc": false,
"multi": true
},
{
"id": "N287",
"src": "AJOUT",
"phase": "CTL",
"q": "Carte R, sous-groupes de 4 pièces (D3 = 0, D4 = 2,282), R̄ = 4. Quelles sont les limites ?",
"o": [
"0 et 9,1",
"−5,1 et 13,1",
"0 et 11,7",
"1,1 et 6,9"
],
"a": [
0
],
"p": [
808
],
"e": "LSC = D4 × R̄ = 2,282 × 4 = 9,13 ; LIC = 0 (p. 808). 1,1 et 6,9 utilisent à tort A2 (0,729).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N288",
"src": "AJOUT",
"phase": "CTL",
"q": "Carte p : p̄ = 4 %, échantillon de 400 pièces. Quelles sont les limites de contrôle ?",
"o": [
"Environ 3 % et 5 %",
"Environ 1,1 % et 6,9 %",
"0 % et 8 %",
"Environ 2 % et 6 %"
],
"a": [
1
],
"p": [
827
],
"e": "3√(0,04 × 0,96 / 400) = 2,94 %, donc 1,06 % et 6,94 % (p. 827). 3 à 5 % et 2 à 6 % correspondent à ± 1σ et ± 2σ.",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N289",
"src": "AJOUT",
"phase": "CTL",
"q": "Carte u : ū = 2 non-conformités par unité, échantillon de 9 unités. Quelles sont les limites ?",
"o": [
"Environ 1,53 et 2,47",
"Environ 0,59 et 3,41",
"Environ 1,33 et 2,67",
"0 et 6,24"
],
"a": [
1
],
"p": [
827
],
"e": "3√(2 / 9) = 1,41, donc 0,59 et 3,41 (p. 827). 0 et 6,24 oublie de diviser par la taille de l'échantillon.",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N290",
"src": "AJOUT",
"phase": "CTL",
"q": "Carte np : lots de 50 pièces, p̄ = 4 %. Que faire de la limite inférieure ?",
"o": [
"La fixer à 2, la valeur moyenne",
"La fixer à −2,2, comme le donne la formule",
"La fixer à 0, car le calcul donne une valeur négative",
"Abandonner la carte np pour une carte X̄-R"
],
"a": [
2
],
"p": [
827
],
"e": "np̄ = 2 ; 3√(2 × 0,96) ≈ 4,2 ; 2 − 4,2 < 0 (p. 827). Un nombre de pièces ne peut pas être négatif : on retient 0.",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N291",
"src": "AJOUT",
"phase": "CTL",
"q": "Carte des moyennes : cible 10, σ des individus = 0,6, échantillons de 9 pièces. Quelles sont les limites de surveillance ?",
"o": [
"9,6 et 10,4",
"9,4 et 10,6",
"8,8 et 11,2",
"8,2 et 11,8"
],
"a": [
0
],
"p": [
798,
804
],
"e": "σ des moyennes = 0,6 / √9 = 0,2 ; surveillance à ± 2σ : 10 ± 0,4 (p. 798, p. 804). 9,4 et 10,6 sont les limites de contrôle, à ± 3σ.",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N292",
"src": "AJOUT",
"phase": "CTL",
"q": "Formule de Cave : 5 pièces par prélèvement, 2 000 pièces entre deux réglages, cadence de 60 pièces/h. Quel intervalle entre deux prélèvements ?",
"o": [
"10 min",
"33 min",
"400 min",
"100 min"
],
"a": [
3
],
"p": [
819,
1037
],
"e": "I = √(n × N) = √(5 × 2 000) = 100 pièces ; à 60 pièces/h, cela fait 100 min (p. 819).",
"hc": false,
"multi": false,
"calc": true
},
{
"id": "N293",
"src": "AJOUT",
"phase": "CTL",
"q": "Quels livrables appartiennent à la phase Maîtriser ? (2 réponses)",
"o": [
"Le verrouillage du système",
"La validation des causes fondamentales",
"La liste de solutions innovantes",
"La remise de responsabilité au sponsor",
"La charte du projet"
],
"a": [
0,
3
],
"p": [
433
],
"e": "Maîtriser : plan de contrôle, verrouillage, formation, remise au sponsor, standardisation, duplication (p. 433).",
"hc": false,
"multi": true
},
{
"id": "E1",
"src": "EXAMEN 2023",
"phase": "DEF",
"q": "Le Diagramme de Kano sert à :",
"o": [
"catégoriser les besoins clients",
"définir les besoins clients",
"catégoriser les fonctions du produit",
"définir les fonctions du produit"
],
"a": [
2
],
"p": [
643,
448
],
"e": "Fiche Kano : on catégorise les critères/fonctions du produit (attractives, proportionnelles, obligatoires, hostiles, indifférentes) (p. 643).",
"hc": false,
"multi": false
},
{
"id": "E2",
"src": "EXAMEN 2023",
"phase": "MES",
"q": "Selon la norme ISO 3534-2, la répétabilité est :",
"o": [
"La fidélité avec les conditions où les résultats d'essais indépendants sont obtenus par la même méthode sur des pièces d'essai identiques dans le même laboratoire, par le même opérateur, utilisant le même équipement et pendant un court intervalle de temps",
"La fidélité avec les conditions où les résultats d'essai indépendants sont obtenus par la même méthode sur des pièces d'essais identiques dans le même laboratoire, par le même opérateur, utilisant le même équipement",
"La fidélité avec les conditions où les résultats d'essai sont obtenus par la même méthode sur des pièces d'essais identiques dans différents laboratoires, avec le même opérateur et utilisant des équipements identiques"
],
"a": [
1
],
"p": [
469
],
"e": "Répétabilité : même méthode, mêmes instruments, même opérateur (p. 469). Le corrigé officiel retient b. ⚠ La définition complète de la norme ajoute « pendant un court intervalle de temps », ce qui correspond à la proposition a : signalez-le à votre formateur.",
"hc": false,
"multi": false
},
{
"id": "E3",
"src": "EXAMEN 2023",
"phase": "MGT",
"q": "La règle du Seiketsu inclut :",
"o": [
"Mettre en place des audits de poste",
"Définir ce qui est à jeter",
"Décrasser, inspecter, détecter les anomalies",
"Définir les règles de rangement"
],
"a": [
3
],
"p": [
264,
261
],
"e": "Seiketsu = standardiser, formaliser les principes de rangement (p. 264).",
"hc": false,
"multi": false
},
{
"id": "E4",
"src": "EXAMEN 2023",
"phase": "MES",
"q": "Résultat du test R&R d'un micromètre (3 opérateurs, 6 plaques de PVC) : EV 78,9 ; AV 32,3 ; PV 333,4 ; TV 344,13 ; R&R 85,26 %. Le système de mesure est :",
"o": [
"Performant",
"Non capable",
"Acceptable"
],
"a": [
1
],
"p": [
471,
910
],
"e": "%R&R > 30 % : le système n'est pas capable (p. 471, 910) ; c'est la réponse du corrigé officiel. ⚠ 85,26 est en fait √(78,9² + 32,3²), donc une valeur et non un pourcentage : rapporté à TV, on obtient 85,26 / 344,13 ≈ 24,8 %. Le jour J, vérifiez bien ce que représente le chiffre donné.",
"hc": false,
"multi": false
},
{
"id": "E5",
"src": "EXAMEN 2023",
"phase": "ANA",
"q": "Quelles sont les conclusions du test t à 2 échantillons ci-dessous ? (2 réponses)",
"o": [
"Vous retenez l'hypothèse alternative H1 : µ₁ ≠ µ₂",
"Il y a une différence significative entre les moyennes des dépenses",
"Vous n'avez pas la preuve qu'une différence existe entre les moyennes des dépenses",
"Il n'y a pas de différence significative entre les moyennes des dépenses",
"Vous acceptez l'hypothèse nulle H0 : µ₁ = µ₂"
],
"a": [
0,
1
],
"p": [
954,
970
],
"e": "p = 0,000 < 0,05 : « p bas → Ha », la différence est significative (p. 954).",
"hc": false,
"multi": true,
"img": "img/exemple-q5.png"
},
{
"id": "E6",
"src": "EXAMEN 2023",
"phase": "ANA",
"q": "Un ingénieur compare la dureté de 4 mélanges de peinture (6 échantillons chacun) par une ANOVA à un facteur avec comparaisons multiples. Conclusions ? (2 réponses)",
"o": [
"Toutes les peintures ont une dureté égale",
"On peut retenir l'hypothèse alternative",
"Au moins une des peintures a une dureté différente",
"Toutes les peintures ont des duretés différentes",
"On ne sait pas si les peintures ont des duretés différentes"
],
"a": [
1,
2
],
"p": [
985,
954
],
"e": "p = 0,004 < 0,05 : on retient Ha, au moins une moyenne diffère, pas forcément toutes (p. 985).",
"hc": false,
"multi": true,
"img": "img/exemple-q6.png"
}
];
window.ORDRE_V2 = {"N1": [0, 3, 1, 4, 2], "N2": [1, 0, 3, 2], "N3": [0, 1, 2, 3], "N4": [3, 0, 1, 2], "N5": [1, 3, 0, 2], "N6": [1, 0, 2, 3], "N7": [0, 2, 3, 1], "N8": [1, 0, 3, 2], "N9": [0, 1, 2, 3], "N10": [1, 0, 3, 2], "N11": [0, 3, 1, 2], "N12": [2, 0, 1, 3], "N13": [2, 0, 1, 3], "N14": [0, 2, 1, 3], "N15": [2, 3, 0, 1], "N16": [2, 3, 0, 1], "N17": [2, 3, 0, 1], "N18": [2, 3, 0, 1], "N19": [2, 0, 1, 3], "N20": [0, 1, 2, 3], "N21": [0, 1, 3, 2], "N22": [3, 2, 1, 0], "N23": [1, 0, 2, 3], "N24": [1, 2, 3, 0], "N25": [3, 1, 0, 2], "N26": [2, 3, 1, 0], "N27": [3, 0, 1, 2], "N28": [1, 3, 2, 0], "N29": [3, 1, 2, 0], "N30": [3, 0, 2, 1], "N31": [1, 3, 2, 0], "N32": [3, 0, 1, 2], "N33": [3, 0, 2, 1], "N34": [2, 0, 3, 1], "N35": [3, 2, 0, 1], "N36": [3, 1, 0, 2], "N37": [3, 2, 0, 1], "N38": [0, 2, 1, 3], "N39": [0, 1, 3, 2, 4], "N40": [1, 3, 0, 2], "N41": [0, 3, 2, 1], "N42": [1, 2, 0, 3], "N43": [1, 3, 0, 2], "N44": [2, 0, 1, 3], "N45": [3, 0, 1, 2], "N46": [3, 2, 0, 1], "N47": [2, 1, 0, 3], "N48": [1, 0, 3, 2], "N49": [0, 3, 1, 2], "N50": [1, 3, 2, 0], "N51": [2, 0, 1, 3], "N52": [3, 0, 1, 2], "N53": [1, 3, 0, 2], "N54": [3, 1, 0, 2], "N55": [1, 3, 0, 2], "N56": [1, 3, 0, 2], "N57": [0, 3, 1, 2], "N58": [1, 3, 2, 4, 0], "N59": [1, 3, 0, 2], "N60": [1, 0, 3, 2], "N61": [0, 1, 2, 3], "N62": [2, 1, 3, 0], "N63": [0, 1, 3, 2], "N64": [0, 2, 3, 1], "N65": [2, 1, 0, 3], "N66": [1, 3, 2, 0], "N67": [0, 2, 1, 3], "N68": [1, 0, 2, 3], "N69": [1, 0, 2, 3], "N70": [3, 2, 1, 0], "N71": [2, 3, 1, 0], "N72": [2, 1, 3, 0], "N73": [1, 0, 2, 3], "N74": [3, 0, 2, 1], "N75": [2, 1, 0, 3], "N76": [2, 3, 0, 1], "N77": [1, 0, 2, 3], "N78": [3, 0, 1, 2], "N79": [0, 2, 1, 3], "N80": [1, 2, 0, 3], "N81": [2, 1, 3, 0], "N82": [1, 0, 2, 3], "N83": [3, 0, 2, 1], "N84": [1, 0, 3, 2], "N85": [3, 2, 0, 1], "N86": [3, 1, 0, 2], "N87": [3, 2, 0, 1], "N88": [0, 2, 3, 1], "N89": [0, 2, 3, 1], "N90": [1, 2, 0, 3], "N91": [1, 3, 2, 0], "N92": [2, 3, 1, 0], "N93": [0, 3, 1, 2], "N94": [3, 0, 2, 1], "N95": [3, 0, 1, 2], "N96": [1, 3, 0, 2], "N97": [0, 3, 1, 2], "N98": [1, 3, 0, 2], "N99": [1, 2, 0, 3], "N100": [2, 3, 1, 0], "N101": [1, 3, 0, 2], "N102": [3, 1, 2, 0], "N103": [0, 3, 2, 1], "N104": [3, 2, 0, 1], "N105": [3, 1, 2, 0], "N106": [2, 0, 1, 3], "N107": [2, 3, 0, 1], "N108": [1, 3, 0, 2], "N109": [1, 3, 2, 0], "N110": [1, 0, 3, 2]};
