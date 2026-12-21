// Fiches de révision : contenu tiré uniquement des cours. {p:N} = lien vers la page N du cours.
window.FICHES = [
{id:"MGT", titre:"Management, Qualité & Lean", html:`
<h3>Les approches et quand les utiliser {p:410}</h3>
<table><tr><th>Approche</th><th>Durée</th><th>Solution</th></tr>
<tr><td>Kaizen</td><td>journée</td><td>connue a priori</td></tr>
<tr><td>MARP (A3, 8D)</td><td>semaine</td><td>connue par le groupe</td></tr>
<tr><td>6σ DMAIC</td><td>mois</td><td>inconnue a priori</td></tr>
<tr><td>Management de projet complexe</td><td>année</td><td>stratégique</td></tr></table>
<ul><li>Kaizen = KAI (changement) + ZEN (mieux) : petites améliorations continues ; c'est un état d'esprit {p:344} {p:635}. Kaizen (continu) ≠ innovation (rupture) {p:349}.</li>
<li>Résolution de problème : « la chasse au défaut n'est pas la chasse au coupable », « trouver la cause avant la solution » {p:352}. 5 Pourquoi = une cause racine ; 6M = toutes les causes potentielles {p:366}.</li>
<li>A3 (Toyota/PSA), 8D (créé par Ford) {p:399}. PDCA = roue de Deming : Plan, Do, Check, Act {p:352} {p:639}.</li></ul>
<h3>Lean : principes et vocabulaire</h3>
<ul><li>Temple Toyota : 2 piliers, <b>Juste À Temps</b> (quantité) et <b>Jidoka</b> (qualité, autonomation) ; base = stabilité, standardisation {p:257} {p:672}.</li>
<li>3 principes du Lean : juste nécessaire, remise en cause permanente, intelligence collective {p:670}. « Produire au plus juste » {p:633}.</li>
<li>3M : <b>Muda</b> = gaspillage, <b>Mura</b> = variabilité, <b>Muri</b> = excès/surcharge {p:256} {p:671} {p:707}.</li>
<li>8 mudas : surproduction (le pire), surstock, transports, surprocess (sur-qualité), mouvements inutiles, défauts, attentes, + sous-utilisation des compétences {p:631} {p:720}.</li>
<li>VA = ce que le client est prêt à payer ; NVA nécessaire ; gaspillage {p:5} {p:631}.</li>
<li>Andon = signal lumineux ou sonore, outil du Jidoka {p:645}. Poka Yoke = détrompeur (contact, signalement, démarrage) {p:645}. Gemba = aller sur le terrain {p:634}. Heijunka = lisser le volume et le mix {p:640}. FIFO : condition nécessaire du flux tiré {p:638}.</li>
<li>Management visuel : diffuser l'info, rendre les problèmes visibles, Poka Yoke au sommet de la pyramide {p:637}. Stand-up meeting ≈ 15 min, debout {p:646}.</li>
<li>Cellule en U : moins d'en-cours, temps de traversée réduit, visibilité des flux {p:642}.</li></ul>
<h3>Indicateurs {p:705} {p:714}</h3>
<ul><li><b>Takt time</b> = temps d'ouverture (disponible) / demande client ; valable si la demande est à peu près constante {p:633} {p:644}. Ex. 16 000 pièces/mois, 2×8 h, 20 j → 1,2 min {p:711}.</li>
<li><b>TRS</b> = temps utile / temps requis ; TRG = temps utile / temps d'ouverture ; TRE = temps utile / temps total (NF E 60-182) {p:7} {p:714}. TRS = disponibilité × performance × qualité {p:714}.</li>
<li>Pertes de TRS : pannes, réglages et changements de série, écarts de cadence, non-qualité {p:633}.</li>
<li>Loi de Little : temps de traversée = en-cours / débit {p:12}. Efficience de cycle = VA / temps total {p:24} {p:256}.</li></ul>
<h3>Kanban, flux tiré {p:649}</h3>
<ul><li>Kanban = « étiquette » ; méthode d'appel par l'aval ; système à point de commande géré par le client {p:649}.</li>
<li>3 conditions : fiabilité et flexibilité du fournisseur, régularité de la consommation {p:659}.</li>
<li>Règles : dépasser l'index rouge → lancer ; atteindre l'index vert → arrêter. Kanban de production et de transfert {p:656}. Variation de consommation : ~10 % OK, 10-30 % → redimensionner {p:668}.</li>
<li>Analogie du bateau : les stocks cachent les problèmes (pannes, absentéisme, non-qualité) {p:660}.</li>
<li>Flux poussé : MRP0 (besoins matières), MRP2 (ressources) {p:650}. <i>Les cours ne détaillent ni le PDP, ni le CBN, ni Wilson, ni le stock de sécurité.</i></li></ul>
<h3>TOC (théorie des contraintes) {p:679}</h3>
<ul><li>Eliyahu Goldratt, « Le But » (1984) {p:679}. Devise : « la somme des optima locaux n'est pas l'optimum global » {p:680}.</li>
<li>Règles : équilibrer les flux, pas les capacités ; une heure perdue au goulot = une heure perdue pour le système ; un gain sur un non-goulot est un leurre ; lot de fabrication ≠ lot de transfert {p:683} {p:684}. Drum-Buffer-Rope {p:688}.</li></ul>
<h3>VSM {p:691}</h3>
<ul><li>Démarche : choisir la famille → VSM actuelle en remontant depuis le client → analyse → VSM cible → plan d'action {p:691} {p:841}.</li>
<li>Stocks en pièces et en jours de couverture ; ligne de temps (temps de séjour vs VA) {p:845} {p:848}. But : aligner le flux sur la demande (takt, flux tiré, pièce à pièce) {p:695}.</li></ul>
<h3>SMED, 5S {p:636} {p:261}</h3>
<ul><li>SMED (Shigeo Shingo) : de la dernière pièce bonne à la première pièce bonne ; séparer opérations internes (machine arrêtée) et externes (machine en marche), convertir l'interne en externe {p:27} {p:258} {p:636}. Changement plus court → lots plus petits → moins de stock.</li>
<li>5S : Seiri trier/débarrasser, Seiton ranger, Seiso nettoyer/inspecter, Seiketsu standardiser (règles de rangement), Shitsuke rigueur {p:261} {p:264}. Finalité : éliminer le temps perdu à chercher {p:632}.</li></ul>
<h3>Qualité, ISO 9001 {p:141} {p:196}</h3>
<ul><li>Qualité (ISO 9000) : aptitude d'un ensemble de caractéristiques intrinsèques à satisfaire des exigences {p:141}.</li>
<li>7 principes : orientation client, leadership, implication du personnel, approche processus, amélioration, décisions fondées sur des preuves, management des relations avec les parties intéressées {p:196}.</li>
<li>ISO 9001 : chapitres 4 à 10 en PDCA (contexte, leadership, planification, support, réalisation, évaluation, amélioration) {p:199} {p:200}. 3 types de processus : management, réalisation, support {p:173}.</li></ul>`},
{id:"DEF", titre:"Define (Définir)", html:`
<h3>Objectif et livrables {p:442} {p:443}</h3>
<ul><li>Choisir et cadrer le projet, identifier les CTQ, cartographier à haut niveau, fixer les limites, vérifier qu'il n'y a pas de solution évidente {p:442}.</li>
<li>3 livrables : <b>charte</b>, <b>description haut niveau</b> du processus, <b>synthèse voix du client</b> et parties prenantes {p:443}.</li></ul>
<h3>Rôles {p:435} {p:546}</h3>
<ul><li>Top management : moyens, stratégie. Sponsor/champion : manager à l'origine de la demande, suit et pérennise.</li>
<li><b>Black Belt</b> : chef de projet à 100 %, forme et accompagne les GB. <b>Green Belt</b> : chef de projet à temps partiel sur projets simples, ou membre d'équipe {p:546}.</li>
<li>NF X06-091 : le GB conduit un projet simple et anime un atelier simple ; le BB conduit les projets complexes {p:253}.</li></ul>
<h3>Choix du projet {p:436} {p:437}</h3>
<ul><li>7 critères : amélioration perçue par le client, problème connu, SMART, pas de solution a priori, lien avec la stratégie, outils 6σ applicables, données quantifiées {p:436}.</li>
<li>3 critères de performance : bénéfice client, gains financiers, amélioration de Y {p:437}.</li></ul>
<h3>Charte (7 cases) {p:456}</h3>
<ol><li>Description du problème</li><li>Indicateurs et objectifs</li><li>Valorisation gains/coûts</li><li>Périmètre</li><li>Équipe</li><li>Analyse des risques</li><li>Planning</li></ol>
<p>C'est le contrat et le moyen de communication entre le sponsor et le chef de projet ; elle est mise à jour à chaque phase {p:456}.</p>
<h3>Voix du client, CTQ, Kano</h3>
<ul><li>VOC = voix du client (sondages, interviews, réclamations, benchmarking…) {p:444} {p:648}.</li>
<li>CTQ (Critical To Quality) : Besoin → Exigences → Caractéristiques → Spécification {p:446} {p:634}.</li>
<li>Kano : catégoriser les fonctions/critères. Obligatoire (absente → insatisfaction ; présente → indifférence), proportionnelle/performance, attractive/séduction, indifférente, opposée {p:448} {p:643}.</li>
<li>Parties prenantes : Pouvoir, Intérêt, Engagement {p:445}. RACI : Réalise, Approuve, Consulté, Informé {p:57}.</li></ul>
<h3>Outils de cadrage</h3>
<ul><li>SIPOC (Suppliers, Inputs, Process, Outputs, Customers) {p:451}. QQOQCPC {p:359}. Est / N'est pas {p:452}. Dedans / Dehors = frontière {p:454}. Gains et coûts {p:455}.</li>
<li>Tableau des outils par phase {p:268} {p:434}.</li></ul>`},
{id:"MES", titre:"Measure (Mesurer)", html:`
<h3>Objectif {p:465}</h3>
<ul><li>Trouver et valider le moyen de mesure des CTQ, mesurer l'existant, calculer z {p:465} {p:466}. C'est la phase qui repose le plus sur la collecte de données.</li>
<li>Livrables : liste des causes X potentielles, capabilité du moyen de mesure, capabilité du processus (z) {p:433}.</li></ul>
<h3>Système de mesure (MSA, R&R)</h3>
<ul><li>Variabilité observée = processus + système de mesure {p:468}.</li>
<li><b>Répétabilité</b> : même opérateur, même instrument. <b>Reproductibilité</b> : différents opérateurs {p:469} {p:906}.</li>
<li>%R&R : &lt; 10 % bon ; 10-20 % acceptable ; 20-30 % selon application/coûts ; &gt; 30 % à améliorer {p:471} {p:910}. Minitab : 10-30 % = limite {p:911}.</li>
<li>R&R croisée, ou emboîtée si l'essai est destructif ; méthode ANOVA préférée {p:474}. Défaut Minitab : 10 pièces, 3 opérateurs, 2 répétitions {p:908}.</li>
<li>Charbonneau : Cmc = (TS − TI) / (6 σmesure), σ = R̄/d2 ; capable si Cmc &gt; 4 ; Cmc &lt; 3 → améliorer {p:401} {p:482}.</li></ul>
<h3>Loi normale {p:423}</h3>
<table><tr><th>Intervalle</th><th>% inclus</th></tr><tr><td>±1σ</td><td>68,26 %</td></tr><tr><td>±2σ</td><td>95,44 %</td></tr><tr><td>±3σ</td><td>99,73 % (0,135 % de chaque côté)</td></tr><tr><td>±4σ</td><td>99,994 %</td></tr></table>
<p>Théorème central limite : de nombreux facteurs indépendants du même ordre de grandeur donnent une loi normale {p:753}. Histogramme : Kt = 1 + 10 log(N)/3 ou √N classes {p:1028}.</p>
<h3>Capabilités {p:788}</h3>
<ul><li>Cp = IT / 6σ ; Cpk = min(TS − X̄ ; X̄ − TI) / 3σ (court terme). Pp, Ppk avec σ global (long terme) {p:788}.</li>
<li>&lt; 1 non capable ; = 1 juste capable ; &gt; 1,33 capable {p:789}. 1,33 (ISO 9000), 1,66 (QS 9000) ; Cm, Cmk &gt; 2 {p:1033}.</li>
<li>Cpk ≤ Cp toujours ; Cp = Cpk ⇔ procédé centré. Cp = 1,33 ⇔ IT = 8σ (0,006 % NC) {p:784}.</li>
<li>Taguchi : perte L = K(X − cible)², viser la cible ET réduire la dispersion {p:778}.</li></ul>
<h3>z et Six Sigma {p:426} {p:532}</h3>
<ul><li>z = nombre d'écarts types entre la moyenne et la tolérance la plus proche : min((TS − X̄)/σ ; (X̄ − TI)/σ) {p:532}.</li>
<li>Table DPMO : z = 1 → 697 672 ; 2 → 308 770 ; 3 → 66 810 ; 4 → 6 210 ; 4,5 → 1 350 ; 5 → 233 ; 6 → 3,4 {p:427} {p:1041}.</li>
<li>3,4 ppm vient d'un décalage de 1,5σ admis {p:534} {p:1034}.</li></ul>
<h3>Types de données {p:63} {p:943}</h3>
<p>Continues ; discrètes/attributs ; ordinales (catégories ordonnées) {p:949}.</p>`},
{id:"ANA", titre:"Analyse (Analyser)", html:`
<h3>Objectif {p:484}</h3>
<ul><li>Découvrir les causes racines et prouver statistiquement Y = f(X) ; c'est la phase la plus longue {p:484}. Livrable : causes racines validées {p:433}.</li>
<li>5 niveaux : 1 expérience (Ishikawa 6M, 5 Pourquoi, vote pondéré) ; 2-3 chiffres et graphiques (concentration des défauts, Pareto) ; 4 stats descriptives (histogramme, boîte à moustaches, multi-vari) ; 5 stats inférentielles (tests, corrélation, plans d'expériences) {p:485} {p:506}.</li></ul>
<h3>Outils qualitatifs</h3>
<ul><li>Ishikawa 6M : Moyens, Matières, Milieu, Main d'œuvre, Méthodes, Mesure {p:363}. Pareto 80/20 {p:370}. Diagramme de concentration des défauts → point faible du produit {p:491}.</li>
<li>Boîte à moustaches : Q1, médiane, Q3 ; moustaches jusqu'à Q3 + 1,5(Q3 − Q1) ; au-delà = aberrant {p:501}. Elle compare des groupes, mais ne prouve rien sans test {p:965}.</li>
<li>Multi-vari : visualise, mais n'est pas une preuve statistique {p:505}.</li></ul>
<h3>Choisir le test {p:508} {p:966}</h3>
<table><tr><th>Y</th><th>X</th><th>Test</th></tr>
<tr><td>continu</td><td>discret</td><td>test t (2 groupes), ANOVA (≥ 2), égalité des variances</td></tr>
<tr><td>discret</td><td>discret</td><td>Khi 2</td></tr>
<tr><td>continu</td><td>continu</td><td>régression, corrélation</td></tr>
<tr><td>discret</td><td>continu</td><td>régression logistique</td></tr></table>
<h3>Hypothèses et risques {p:509}</h3>
<ul><li>H0 = pas d'écart (égalité) ; Ha = écart. <b>p bas → Ha ; p haut → H0</b> {p:954}.</li>
<li>α = conclure à un écart qui n'existe pas (condamner un innocent) ; β = ne pas voir un écart réel (acquitter un coupable) {p:509} {p:510}. Puissance = 1 − β {p:912}.</li>
<li>Test de normalité = test de NON-normalité : p &lt; 0,05 → non normal {p:883}. N &lt; 15 insuffisant ; N &gt; 30 suffisant {p:956}.</li></ul>
<h3>Conditions de validité {p:967}</h3>
<ul><li>Test t : échantillons normaux, mesures indépendantes (Welch si variances inégales) {p:967}.</li>
<li>ANOVA, régression : résidus normaux, indépendants, stables {p:979}.</li>
<li>Égalité des variances : Bartlett (si normal) ou Levene (sans normalité) ; Minitab donne les deux, donc rien à vérifier avant {p:971}.</li>
<li>Khi 2 : effectifs théoriques ≥ 5 (sinon regrouper) ; ddl = (r − 1)(c − 1) {p:972}.</li></ul>
<h3>Régression {p:978}</h3>
<ul><li>R² = % de variation expliquée ; R² ajusté pour comparer des modèles ; R² prévu pour la capacité de prévision {p:979} {p:985}. Corrélation ≠ causalité {p:990}.</li></ul>`},
{id:"IMP", titre:"Improve (Améliorer)", html:`
<h3>Objectif {p:517} {p:518}</h3>
<ul><li>Modifier le processus : imaginer des solutions (brainstorming, créativité, vote pondéré), expérimenter (plans d'expériences, ANAVAR), analyser les risques (AMDEC), planifier {p:517}.</li>
<li>Sélection selon Effet / Faisabilité / Économie ; validation statistique, essais de confirmation, nouvelles capabilités {p:518}. Chantier pilote {p:432} {p:543}.</li></ul>
<h3>Générer et choisir</h3>
<ul><li>Brainstorming : interdiction de critiquer, pas d'autocensure, toutes les idées sont bonnes ; on trie après {p:361}.</li>
<li>Vote pondéré : notes 1-9 ou 1, 3, 9 × poids des critères {p:375}. Matrices de choix : efficacité/impact vs coût/faisabilité/effort {p:376}. Matrice de Pugh : tri croisé des solutions {p:93}.</li>
<li>Plans d'expériences : filtrage, optimisation, vérification ; essai de confirmation {p:644}.</li></ul>
<h3>AMDEC {p:267}</h3>
<ul><li>3 types : produit, processus, moyen de production {p:271}. 4 étapes : initialisation, analyse fonctionnelle, analyse des défaillances, actions {p:272}. Groupe de 5 à 8 personnes {p:273}.</li>
<li>Cause → mode → effet {p:287}. IPR (criticité) = F × G × D {p:292}. D élevé = défaillance non détectée {p:291}.</li>
<li>Réduire la criticité : agir sur G, F ou D {p:300}. Autres : HACCP, HAZOP, HFMEA {p:302}.</li></ul>
<h3>Outils Lean d'amélioration</h3>
<ul><li>SMED : interne / externe, convertir {p:636}. 5S {p:261}. Poka Yoke {p:645}. Cellule en U {p:642}. Kaizen {p:635}.</li></ul>`},
{id:"CTL", titre:"Control (Maîtriser)", html:`
<h3>Objectif {p:520} {p:521}</h3>
<ul><li>Maîtriser = contrôler (MSP sur les points critiques) + standardiser (cliquets anti-retour) {p:520}.</li>
<li>Livrables : plan de contrôle, verrouillage, formation, standardisation, duplication, remise au sponsor {p:433}. Bilan et clôture {p:522}.</li>
<li>Outils : carte de contrôle, modes opératoires, Poka Yoke, audit, management visuel {p:268} {p:434}.</li></ul>
<h3>Cartes de contrôle {p:638} {p:792}</h3>
<ul><li>Elles distinguent les causes communes (aléatoires) des causes spéciales (assignables). Ce n'est pas un tri des produits : les limites de contrôle ne sont pas des tolérances {p:513} {p:638}.</li>
<li>Aux mesures : X̄-R, X̄-S, I-MR. Aux attributs : np (nombre de NC, taille constante), p (proportion, taille variable), c (non-conformités), u (par unité) {p:792}.</li>
<li>Limites ±3σ, surveillance ±2σ {p:798}. σ des moyennes = σ/√n, donc X̄ est plus serrée que I {p:804}. X̄ : X̿ ± A2·R̄ (n = 5 : A2 = 0,577) {p:808}.</li>
<li>Risques : α = 0,27 % (fournisseur, fausse alarme) ; β = client (déréglage non vu) {p:811}. Avec n = 5, un décalage de 1σ échappe environ 77 % du temps à un point {p:817}.</li>
<li>Avant de mettre en place les cartes : Cp, Cpk &gt; 1,66 ; Cm, Cmk &gt; 2 {p:828} {p:1039}.</li></ul>
<h3>Règles de pilotage (Pillet) {p:1038}</h3>
<ul><li>1 point hors limites → régler.</li><li>Plus de 7 points consécutifs du même côté, ou en tendance → régler.</li>
<li>1 point au-delà de la limite de surveillance → reprélever.</li><li>Tous les points au centre → recalculer les limites, espacer les prélèvements.</li>
<li>Toujours renseigner le <b>journal du procédé</b>.</li></ul>`}
];
