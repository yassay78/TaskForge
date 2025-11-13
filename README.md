# TaskForge - Application de Gestion de Tâches

Application web full-stack de gestion de tâches développée dans le cadre d'un projet scolaire à l'ETNA. L'application permet la création de tâches, l'affectation à des utilisateurs, la définition de priorités et le suivi de leur état (à faire, en cours, terminé).

## Structure du Projet

Le projet est organisé en trois parties distinctes :

- **Partie 1 - Base de Données (Terminée)** : Schéma de base de données MariaDB. Le script de création se trouve dans `partie1_schema.sql`.
- **Partie 2 - API REST (Terminée)** : API REST sécurisée développée avec NestJS pour la gestion de la logique métier. Répertoire `/api`.
- **Partie 3 - Frontend (En cours)** : Interface utilisateur développée avec Next.js pour l'interaction avec l'API. Répertoire `/task-management-frontend`.


## Prérequis

- Node.js
- npm
- MariaDB
- REST Client (extension Vscode)


## Part 1 : Base de Données

### Installation de la base de données

Exécutez le script SQL fourni pour créer le schéma de la base de données :

mysql -u votre_utilisateur -p < la_base.sql

Ce script crée la base de données task_management ainsi que les tables nécessaires au fonctionnement de l'application.


## Part 2 : API REST (NestJS)

### Installation

Naviguez vers le répertoire de l'API et installez les dépendances :

cd api
npm install


### Configuration

Créez un fichier `.env` à la racine du répertoire `/api` avec le contenu suivant :

```env
# Configuration de la base de données
DB_HOST=localhost
DB_PORT=3306
DB_USER=votre_utilisateur_db
DB_PASSWORD=votre_mot_de_passe_db
DB_DATABASE=task_management

# Clé secrète pour les tokens JWT
JWT_SECRET=votre_phrase_secrete_personnalisee
```

Remplacez les valeurs par vos propres identifiants de connexion à la base de données.

### Lancement du serveur

Démarrez le serveur en mode développement :

```bash
npm run start:dev
```

L'API sera accessible à l'adresse `http://localhost:3000`.

### Test de l'API

L'API utilise l'authentification JWT. Les routes sont protégées et nécessitent un token d'authentification. Suivez la procédure ci-dessous pour tester l'API.

#### Étape 1 : Inscription d'un utilisateur

Créez un nouveau compte utilisateur.

**Requête :**
- Méthode : `POST`
- URL : `http://localhost:3000/users`
- Headers : `Content-Type: application/json`
- Body :

```json
{
  "username": "ce_que_tu_veuxUser",
  "email": "test@ce_que_tu_veux",
  "password": "mdp_que_tu_veux"
}
```

#### Étape 2 : Connexion

Authentifiez-vous avec les identifiants créés pour obtenir un token JWT.

**Requête :**
- Méthode : `POST`
- URL : `http://localhost:3000/auth/login`
- Headers : `Content-Type: application/json`
- Body :

```json
{
  "username": "testeur",
  "password": "unMotDePasseSolide123"
}
```

**Réponse :**

```json
{
  "access_token": "eyJhbGciOi.....(token_jwt).....GlZ-Q"
}
```

Copiez la valeur du `access_token` pour l'utiliser dans les requêtes suivantes.

#### Étape 3 : Accès aux routes protégées

Pour accéder aux routes protégées, incluez le token JWT dans les headers de vos requêtes.

**Exemple avec la route GET /tasks :**

**Requête :**
- Méthode : `GET`
- URL : `http://localhost:3000/tasks`
- Headers :
  - `Authorization: Bearer eyJhbGciOi.....(votre_token).....GlZ-Q`

Sans le token d'authentification, vous recevrez une erreur `401 Unauthorized`, ce qui est le comportement attendu pour les routes protégées.

---

## Partie 3 : Frontend (Next.js)

*En cours de développement*

Le frontend sera accessible dans le répertoire `/task-management-frontend`.

---

## Documentation et Ressources

Ce projet a été réalisé en s'appuyant sur les ressources suivantes :

- [Créer un serveur API avec NestJS - AlgoMax](https://algomax.fr/blog/creer-un-serveur-api-avec-nest-js-le-guide-ultime)
- [How to Build a Simple and Scalable Web API using NestJS and TypeScript - GeeksforGeeks](https://www.geeksforgeeks.org/typescript/how-to-build-a-simple-and-scalable-web-api-using-nest-js-and-typescript/)
- [Build a Task Management App using Next.js - GeeksforGeeks](https://www.geeksforgeeks.org/reactjs/build-a-task-management-app-using-next-js/)
- [NestJS Tutorial - YouTube](https://www.youtube.com/watch?v=PzcEu_L8JoY)
- [Hands-on Guide for NestJS - Medium](https://medium.com/inforwaves-blogs/hands-on-guide-for-nest-js-0f326c997f95)
- [NestJS Authentication Tutorial - YouTube](https://www.youtube.com/watch?v=Btr55ghpjyI)
- [Building REST APIs with NestJS - YouTube](https://www.youtube.com/watch?v=A3l3TZDiHEE)

---


### Utilisation de l'IA en tant que co-pilote

- Utilisation de l'IA afin de corriger les fautes de grammaires, ortographe
  dans le Readme (je l'ai fait moi meme mais il a fait de meilleurs tournure
  de phrase et ajout des conventions de Markdown.   ex: ##, ---)
- Explication de concepts
- Débugage
- Comprehension de la consigne

## Auteur

Projet réalisé dans le cadre de la formation ETNA.
