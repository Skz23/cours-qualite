// Fiches de révision : contenu tiré uniquement des cours. {p:N} = lien vers la page N du cours.
window.FICHES = [
{id:"MGT", titre:"Management, Qualité & Lean", html:`
<p class="resume">À retenir en priorité : quelle approche pour quel problème, les 2 piliers du TPS, les 3 M et les 8 mudas, le takt time et le TRS (avec la norme NF E 60-182), le Kanban, la TOC, la VSM, le SMED, le 5S et les bases de l'ISO 9001.</p>

<h3>Lean et Six Sigma : deux démarches complémentaires {p:3}</h3>
<ul><li><b>Lean</b> : démarche généraliste d'amélioration des flux par la réduction des gaspillages. Le temps entre le premier et le dernier poste est le <b>TTP</b> (temps de traversée) ou <i>lead time</i> {p:3}.</li>
<li><b>Six Sigma</b> : outil « chirurgical » qui réduit la non-qualité avec les statistiques. Son objectif est de <b>réduire la variabilité</b> {p:3}.</li>
<li>Lean = travail sur la moyenne (délais) ; 6σ = travail sur la dispersion {p:36}.</li>
<li><b>Les 5 principes clés du Lean</b> {p:3} :
<ol><li>identifier la valeur ajoutée client ;</li><li>identifier et réduire les NVA (5S, TPM, SMED…) ;</li><li>tendre les flux (Kanban, FIFO…) ;</li><li>impliquer tous les collaborateurs ;</li><li>admettre que l'amélioration est infinie.</li></ol></li>
<li>3 principes du Lean management : juste nécessaire, remise en cause permanente, intelligence collective {p:670}. Le Lean permet de produire « au plus juste » {p:633}.</li></ul>

<h3>Choisir la bonne approche {p:410}</h3>
<table><tr><th>Approche</th><th>Durée</th><th>Solution</th><th>Exemple type</th></tr>
<tr><td>Kaizen</td><td>journée</td><td>connue a priori</td><td>bac de bouchons d'oreille vide</td></tr>
<tr><td>MARP (A3, 8D)</td><td>semaine</td><td>connue par le groupe</td><td>problème ponctuel à analyser</td></tr>
<tr><td>6σ DMAIC</td><td>mois</td><td>inconnue a priori</td><td>% de matière grasse hors spécification, cause inconnue</td></tr>
<tr><td>Management de projet complexe</td><td>année</td><td>stratégique</td><td>refonte d'organisation</td></tr></table>
<ul><li><b>Kaizen</b> = KAI (changement) + ZEN (mieux, bon). Ce sont de petites améliorations continues : un état d'esprit plus qu'une méthode {p:344} {p:635} {p:257}. Kaizen (continu, petits pas) ≠ innovation (rupture) {p:349}.</li>
<li><b>Les 10 règles du Kaizen</b> {p:15} : abandonner les idées fixes ; accueillir toutes les idées ; s'attaquer aux processus, jamais aux personnes ; ne pas chercher la perfection et gagner 40 à 60 % dès maintenant ; corriger l'erreur tout de suite, sur place ; utiliser l'intelligence plutôt que le portefeuille ; voir les problèmes comme des opportunités ; chercher les causes réelles avec les 5 Pourquoi ; prendre les idées de 10 personnes plutôt qu'attendre l'idée géniale d'une seule ; essayer, puis valider.</li>
<li><b>Résolution de problème</b> : « la chasse au défaut n'est pas la chasse au coupable » et « trouver la cause avant la solution » {p:355} {p:356}. Démarche générique en 5 étapes : définir, chercher les causes, trouver les solutions, valider, pérenniser {p:357}.</li>
<li><b>5 Pourquoi</b> = une cause racine unique ; <b>6M</b> = toutes les causes potentielles {p:365} {p:366}.</li>
<li><b>A3</b> (Toyota, lu de haut en bas : contexte, problème, objectifs, causes, mesures, plan d'action, contrôle) {p:255}. <b>8D</b> créé par Ford {p:399}. <b>PDCA</b> : Plan, Do, Check, Act, la roue de Deming {p:258} {p:352}.</li></ul>

<h3>Le temple Toyota (TPS) {p:257} {p:672}</h3>
<ul><li>Deux piliers : <b>Juste À Temps</b> (quantité) et <b>Jidoka</b> (qualité). Base : stabilité, standardisation.</li>
<li><b>Jidoka</b> = autonomation : la machine s'arrête dès qu'un problème apparaît (Sakichi Toyoda, métier à tisser) {p:257}.</li>
<li><b>Andon</b> (« lampe ») : signal lumineux ou sonore d'un problème, outil du Jidoka {p:255} {p:645}.</li>
<li><b>Poka Yoke</b> : détrompeur qui bloque l'opération, allume un voyant ou guide vers le bon du premier coup ; il est de préférence conçu par les opérateurs {p:258} {p:645}.</li>
<li><b>Heijunka</b> = nivellement du volume et du mix ; Heijunka box {p:257} {p:640}. <b>Gemba</b> = « là où se trouve la réalité » ; Genchi Genbutsu = aller voir sur le terrain {p:256}.</li>
<li><b>Maintenance autonome</b> : un des piliers de la TPM {p:258}. <b>Pace maker</b> (procédé cadenceur) ≠ goulot {p:258}.</li></ul>

<h3>Gaspillages {p:4} {p:256} {p:631}</h3>
<ul><li><b>3 M</b> : Muda = gaspillage ; Mura = variabilité ; Muri = excès, surcharge {p:256} {p:671}.</li>
<li><b>7 + 1 mudas</b> : transport, surstock, mouvements inutiles, étapes superflues (surprocess, sur-qualité), attente, <b>surproduction</b> (le pire), défauts, + <b>potentiel humain inexploité</b> {p:4} {p:631} {p:720}. Moyen mnémotechnique DAMNESS {p:4}.</li>
<li><b>VA</b> = ce que le client accepte de payer ; NVA nécessaire ; NVA = gaspillage {p:259} {p:631}.</li>
<li>Les réunions inefficaces sont un muda de sur-processus {p:15}.</li>
<li>Les stocks cachent les problèmes : c'est l'analogie du bateau {p:660}.</li></ul>

<h3>Indicateurs de flux {p:705}</h3>
<ul><li><b>Takt time</b> = temps disponible / demande client. Valable si la demande est à peu près constante {p:259} {p:633} {p:644}.
 <br>Exemples : 60 s pour 12 drones → 5 s {p:26} ; 16 000 pièces/mois en 2 × 8 h sur 20 jours → 1,2 min {p:711}.</li>
<li><b>Équilibrage UAP</b> : (Σ temps de cycle + 30 %) / takt = nombre de postes, à ajuster à ±20 % {p:26}.</li>
<li><b>Loi de Little</b> : TTP = en-cours / débit {p:12}. <b>Efficience de cycle</b> = temps VA / temps total d'écoulement {p:24} {p:256}.</li>
<li><b>Goulot</b> = opération la plus longue ; une heure perdue au goulot est une heure perdue pour tout le processus {p:644}.</li></ul>

<h3>TRS, TRG, TRE (NF E 60-182) {p:714}</h3>
<table><tr><th>Temps</th><th>Contenu</th></tr>
<tr><td>tT total</td><td>24 h par jour, 168 h par semaine</td></tr>
<tr><td>tO ouverture</td><td>horaires de travail, avec nettoyage, pauses, réunions, préventif</td></tr>
<tr><td>tR requis</td><td>volonté de produire, avec arrêts subis et programmés (pannes, changements de série, réglages)</td></tr>
<tr><td>tF fonctionnement</td><td>production de pièces bonnes et mauvaises</td></tr>
<tr><td>tN net</td><td>au temps de cycle de référence</td></tr>
<tr><td>tU utile</td><td>pièces bonnes × temps de cycle de référence</td></tr></table>
<ul><li><b>TRS</b> = tU / tR ; <b>TRG</b> = tU / tO (il inclut les arrêts planifiés) ; <b>TRE</b> = tU / tT {p:7} {p:714}.</li>
<li>Selon la TPM : TRS = disponibilité × performance × qualité ; objectif type en automobile : 85 % {p:715}.</li>
<li>Exemple : 80 pièces bonnes/h, cycle de 30 s → 80 × 30 / 3 600 ≈ 66 % {p:713}.</li>
<li>Pertes : pannes, réglages et changements de série, écarts de cadence et micro-arrêts, non-qualité {p:633}.</li></ul>

<h3>Kanban et flux tiré {p:649}</h3>
<ul><li>Kanban = « signe, affiche ». C'est une méthode d'appel par l'aval, un système à point de commande géré par le client {p:257} {p:649}. Kanban de production / de prélèvement {p:257}.</li>
<li>3 conditions : fiabilité et flexibilité du fournisseur, régularité de la consommation {p:659}.</li>
<li>Indice rouge = kanbans revenus pendant le délai de réaction ; indice vert = lot de fabrication. Dépasser le rouge → lancer ; atteindre le vert → arrêter {p:664}.</li>
<li>Variations de consommation : ~10 % acceptable ; de 10 à 30 %, il faut redimensionner souvent {p:668}.</li>
<li><b>Supermarché</b> : stock = (2 × fréquence d'appro) × consommation max. Ex. 2 × 1 h × 100 = 200 pièces {p:28} {p:259}.</li>
<li><b>Milkman</b> : réappro des manquants dès que la dernière pièce est prise, sans calcul de stock {p:258}. <b>Kitting</b> : kit de composants livré au poste, qui sert aussi de Poka Yoke {p:28} {p:258}.</li>
<li><b>FIFO</b> : condition nécessaire du flux tiré {p:256} {p:638}.</li>
<li>Flux poussé : MRP0 (besoins matières), MRP2 (ressources) {p:650}. <i>Les cours ne détaillent ni le PDP, ni le CBN, ni Wilson, ni le stock de sécurité.</i></li></ul>

<h3>TOC, la théorie des contraintes {p:679}</h3>
<ul><li>Eliyahu <b>Goldratt</b>, « Le But » (1984) {p:679}. Devise : « la somme des optima locaux n'est pas l'optimum global » {p:680}.</li>
<li>Règles : équilibrer les flux et non les capacités ; une perte au goulot est une perte pour le système ; un gain sur un non-goulot est un leurre ; lot de fabrication ≠ lot de transfert {p:683} {p:684}.</li>
<li>Drum-Buffer-Rope {p:688}. <b>Throughput</b> = revenu des ventes − coûts variables {p:689}.</li></ul>

<h3>VSM (cartographie de la chaîne de valeur, MIFA) {p:691}</h3>
<ul><li>Rother et Shook, « Learning to See ». Elle représente les flux d'information et de matière, de la commande à la livraison {p:259}.</li>
<li>Démarche : choisir la famille → dessiner la VSM actuelle en remontant depuis le client, à pied et à la main → analyser → VSM cible → plan d'action {p:695} {p:842}.</li>
<li>Données par étape : temps de cycle, temps de changement, ouverture, nombre d'opérateurs, rebuts… Stocks en pièces et en jours de couverture ; ligne de temps (séjour vs VA) {p:845} {p:848}.</li>
<li>Directives Lean : takt, flux continu, supermarchés, planifier un seul processus, Heijunka, flux tiré, prélèvement cadencé {p:695} {p:851}.</li></ul>

<h3>SMED et 5S</h3>
<ul><li><b>SMED</b> (Shigeo Shingo, Toyota) : le changement se mesure de la dernière pièce bonne à la première pièce bonne {p:258}.
<ol><li>Séparer l'interne (machine arrêtée) de l'externe (machine en marche).</li><li>Transformer l'interne en externe.</li><li>Rationaliser.</li></ol>
Objectifs par paliers de 50 %, moins de 10 min {p:258}. Changement plus court → lots plus petits → moins de stock {p:27} {p:259}.</li>
<li><b>5S</b> {p:4} {p:255} {p:261} :
<ul><li>Seiri : débarrasser l'inutile ;</li><li>Seiton : ranger, une place pour chaque chose ;</li><li>Seiso : nettoyer et inspecter ;</li><li>Seiketsu : standardiser, rendre évident (règles de rangement) ;</li><li>Shitsuke : rigueur, faire respecter au quotidien.</li></ul>
Finalité : éliminer le temps perdu à chercher {p:632}. Diagnostic 1 à 2 h ; autodiagnostic 5 à 10 min {p:262}.</li></ul>

<h3>Management opérationnel {p:15} {p:16}</h3>
<ul><li>Rituels d'animation calés sur le takt : takt lent → rituels espacés {p:15}.</li>
<li>Boucles : terrain, une par équipe, l'<b>AIC</b> ; fonctions support quotidiennes = rituel 2 ; comité de direction hebdomadaire = rituel 3 {p:16}.</li>
<li>Plus on monte dans les boucles, moins il y a de problèmes, mais plus leur impact client est fort. On commence par les boucles 1 et 2, simplement (papier, tableau blanc), avec 2 ou 3 indicateurs majeurs {p:17}.</li>
<li>Management visuel : diffuser l'info, rendre les problèmes visibles, Poka Yoke au sommet {p:637}. Stand-up meeting ≈ 15 min, debout {p:646}. Tableau de polyvalence, 4 niveaux {p:647}.</li></ul>

<h3>Qualité et ISO 9001</h3>
<ul><li>Qualité (ISO 9000) : aptitude d'un ensemble de caractéristiques intrinsèques à satisfaire des exigences {p:141}. Juran : aptitude à l'usage ; Crosby : conformité aux spécifications {p:142}.</li>
<li>Famille : 9000 principes et vocabulaire ; 9001 exigences ; 9004 performances durables ; 19011 audit {p:156}.</li>
<li><b>7 principes</b> : orientation client, leadership, implication du personnel, approche processus, amélioration, décision fondée sur des preuves, management des relations avec les parties intéressées {p:196}.</li>
<li>Chapitres en PDCA : 4 contexte, 5 leadership, 6 planification, 7 support, 8 réalisation, 9 évaluation des performances, 10 amélioration {p:199} {p:200}.</li>
<li>« doit » = exigence ; « il convient » = recommandation ; « peut » = autorisation {p:198}.</li>
<li>3 types de processus : management (pilotage), réalisation, support {p:173} {p:176}. Approche par les risques depuis 2015 ; AMDEC à privilégier {p:224} {p:225}.</li>
<li>Coût de la qualité : coût de non-qualité + coût d'obtention {p:226}.</li></ul>`},

{id:"DEF", titre:"Define (Définir)", html:`
<p class="resume">À retenir en priorité : les 3 livrables (charte, description haut niveau, voix du client), les 7 cases de la charte, les rôles BB/GB, CTQ et CTS, Kano, SIPOC, et les critères de choix d'un projet.</p>

<h3>Objectif {p:442}</h3>
<p>Choisir et cadrer le projet, identifier les CTQ, cartographier à haut niveau, fixer les limites, et vérifier qu'il n'existe pas de solution évidente {p:442}.</p>

<h3>Synthèse en 8 points (Muller, d'après Pillet) {p:464}</h3>
<ol><li><b>Choisir le problème</b> selon l'importance pour le client et le gain potentiel.</li>
<li><b>Formuler le problème</b> de façon factuelle et chiffrée (QQOQCPC).</li>
<li><b>Identifier les clients</b> et les impacts pour chacun.</li>
<li><b>Diagramme CTQ</b> : besoins, exigences, Y critiques, spécifications actuelles.</li>
<li><b>État actuel / état souhaité</b> : l'écart, ce qu'on modifie et ce qu'on conserve.</li>
<li><b>Cartographie</b> des processus.</li>
<li><b>Gains</b> mesurables et non mesurables, coûts de non-qualité.</li>
<li><b>Planification</b> : acteurs, macro-planning Gantt en semaines.</li></ol>

<h3>Livrables {p:433} {p:443} {p:556}</h3>
<ul><li>3 livrables : <b>charte</b>, <b>description haut niveau</b> du processus ou produit, <b>synthèse des voix</b> (VOC client, VOB business, VOE employés, VOS, VOP) et CTQ, plus la composition de l'équipe {p:433} {p:443}.</li>
<li>Jalon du cours :
<ul><li>D : charte, parties prenantes, SIPOC, VOC/VOE/VOS/VOB ;</li><li>M : CTQ et Y, plan de collecte, statistiques descriptives des Y ;</li><li>A : causes potentielles et leurs mesures {p:556}.</li></ul></li></ul>

<h3>Rôles {p:435} {p:546}</h3>
<table><tr><th>Rôle</th><th>Mission</th></tr>
<tr><td>Top management</td><td>moyens, stratégie, sélection des projets</td></tr>
<tr><td>Sponsor / champion</td><td>manager à l'origine de la demande ; suit l'avancement ; pérennise après le projet</td></tr>
<tr><td>Black Belt</td><td>chef de projet dédié à 100 % ; forme et accompagne les GB</td></tr>
<tr><td>Green Belt</td><td>chef de projet à temps partiel sur des projets simples, ou membre d'équipe en plus de sa fonction</td></tr></table>
<p>NF X06-091 : le GB conduit un <b>projet simple</b> et anime un <b>atelier simple</b> ; le BB conduit les projets complexes {p:253}. Projet simple = petite équipe et faible part du temps {p:244}. Parcours YB → GB → BB → MBB {p:50}.</p>

<h3>Choisir un projet {p:436} {p:437}</h3>
<ul><li><b>7 critères</b> : amélioration perçue par le client ; problème connu ; objectif SMART ; pas de solution a priori ; lien avec la stratégie ; outils 6σ applicables ; données quantifiées {p:436}.</li>
<li><b>3 critères de performance</b> : bénéfice client, gains financiers, amélioration de Y {p:437}.</li>
<li>Le 6σ convient aux problèmes à solution inconnue {p:410}.</li></ul>

<h3>Charte (7 cases) {p:456}</h3>
<ol><li>Description du problème</li><li>Indicateurs et objectifs</li><li>Valorisation des gains et coûts</li><li>Périmètre</li><li>Équipe</li><li>Analyse des risques</li><li>Planning</li></ol>
<p>La charte est le contrat et le moyen de communication entre le sponsor et le chef de projet. C'est le document de référence, mis à jour à chaque phase {p:456}. Elle sert à définir le problème, vérifier que c'est un vrai problème, que le chef de projet l'a compris, et à fixer contraintes, invariants et frontières.</p>

<h3>Voix du client, CTQ et CTS</h3>
<ul><li>Collecte de la VOC : réclamations, sondages, interviews, groupes de discussion, benchmarking, études de marché {p:444} {p:648}. Value demand vs failure demand {p:643}.</li>
<li><b>CTQ</b> (Critical To Quality) : Besoin → Exigences → Caractéristiques → Spécification ; c'est l'analyse fonctionnelle qui définit les CTQ {p:446} {p:634}.</li>
<li><b>CTS</b> (Critical To Satisfaction) = CTQ (qualité) + CTC (coût) + CTD (délai) {p:55}.</li>
<li><b>NPS</b> = % promoteurs (9-10) − % détracteurs (0-6) {p:641}.</li></ul>

<h3>Modèle de Kano {p:448} {p:643}</h3>
<table><tr><th>Catégorie</th><th>Absente ou faible</th><th>Présente ou bonne</th></tr>
<tr><td>Obligatoire (« devrait être »)</td><td>insatisfaction</td><td>indifférence</td></tr>
<tr><td>Proportionnelle (performance)</td><td>insatisfaction</td><td>satisfaction proportionnelle</td></tr>
<tr><td>Attractive (séduction)</td><td>pas d'insatisfaction</td><td>enthousiasme</td></tr>
<tr><td>Indifférente, opposée (hostile), questionnable</td><td colspan="2">sans effet, rejet, réponse incohérente</td></tr></table>
<p>La fiche outil le dit : Kano sert à <b>catégoriser les critères et fonctions du produit</b> {p:643}. C'est la réponse officielle de l'exemple d'examen.</p>

<h3>Outils de cadrage</h3>
<ul><li><b>SIPOC</b> : Suppliers, Inputs, Process, Outputs, Customers {p:451}.</li>
<li><b>QQOQCPC</b> : Qui, Quoi, Où, Quand, Comment, Pourquoi, Combien {p:359}.</li>
<li><b>Est / N'est pas</b> {p:452}. <b>Dedans / Dehors</b> : la frontière {p:454}. <b>Gains et coûts</b> {p:455}.</li>
<li><b>Parties prenantes</b> : Pouvoir (1 à 5), Intérêt (−5 à +5), Engagement (0 à 5) {p:445}. <b>RACI</b> : Réalise, Approuve, Consulté, Informé {p:57}. Belbin pour l'équipe {p:432}.</li>
<li>Gemba walk : quelles tâches ? quels problèmes ? quelles idées ? {p:3}</li>
<li>Tableau des outils par phase {p:268} {p:432} {p:434}.</li></ul>`},

{id:"MES", titre:"Measure (Mesurer)", html:`
<p class="resume">À retenir en priorité : répétabilité et reproductibilité, seuils du %R&R et du Cmc, loi normale, Cp/Cpk/Pp/Ppk, z et la table DPMO, Taguchi.</p>

<h3>Synthèse en 7 points {p:548}</h3>
<ol><li><b>Boîte noire</b> du processus : Y critiques, spécifications, X a priori (entrées, pilotage, bruits) {p:450}.</li>
<li><b>Moyen de mesure</b> et procédure figée.</li>
<li><b>Capabilité du moyen de mesure (R&R)</b> : chaîne d'étalonnage ; Cmc &lt; 3 → améliorer ; Cmc &gt; 4 → continuer ; verrouiller le processus par une instruction de contrôle.</li>
<li><b>Réduire la variabilité</b> a priori (causes-effet 5M, fixer des paramètres).</li>
<li><b>Observer</b> : cartes d'observation, feuilles de relevés.</li>
<li><b>Capabilité du processus</b> : moyenne, σ, normalité, indicateurs.</li>
<li><b>Actualiser</b> les gains et coûts.</li></ol>
<p>Campagne de relevés des Y : graphique en fréquences, position et dispersion, Cp, Cpk, z ; distinguer mesurable et non mesurable (DPU, DPO) {p:480}. Lord Kelvin : on n'améliore que ce qu'on mesure {p:467}.</p>

<h3>Système de mesure : MSA, R&R</h3>
<ul><li>Variabilité observée = variabilité du processus + variabilité du système de mesure (répétabilité de l'instrument + reproductibilité des opérateurs) {p:468} {p:470}.</li>
<li><b>Répétabilité</b> : même méthode, même instrument, même opérateur, court intervalle. <b>Reproductibilité</b> : différents opérateurs ou instruments {p:469} {p:906}.</li>
<li>Autres qualités du système : justesse, discrimination, linéarité, stabilité {p:468}.</li>
<li>R&R <b>croisée</b> ; <b>emboîtée</b> si l'essai est destructif ; méthode ANOVA préférée {p:474}. Par défaut : 10 pièces × 3 opérateurs × 2 répétitions {p:908}.</li></ul>
<table><tr><th>%R&R</th><th>Verdict (Muller)</th></tr>
<tr><td>&lt; 10 %</td><td>acceptable, souhaitable</td></tr><tr><td>10-20 %</td><td>acceptable</td></tr>
<tr><td>20-30 %</td><td>acceptable selon l'application et les coûts</td></tr><tr><td>&gt; 30 %</td><td>amélioration nécessaire, non capable</td></tr></table>
<p class="muted">Variantes : {p:910} donne 10-20 % = limite ; Minitab {p:911} donne 10-30 % = limite.</p>
<ul><li>Lecture des graphiques Minitab {p:477} :
<ul><li>carte R toujours dans les limites ;</li><li>carte X̄ avec au moins 50 % des points hors limites, sinon le système ne distingue pas les pièces ;</li><li>ligne opérateur horizontale = pas d'effet opérateur ;</li><li>lignes qui se croisent = interaction opérateur/pièce.</li></ul></li>
<li><b>Charbonneau</b> : 10 pièces × 2 ou 3 opérateurs ; σ = R̄/d2 ; Cmc = (TS − TI) / 6σ ; capable si Cmc &gt; 4 ; Ici % = dispersion / IT &lt; 25 % {p:401} {p:479}.</li>
<li>Précision de l'appareil ≥ 1/10 de la dispersion {p:1033}.</li></ul>

<h3>Loi normale {p:423}</h3>
<table><tr><th>Intervalle</th><th>% inclus</th><th>% hors intervalle</th></tr>
<tr><td>±1σ</td><td>68,26 %</td><td>31,74 %</td></tr><tr><td>±2σ</td><td>95,44 %</td><td>4,56 %</td></tr>
<tr><td>±3σ</td><td>99,73 %</td><td>0,27 % (0,135 % par côté)</td></tr><tr><td>±4σ</td><td>99,994 %</td><td>0,006 %</td></tr></table>
<ul><li>Théorème central limite : de nombreux facteurs indépendants et du même ordre de grandeur donnent une loi normale {p:753}.</li>
<li>Histogramme : Kt = 1 + 10 log(N)/3 ou √N classes, par exemple 7 pour 50 valeurs {p:1028}. Il montre la forme de la distribution {p:369}.</li>
<li>Types de données : continues ; discrètes/attributs ; ordinales {p:63} {p:949}.</li></ul>

<h3>Capabilités {p:788}</h3>
<table><tr><th>Indice</th><th>Formule</th><th>Dispersion</th></tr>
<tr><td>Cp</td><td>IT / 6σ</td><td>court terme</td></tr>
<tr><td>Cpk</td><td>min(TS − X̄ ; X̄ − TI) / 3σ</td><td>court terme</td></tr>
<tr><td>Pp, Ppk</td><td>mêmes formules</td><td>σ global, long terme</td></tr>
<tr><td>Cm, Cmk</td><td>machine</td><td>dispersion instantanée {p:1033}</td></tr></table>
<ul><li>&lt; 1 non capable ; = 1 juste capable (0,27 % hors tolérance si centré) ; &gt; 1,33 capable {p:789}. Seuils : 1,33 (ISO 9000) ; 1,66 (QS 9000) ; Cm, Cmk &gt; 2 {p:1033}.</li>
<li><b>Cpk ≤ Cp</b> toujours ; Cp = Cpk ⇔ procédé centré {p:788}.</li>
<li>Cp = 1,33 ⇔ IT = 8σ → 0,006 % NC {p:784}. Cpk = 1,33 → tolérance la plus proche à 4σ, donc à 1σ de la limite de contrôle (3σ) {p:798}.</li>
<li>Exemple 1 : µ = 100, σ = 3, tolérances 98-104 → Cp = 0,33, environ 34 % NC {p:785}.
 <br>Exemple 2 : µ = 103,5, σ = 0,5, TS = 104 → dispersion faible mais décentrée, environ 16 % NC {p:787}.</li>
<li><b>Taguchi</b> : perte L = K(X − cible)². Il faut viser la cible ET réduire la dispersion ; être dans la tolérance ne suffit pas {p:775} {p:778}.</li></ul>

<h3>z du processus et Six Sigma</h3>
<ul><li>z = min((TS − X̄)/σ ; (X̄ − TI)/σ) : le nombre d'écarts types jusqu'à la tolérance la plus proche {p:426} {p:532}.</li>
<li>6σ : la moyenne est à 6 écarts types de la tolérance la plus proche {p:425}. On admet un décalage de 1,5σ non détecté, d'où 3,4 ppm {p:534} {p:1034}.</li></ul>
<table><tr><th>z</th><th>1</th><th>2</th><th>3</th><th>4</th><th>4,5</th><th>5</th><th>6</th></tr>
<tr><td>DPMO</td><td>697 672</td><td>308 770</td><td>66 810</td><td>6 210</td><td>1 350</td><td>233</td><td>3,4</td></tr></table>
<p class="muted">Tables {p:427} {p:1041}. 6σ = 99,99966 % conformes {p:428}.</p>`},

{id:"ANA", titre:"Analyse (Analyser)", html:`
<p class="resume">À retenir en priorité : choisir le test selon le type de Y et de X, « p bas → Ha », les risques α et β, les conditions de chaque test, la boîte à moustaches et les 5 niveaux d'analyse.</p>

<h3>Objectif {p:484}</h3>
<p>Découvrir les causes racines et <b>prouver statistiquement</b> Y = f(X). C'est la phase la plus longue {p:484}. Livrable : les causes racines validées et priorisées {p:433}. Mesurer donne des indices de non-performance ; Analyser prouve l'influence des X.</p>

<h3>Synthèse en 6 points {p:550}</h3>
<ol><li>Analyser Y : normalité, variations temporelles, chutes de capabilité.</li><li>Analyser les X qui peuvent influer.</li>
<li>Lister les symptômes et faire des hypothèses de causes.</li><li>Analyser la relation Y/X : graphiques, tests, explication rationnelle.</li>
<li>Hiérarchiser les X par ANAVAR ou régression ; plan d'expériences.</li><li>Actualiser les gains et coûts.</li></ol>

<h3>Les 5 niveaux d'analyse {p:485} {p:551}</h3>
<table><tr><th>Niveau</th><th>Outils</th></tr>
<tr><td>1 Expérience (sans données)</td><td>Ishikawa 6M, 5 Pourquoi, vote pondéré</td></tr>
<tr><td>2 Chiffres</td><td>compter les apparitions, feuille de relevés</td></tr>
<tr><td>3 Graphiques</td><td>Pareto, diagramme de concentration des défauts</td></tr>
<tr><td>4 Statistique descriptive</td><td>histogramme, boîte à moustaches, multi-vari</td></tr>
<tr><td>5 Statistique inférentielle</td><td>tests d'hypothèses, corrélation, plans d'expériences</td></tr></table>
<ul><li><b>Ishikawa 6M</b> : Moyens, Matières, Milieu, Main d'œuvre, Méthodes, Mesure {p:363}. <b>Pareto</b> 80/20 {p:370}. Courbe ABC : A = 20 % des articles pour 80 % de la valeur {p:497}. <b>Concentration des défauts</b> : localiser le point faible du produit {p:491}.</li>
<li><b>Boîte à moustaches</b> : Q1, médiane, Q3 ; moustaches jusqu'à Q3 + 1,5(Q3 − Q1) et Q1 − 1,5(Q3 − Q1) ; au-delà, valeur aberrante (*) {p:501}. Elle compare des groupes, mais ne prouve rien sans test {p:965}.</li>
<li><b>Multi-vari</b> : variations de position, d'unité à unité, cycliques, temporelles. Ce n'est pas une preuve statistique {p:502} {p:505}.</li></ul>

<h3>Choisir le test {p:508} {p:966}</h3>
<table><tr><th>Y</th><th>X</th><th>Outil</th></tr>
<tr><td>continu</td><td>discret, 2 groupes</td><td>test t (apparié si mêmes individus)</td></tr>
<tr><td>continu</td><td>discret, 2 groupes ou plus</td><td>ANOVA (moyennes) ; égalité des variances (dispersion, « régularité »)</td></tr>
<tr><td>discret</td><td>discret</td><td>Khi 2</td></tr>
<tr><td>continu</td><td>continu</td><td>régression, corrélation</td></tr>
<tr><td>discret</td><td>continu</td><td>régression logistique, ou inverser X et Y</td></tr></table>
<p>L'ANOVA est préférée au test t, même pour 2 groupes {p:888}.</p>

<h3>Hypothèses et risques {p:509}</h3>
<ul><li><b>H0</b> = pas d'écart, égalité. <b>Ha</b> = il y a un écart.</li>
<li><b>p bas → Ha</b> (on rejette H0) ; <b>p haut → H0</b>, mais « pas de preuve » ≠ « preuve d'égalité » {p:883} {p:954}.</li>
<li><b>α</b> (1re espèce) : conclure à un écart qui n'existe pas, condamner un innocent. <b>β</b> (2e espèce) : ne pas voir un écart réel, acquitter un coupable {p:509} {p:510} {p:943}. Puissance = 1 − β {p:912}.</li>
<li>Le test de normalité est un test de NON-normalité : p &lt; 0,05 → non normal {p:883}. Anderson-Darling est le plus robuste ; N &lt; 15 insuffisant ; N &gt; 30 suffisant {p:947} {p:956}.</li>
<li>Si Y n'est pas normal, il y a au moins une cause spéciale (la réciproque est fausse) {p:956}. Solutions : valeurs aberrantes (1,5 × IQR), autre loi, transformation de Box-Cox {p:894} {p:895}.</li></ul>

<h3>Conditions de validité {p:967} {p:968}</h3>
<table><tr><th>Test</th><th>Conditions</th></tr>
<tr><td>Test t</td><td>échantillons normaux, mesures indépendantes ; Welch si variances inégales ; ddl = n1 + n2 − 2 {p:970}</td></tr>
<tr><td>t apparié</td><td>différences normales {p:977}</td></tr>
<tr><td>ANOVA, régression</td><td>résidus normaux, indépendants, stables {p:979}</td></tr>
<tr><td>Égalité des variances</td><td>Bartlett (si normalité) ou Levene (sans) ; Minitab donne les deux, donc rien à vérifier avant {p:971}</td></tr>
<tr><td>Corrélation</td><td>Pearson (variables normales) ; sinon Spearman</td></tr>
<tr><td>Khi 2</td><td>effectifs théoriques ≥ 5, sinon regrouper ; ddl = (r − 1)(c − 1) {p:975} {p:976}</td></tr></table>

<h3>Régression et corrélation</h3>
<ul><li>R va de −1 à +1 : forte ou faible, positive ou négative ; R ≈ 0 n'exclut pas une relation non linéaire {p:511} {p:512}.</li>
<li><b>R²</b> = % de variation expliquée ; <b>R² ajusté</b> pour comparer des modèles à nombre de X différent ; <b>R² prévu</b> pour la capacité de prévision {p:985}.</li>
<li>Corrélation ≠ causalité {p:990}. GLM : FIV &lt; 5 ; on retire les termes à p &gt; 0,05 {p:902}.</li>
<li>Intervalle de confiance d'une proportion : f ± 1,96 √(f(1 − f)/n) à 95 % {p:976}.</li></ul>`},

{id:"IMP", titre:"Improve (Améliorer)", html:`
<p class="resume">À retenir en priorité : la démarche (générer, choisir, valider, analyser les risques, planifier), les critères Effet/Faisabilité/Économie, le pilote, l'AMDEC (IPR = F × G × D) et les plans d'expériences.</p>

<h3>Synthèse en 6 points {p:552} {p:553}</h3>
<ol><li><b>Synthèse</b> des étapes précédentes : les X à approfondir.</li>
<li><b>Générer des solutions</b> : regarder le problème sous tous les angles, tout le monde propose. On sélectionne sur 3 critères : <b>Effet</b> (cela résout-il le problème ?), <b>Faisabilité</b>, <b>Économie</b> (coût, gain).</li>
<li><b>Valider</b> : processus expérimental, essais, fixer les X (ratio signal/bruit), <b>essais de confirmation</b>, nouvelles capabilités.</li>
<li><b>Analyser les risques</b> : AMDEC sur la solution retenue.</li>
<li><b>Planifier</b> : acteurs, étapes, liens, jalons, plan de changement.</li>
<li><b>Actualiser</b> les gains et coûts.</li></ol>
<p>Livrables : solutions, validation de leur impact, plan d'action {p:433} ; chantier pilote {p:432} {p:543}.</p>

<h3>Générer et choisir des solutions</h3>
<ul><li><b>Brainstorming</b> : un animateur ; objectif écrit et compris ; interdiction de critiquer ; pas d'autocensure ; toutes les idées sont bonnes ; on trie, regroupe et ordonne seulement à la fin {p:361}.</li>
<li><b>Technique de l'inversion</b> : « que faudrait-il faire pour générer le problème ? » {p:553}. <b>TRIZ</b> : 40 principes, contradictions {p:647}. Diagramme des affinités {p:373}.</li>
<li><b>Vote pondéré</b> : rapide (3 à 5 idées) ou par critères, notes 1-9 ou 1, 3, 9 × poids {p:375}.</li>
<li><b>Matrices de choix</b> : efficacité/impact vs coût/faisabilité/effort {p:376}. <b>Matrice de Pugh</b> : tri croisé des solutions face à une référence {p:93}.</li>
<li>« Ce qui est simple est faux, ce qui est compliqué est inapplicable » {p:379}.</li></ul>

<h3>Plans d'expériences {p:644}</h3>
<ul><li>3 types : <b>filtrage</b> (criblage : trouver les paramètres critiques), <b>optimisation</b> (affiner les niveaux), <b>vérification</b> (confirmer). On finit toujours par un essai de confirmation {p:644}.</li>
<li>Criblage (Taguchi, Plackett-Burman), plans factoriels, surfaces de réponse {p:93}. Seule l'ANAVAR prouve l'effet ; Taguchi réduit le nombre d'essais {p:505}.</li></ul>

<h3>AMDEC (FMEA) {p:265}</h3>
<ul><li>Née dans les années 1960 aux USA, pour la sécurité des avions {p:266}. C'est une méthode a priori.</li>
<li><b>3 types</b> : produit (« concevoir bien du 1er coup »), processus (« fabriquer bien du 1er coup »), moyen de production (sécurité, disponibilité) {p:271}.</li>
<li><b>4 étapes</b> : initialisation, modélisation fonctionnelle (pieuvre, bloc diagramme), analyse des défaillances, actions {p:272}. Groupe de <b>5 à 8 personnes</b> et un animateur garant de la méthode {p:273}.</li>
<li><b>Mode</b> = la manière dont le système peut s'arrêter ou fonctionner en dégradé ; chaîne <b>cause → mode → effet</b> {p:283} {p:287}. Détection = moyens actuels qui empêchent le mode ou la cause {p:288}.</li>
<li><b>Cotation</b> : F (occurrence), G (gravité, liée à l'effet), D (non-détection : note forte si la défaillance risque d'atteindre l'utilisateur) {p:291}. Grilles de 1 à 4 ou de 1 à 10 {p:296} {p:317}.</li>
<li><b>IPR = F × G × D</b> (criticité), à comparer à un seuil {p:282} {p:292}. Matrice F × G {p:294}.</li>
<li>Réduire la criticité en agissant sur G, F ou D ; plan d'actions ; IPR avant et après {p:300} {p:316}. « Un risque identifié est déjà un risque limité » {p:639}.</li>
<li>Méthodes voisines : HACCP (agroalimentaire), HAZOP (chimie), HFMEA (santé) {p:302}.</li></ul>

<h3>Outils Lean mobilisés</h3>
<ul><li>SMED (interne/externe) {p:258} ; 5S {p:261} ; Poka Yoke {p:645} ; cellule en U (moins d'en-cours, visibilité, flexibilité) {p:642} ; Kaizen {p:635}.</li>
<li>Matrice impact/faisabilité, pilote, plan de déploiement {p:432}.</li></ul>`},

{id:"CTL", titre:"Control (Maîtriser)", html:`
<p class="resume">À retenir en priorité : Maîtriser = contrôler + standardiser ; types de cartes et formules ; α = 0,27 % ; les règles de pilotage ; journal de bord ; bilan et clôture.</p>

<h3>Synthèse : contrôler {p:554}</h3>
<ol><li><b>Bloc diagramme</b> du processus avec les X critiques à mettre sous contrôle.</li>
<li>Fixer les <b>tolérances des X</b> (cohérence X/Y, robustesse aux bruits).</li>
<li>Pour chaque X : type de contrôle, <b>limites de contrôle</b>, <b>règles de pilotage</b>.</li>
<li><b>Éliminer les causes d'erreurs</b> : systèmes « zéro défaut », documentation du poste.</li>
<li><b>Suivre les capabilités</b> sur Y.</li>
<li>Actualiser les gains et coûts.</li></ol>

<h3>Synthèse : standardiser {p:555}</h3>
<ul><li><b>Simplifier</b> : audit de poste, écarts entre standard et pratique.</li>
<li><b>Pérenniser</b> : documentation, bonnes pratiques diffusées, indicateurs.</li>
<li><b>Bilan</b> technique, financier, humain, méthodologique.</li>
<li><b>Clôture</b> : documenter, présenter, diffuser à tous les BB, fêter la fin du projet.</li></ul>
<p>Maîtriser = <b>contrôler</b> (MSP sur les points critiques) + <b>standardiser</b> (cliquets anti-retour) {p:520}. Livrables : plan de contrôle, verrouillage, formation, remise au sponsor, standardisation, duplication {p:433}. Standard = mode opératoire figé selon les meilleures pratiques ; il agit comme une cale {p:631}.</p>

<h3>SPC / MSP : principes {p:737}</h3>
<ul><li>Le contrôle à 100 % est inefficace. On passe de « produire puis contrôler » à « contrôler à la source et prévenir » {p:740} {p:742}.</li>
<li>Causes <b>communes</b> (aléatoires) : on vit avec, ou on change le système. Causes <b>spéciales</b> (assignables) : actions correctives {p:780}.</li>
<li>La carte de contrôle est un outil de maîtrise, pas un tri des produits. Les limites de contrôle ne sont pas des tolérances : les comparer n'a pas de sens {p:513} {p:638}.</li>
<li>Expérience de l'entonnoir de Deming : régler sur une seule mesure aggrave la dispersion {p:419}.</li>
<li>Le plus difficile en pratique : faire adhérer les opérateurs (selon le corrigé).</li></ul>

<h3>Types de cartes {p:792} {p:827}</h3>
<table><tr><th>Carte</th><th>Usage</th><th>Limites</th></tr>
<tr><td>X̄-R</td><td>mesures, sous-groupes (n = 5 classique)</td><td>X̿ ± A2·R̄ ; R : D3·R̄, D4·R̄</td></tr>
<tr><td>X̄-S, I-MR</td><td>mesures ; I-MR pour des valeurs individuelles</td><td></td></tr>
<tr><td>np</td><td>nombre de NC, taille constante</td><td>np̄ ± 3√(np̄(1 − p̄))</td></tr>
<tr><td>p</td><td>proportion de NC, taille variable</td><td>p̄ ± 3√(p̄(1 − p̄)/ni)</td></tr>
<tr><td>c</td><td>nombre de non-conformités</td><td>c̄ ± 3√c̄</td></tr>
<tr><td>u</td><td>non-conformités par unité</td><td>ū ± 3√(ū/ni)</td></tr>
<tr><td>CUSUM, EWMA</td><td>petites dérives</td><td></td></tr></table>
<ul><li>Constantes pour n = 5 : A2 = 0,577 ; d2 = 2,326 ; D4 = 2,114 ; D3 = 0. Pour n = 2 : A2 = 1,880 ; d2 = 1,128 ; D4 = 3,267 {p:808} {p:401}.</li>
<li>Limites de contrôle à ±3σ et de surveillance à ±2σ, avec le σ de la caractéristique tracée {p:798}. σ des moyennes = σ/√n, donc la carte X̄ est plus serrée que la carte I {p:804}.</li>
<li>Zones : 68 % / 27,2 % / 4,3 % / 0,27 % {p:803}.</li></ul>

<h3>Risques et efficacité {p:811}</h3>
<ul><li><b>α</b> = 0,27 % avec des limites à ±3σ : risque <b>fournisseur</b>, fausse alarme. <b>β</b> : risque <b>client</b>, déréglage non vu {p:811}.</li>
<li>Courbes d'efficacité : avec n = 5, un décalage de 1σ échappe à un point environ 77 % du temps {p:817}.</li>
<li>Échantillonnage : prélever au moins 4 fois plus souvent que les déréglages ; selon la cadence, la fréquence des déréglages et l'importance de la caractéristique {p:819} {p:1037}.</li>
<li>Avant de mettre en place les cartes : Cp, Cpk &gt; 1,66 ; Cm, Cmk &gt; 2 ; z &gt; 6 {p:828} {p:1039}.</li></ul>

<h3>Règles de pilotage (d'après Pillet) {p:1038}</h3>
<table><tr><th>Situation</th><th>Action</th></tr>
<tr><td>1 point hors limites de contrôle</td><td>régler</td></tr>
<tr><td>plus de 7 points consécutifs du même côté</td><td>régler</td></tr>
<tr><td>plus de 7 points croissants ou décroissants</td><td>régler</td></tr>
<tr><td>1 point au-delà de la limite de surveillance</td><td>reprélever</td></tr>
<tr><td>2 points sur 3 au-delà de la surveillance</td><td>population bimodale ?</td></tr>
<tr><td>tous les points près du centre</td><td>recalculer les limites, espacer les prélèvements</td></tr>
<tr><td>carte R sous la limite inférieure</td><td>la capabilité s'améliore</td></tr></table>
<p><b>Dans tous les cas : renseigner le journal du procédé</b> et vérifier que ce n'est pas une erreur de mesure {p:1038}. Attributs : une amélioration nette (1 % au lieu de 5 %) est aussi une cause spéciale, à analyser pour la conserver {p:822}.</p>`},

{id:"FORM", titre:"Formulaire & chiffres clés", html:`
<p class="resume">Les formules et seuils à avoir sous les yeux le jour de l'examen.</p>
<h3>Flux et performance</h3>
<table><tr><th>Indicateur</th><th>Formule</th><th>Réf.</th></tr>
<tr><td>Takt time</td><td>temps disponible / demande client</td><td>{p:633}</td></tr>
<tr><td>Nombre de postes</td><td>(Σ temps de cycle + 30 %) / takt</td><td>{p:26}</td></tr>
<tr><td>Loi de Little</td><td>temps de traversée = en-cours / débit</td><td>{p:12}</td></tr>
<tr><td>TRS</td><td>temps utile / temps requis = dispo × perf × qualité</td><td>{p:714} {p:715}</td></tr>
<tr><td>TRG / TRE</td><td>temps utile / temps d'ouverture ; / temps total</td><td>{p:714}</td></tr>
<tr><td>Stock supermarché</td><td>(2 × fréquence d'appro) × conso max</td><td>{p:28}</td></tr>
<tr><td>Throughput (TOC)</td><td>ventes − coûts variables</td><td>{p:689}</td></tr>
<tr><td>NPS</td><td>% promoteurs − % détracteurs</td><td>{p:641}</td></tr>
<tr><td>AMDEC</td><td>IPR = F × G × D</td><td>{p:292}</td></tr></table>
<h3>Statistiques</h3>
<table><tr><th>Élément</th><th>Formule ou valeur</th><th>Réf.</th></tr>
<tr><td>Loi normale</td><td>±1σ 68,26 % ; ±2σ 95,44 % ; ±3σ 99,73 % ; ±4σ 99,994 %</td><td>{p:423}</td></tr>
<tr><td>Classes d'histogramme</td><td>1 + 10 log(N)/3 ou √N</td><td>{p:1028}</td></tr>
<tr><td>Boîte à moustaches</td><td>aberrant au-delà de Q3 + 1,5(Q3 − Q1)</td><td>{p:501}</td></tr>
<tr><td>Khi 2</td><td>ddl = (r − 1)(c − 1) ; effectifs théoriques ≥ 5</td><td>{p:975} {p:976}</td></tr>
<tr><td>Test t</td><td>ddl = n1 + n2 − 2</td><td>{p:970}</td></tr>
<tr><td>IC d'une proportion (95 %)</td><td>f ± 1,96 √(f(1 − f)/n)</td><td>{p:976}</td></tr>
<tr><td>Décision</td><td>p &lt; 0,05 → Ha ; p ≥ 0,05 → pas de preuve</td><td>{p:954}</td></tr></table>
<h3>Capabilité et Six Sigma</h3>
<table><tr><th>Élément</th><th>Formule ou valeur</th><th>Réf.</th></tr>
<tr><td>Cp</td><td>IT / 6σ</td><td>{p:788}</td></tr>
<tr><td>Cpk</td><td>min(TS − X̄ ; X̄ − TI) / 3σ</td><td>{p:788}</td></tr>
<tr><td>Seuils</td><td>&lt; 1 non capable ; &gt; 1,33 capable (ISO 9000) ; 1,66 (QS 9000) ; Cm, Cmk &gt; 2</td><td>{p:789} {p:1033}</td></tr>
<tr><td>z</td><td>min((TS − X̄)/σ ; (X̄ − TI)/σ)</td><td>{p:532}</td></tr>
<tr><td>DPMO</td><td>z = 3 → 66 810 ; 4 → 6 210 ; 5 → 233 ; 6 → 3,4</td><td>{p:427}</td></tr>
<tr><td>%R&R</td><td>&lt; 10 % bon ; 10-30 % selon les cas ; &gt; 30 % non capable</td><td>{p:471}</td></tr>
<tr><td>Charbonneau</td><td>Cmc = IT / (6 R̄/d2) ; capable si &gt; 4 ; &lt; 3 améliorer</td><td>{p:401} {p:482}</td></tr>
<tr><td>Perte de Taguchi</td><td>L = K(X − cible)²</td><td>{p:778}</td></tr></table>
<h3>Cartes de contrôle</h3>
<table><tr><th>Élément</th><th>Formule ou valeur</th><th>Réf.</th></tr>
<tr><td>Carte X̄</td><td>X̿ ± A2·R̄ (n = 5 : A2 = 0,577)</td><td>{p:808}</td></tr>
<tr><td>Carte R</td><td>LSC = D4·R̄ (n = 5 : 2,114) ; LIC = D3·R̄ (0)</td><td>{p:808}</td></tr>
<tr><td>σ estimé</td><td>R̄ / d2 (n = 5 : 2,326 ; n = 2 : 1,128)</td><td>{p:808}</td></tr>
<tr><td>Écart type des moyennes</td><td>σ / √n</td><td>{p:804}</td></tr>
<tr><td>Attributs</td><td>np̄ ± 3√(np̄(1 − p̄)) ; p̄ ± 3√(p̄(1 − p̄)/n) ; c̄ ± 3√c̄ ; ū ± 3√(ū/n)</td><td>{p:827}</td></tr>
<tr><td>Risque α</td><td>0,27 % à ±3σ</td><td>{p:811}</td></tr></table>
<p class="muted">Tables complètes : loi normale {p:1040}, Student {p:1042}, Khi 2 {p:1043}, constantes {p:1035}.</p>`},

{id:"GLOS", titre:"Glossaire Lean & 6σ", html:`
<p class="resume">Définitions courtes, surtout d'après le glossaire de la norme NF X06-091 {p:255}.</p>
<table>
<tr><th>Terme</th><th>Définition</th></tr>
<tr><td>5S</td><td>Seiri débarrasser, Seiton ranger, Seiso nettoyer, Seiketsu rendre évident par des standards, Shitsuke rigueur {p:255}</td></tr>
<tr><td>A3</td><td>Outil Toyota de résolution de problème sur une feuille A3 : contexte → problème → objectifs → causes → mesures → plan d'action → contrôle {p:255}</td></tr>
<tr><td>Analyse ABC</td><td>Segmenter les articles selon la fréquence de la demande {p:255}</td></tr>
<tr><td>Andon</td><td>« Lampe » : signal visuel d'un statut ou d'une anomalie {p:255}</td></tr>
<tr><td>AMDEC</td><td>Analyse des modes de défaillance, de leurs effets et de leur criticité {p:267}</td></tr>
<tr><td>Cellule (UAP, EAP)</td><td>Regrouper les machines d'une famille de pièces : moins de stocks et de délais {p:256}</td></tr>
<tr><td>CTQ / CTS</td><td>Critical To Quality / To Satisfaction (CTQ + CTC + CTD) {p:55}</td></tr>
<tr><td>DMAIC</td><td>Définir, Mesurer, Analyser, Améliorer, Maîtriser (Contrôler) {p:429}</td></tr>
<tr><td>DPMO</td><td>Défauts par million d'opportunités {p:427}</td></tr>
<tr><td>Efficience de cycle</td><td>Temps VA / temps total d'écoulement {p:256}</td></tr>
<tr><td>FIFO</td><td>Premier entré, premier sorti ; condition du flux tiré {p:256}</td></tr>
<tr><td>Gemba</td><td>« Là où se trouve la réalité » : le terrain {p:256}</td></tr>
<tr><td>Genchi Genbutsu</td><td>Aller voir et débattre sur le terrain, avec les opérateurs {p:256}</td></tr>
<tr><td>Hansei</td><td>Se remettre en question {p:641}</td></tr>
<tr><td>Heijunka</td><td>Nivellement du volume et du mix ; Heijunka box {p:257}</td></tr>
<tr><td>Jidoka</td><td>Autonomation : arrêt dès qu'un problème apparaît ; pilier du TPS avec le JAT {p:257}</td></tr>
<tr><td>Kaizen</td><td>Kai changement, Zen mieux : amélioration continue, état d'esprit {p:257}</td></tr>
<tr><td>Kanban</td><td>« Signe, affiche » : autorise la fabrication ou le prélèvement en flux tiré {p:257}</td></tr>
<tr><td>Kitting</td><td>Livraison au poste d'un kit de composants {p:258}</td></tr>
<tr><td>Maintenance autonome</td><td>Pilier de la TPM : l'opérateur assure l'entretien courant {p:258}</td></tr>
<tr><td>MARP</td><td>Méthode d'amélioration et de résolution de problème (A3, 8D) {p:353}</td></tr>
<tr><td>Milkman</td><td>Tournée de réapprovisionnement des manquants {p:258}</td></tr>
<tr><td>MSP / SPC</td><td>Maîtrise statistique des procédés : capabilités et cartes de contrôle {p:737}</td></tr>
<tr><td>Muda, Mura, Muri</td><td>Gaspillage, variabilité, excès {p:256}</td></tr>
<tr><td>Pace maker</td><td>Procédé qui donne le rythme ; ≠ goulot {p:258}</td></tr>
<tr><td>PDCA</td><td>Plan, Do, Check, Act : roue de Deming {p:258}</td></tr>
<tr><td>Poka Yoke</td><td>Détrompeur {p:258}</td></tr>
<tr><td>R&R</td><td>Répétabilité et reproductibilité du système de mesure {p:469}</td></tr>
<tr><td>SIPOC</td><td>Suppliers, Inputs, Process, Outputs, Customers {p:451}</td></tr>
<tr><td>SMED</td><td>Changement rapide d'outil, de la dernière à la première pièce bonne {p:258}</td></tr>
<tr><td>Supermarché</td><td>Stock standard près du fournisseur, servant l'aval {p:259}</td></tr>
<tr><td>Takt time</td><td>Temps disponible / demande client {p:259}</td></tr>
<tr><td>TOC</td><td>Théorie des contraintes (Goldratt) {p:679}</td></tr>
<tr><td>TPM</td><td>Total Productive Maintenance {p:715}</td></tr>
<tr><td>TRS (OEE), TRG</td><td>Taux de rendement synthétique ; global {p:259}</td></tr>
<tr><td>VA / NVA</td><td>Ce que le client accepte de payer / le reste, assimilé aux gaspillages {p:259}</td></tr>
<tr><td>VOC</td><td>Voice Of the Customer, la voix du client {p:444}</td></tr>
<tr><td>VSM (MIFA)</td><td>Cartographie des flux de matière et d'information {p:259}</td></tr>
</table>`}
];
