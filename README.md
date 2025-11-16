# TaskForge - Application de Gestion de Tâches

Application web full-stack réalisée dans le cadre d'un projet scolaire à
l'ETNA.\
Fonctionnalités principales : création de tâches, attribution à un
utilisateur, gestion des priorités et suivi (à faire, en cours,
terminé).

------------------------------------------------------------------------

## Structure du Projet

-   **Partie 1 --- Base de Données (Terminée)** : Schéma MariaDB
    (`partie1_schema.sql`).
-   **Partie 2 --- API REST (Terminée)** : API NestJS sécurisée
    (`/api`).
-   **Partie 3 --- Frontend (En cours)** : Interface Next.js
    (`/task-management-frontend`).

------------------------------------------------------------------------

## Prérequis

-   Node.js / npm\
-   MariaDB\
-   Client REST (ex : extension VSCode)

------------------------------------------------------------------------

## 1. Base de Données

Installation du schéma :

``` bash
mysql -u votre_utilisateur -p < la_base.sql
```

Création de la base `task_management` + tables associées.

------------------------------------------------------------------------

## 2. API REST (NestJS)

### Installation

``` bash
cd api
npm install
```

### Configuration

Créer un fichier `.env` :

``` env
DB_HOST=localhost
DB_PORT=3306
DB_USER=votre_utilisateur_db
DB_PASSWORD=votre_mot_de_passe_db
DB_DATABASE=task_management
JWT_SECRET=votre_phrase_secrete_personnalisee
```

### Lancement

``` bash
npm run start:dev
```

API accessible sur : `http://localhost:3000`

------------------------------------------------------------------------

## Test de l'API (JWT)

### Inscription

``` http
POST /users
Content-Type: application/json

{
  "username": "ce_que_tu_veuxUser",
  "email": "test@ce_que_tu_veux",
  "password": "mdp_que_tu_veux"
}
```

### Connexion

``` http
POST /auth/login
Content-Type: application/json

{
  "username": "testeur",
  "password": "unMotDePasseSolide123"
}
```

Réponse :

``` json
{ "access_token": "eyJhbGciOi...(jwt)...GlZ-Q" }
```

### Exemple route protégée

``` http
GET /tasks
Authorization: Bearer VOTRE_TOKEN
```

------------------------------------------------------------------------

## 3. Frontend (Next.js)

Répertoire : `/task-management-frontend`

Lancement :

``` bash
cd task-management-frontend
npm install
npm run dev
```

------------------------------------------------------------------------

## Documentation et Ressources

-   Guides NestJS & Next.js\
-   Ressources techniques (blogs, vidéos, articles)\
-   Aide à la correction, structuration et débogage via IA
- [Créer un serveur API avec NestJS - AlgoMax](https://algomax.fr/blog/creer-un-serveur-api-avec-nest-js-le-guide-ultime)
- [How to Build a Simple and Scalable Web API using NestJS and TypeScript - GeeksforGeeks](https://www.geeksforgeeks.org/typescript/how-to-build-a-simple-and-scalable-web-api-using-nest-js-and-typescript/)
- [Build a Task Management App using Next.js - GeeksforGeeks](https://www.geeksforgeeks.org/reactjs/build-a-task-management-app-using-next-js/)
- [NestJS Tutorial - YouTube](https://www.youtube.com/watch?v=PzcEu_L8JoY)
- [Hands-on Guide for NestJS - Medium](https://medium.com/inforwaves-blogs/hands-on-guide-for-nest-js-0f326c997f95)
- [NestJS Authentication Tutorial - YouTube](https://www.youtube.com/watch?v=Btr55ghpjyI)
- [Building REST APIs with NestJS - YouTube](https://www.youtube.com/watch?v=A3l3TZDiHEE)


------------------------------------------------------------------------

## Auteur

Projet réalisé dans le cadre de la formation ETNA.