## 1. Présentation du projet

Le projet est un quiz de trois questions sur la Nuit de l'Info, accessible en ligne. Il affiche un score à la fin et permet de recommencer.

## 2. Fonctionnalités réalisées

- Page d'accueil : titre, introduction et bouton vers `/quiz`.
- Page du quiz : trois questions posées une à la fois, score final et bouton « Recommencer ».
- Mise en ligne automatique à chaque fusion sur `main`.

![Page d'accueil du quiz](image.png)

![Page du quiz avec le score final](image-1.png)

## 3. Choix techniques et justification

- Next.js : framework choisi pour créer le projet.
- Vercel : retenu pour la mise en ligne automatique à chaque fusion sur `main`.
- GitHub : dépôt public pour héberger le code et gérer les fusions.

## 4. Organisation de l'équipe

Le travail s'est déroulé sur deux branches, qui ont toutes deux modifié le titre de la page d'accueil. L'intégration des changements s'est faite via GitHub.

## 5. Difficultés rencontrées et solutions

Un conflit Git est survenu : deux branches avaient modifié le titre de l'accueil. Il a été résolu dans l'éditeur GitHub en combinant les deux titres.

## 6. Utilisation de l'IA

La page d'accueil a été codée avec l'agent Opencode. Un fichier `AGENTS.md` a été ajouté pour guider l'agent et économiser des tokens.

## 7. Liens

- Site en ligne : https://ndi-entrainement.vercel.app/
- Dépôt GitHub : https://github.com/hayaty-39/ndi-entrainement
