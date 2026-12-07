# Flora-Desk
FloraDesk : Gestion de pépinière & météo agricole

Application web Front-End en JavaScript Vanilla (sans framework) pour gérer l'inventaire d'une pépinière et consulter la météo de la ferme selon la ville choisie.

## Présentation

La pépinière FloraDesk suivait son stock sur papier, ce qui causait des erreurs de comptage, des ruptures imprévues et une difficulté à anticiper l'arrosage. Cette application digitalise la gestion quotidienne : consulter et modifier l'inventaire, repérer les stocks critiques, suivre des indicateurs clés et adapter l'entretien à la météo locale.

## Fonctionnalités
Tableau de bord : nombre de références, quantité totale en stock, valeur du stock (DH) et nombre de plantes en stock critique, mis à jour en temps réel.
Météo par ville (Open-Meteo) : température, vent, précipitations et conseil d'entretien, avec indicateur de chargement et messages d'erreur clairs.
Inventaire complet (CRUD) : chargement depuis un fichier JSON, affichage en grille de cartes, ajout, modification et suppression avec confirmation.
Stock critique : badge automatique quand la quantité est inférieure ou égale à 5.
Validation des formulaires par expressions régulières, avec messages d'erreur sous chaque champ.
Recherche, filtre et tri : recherche par nom commun ou scientifique, filtre par catégorie, tri par nom, prix ou quantité.
États d'interface : chargement, liste vide, aucun résultat, erreur réseau.
Technologies
HTML5 sémantique et CSS3 (variables, Flexbox, Grid, responsive)
JavaScript ES6+ (fetch, async/await, map, filter, reduce)
JSON pour les données initiales
API Open-Meteo (gratuite, sans clé)
Font Awesome pour les icônes
Figma pour les maquettes, Git/GitHub et Jira pour le suivi
## Structure du projet

Flora-Desk/
├── css/style.css
├── js/script.js
├── index.html
├── plantes.json
└── README.md
## Captures d'écran

Desktop	Tablette	Mobile

Desktop	Tablette	Mobile



## Organisation du travail
Git : une branche par fonctionnalité, fusionnée dans main via Pull Request, avec des commits conventionnels (feat:, fix:, style:, docs:).
Agile : 8 user stories suivies sur Jira (espace Flora-Desk), réparties en 3 sprints.
## live Demo
 https://rida-boukrim.github.io/Flora-Desk/