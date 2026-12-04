# RecruSmart

RecruSmart est une plateforme de recrutement modulaire bâtie sur une architecture orientée microservices. Elle centralise l'ensemble du cycle de recrutement — de la création des offres d'emploi à l'analyse des candidatures, en passant par la planification des entretiens et l'envoi de notifications. Chaque service est développé indépendamment, communique via une passerelle API unique et tire parti d'une architecture événementielle basée sur RabbitMQ pour rester fortement découplé.

## Technologies et outils utilisés

### Langages & Frameworks
- **Node.js & Express** pour les services d'authentification, d'offres, d'entretiens et de notifications.
- **Java 17 & Spring Boot** pour le service de gestion des candidats.
- **Python 3 & FastAPI** pour le service d'intelligence et de scoring des CV.
- **React, Vite & TypeScript** pour l'interface utilisateur.

### Bases de données & Messagerie
- **MongoDB** pour la persistance des offres et des données liées aux entretiens.
- **MySQL** pour la gestion des profils candidats.
- **RabbitMQ** comme bus d'événements pour les échanges asynchrones entre services.

### Infrastructure & DevOps
- **Nginx** comme API Gateway et serveur de contenu statique.
- **Consul** pour la découverte dynamique des services.
- **Docker & Docker Compose** pour l'orchestration locale des microservices et des dépendances.
- **Kubernetes** pour le déploiement en production (manifestes fournis dans `k8s/`).
- **Cloudinary** pour l'hébergement des CV et pièces jointes côté authentification.
- **Multer** pour la gestion des uploads côté backend Node.js.

### Bibliothèques complémentaires
- **JSON Web Token (jsonwebtoken)** et **bcryptjs** pour la sécurité et la gestion des sessions.
- **amqplib** pour l'intégration RabbitMQ dans les services Node.js.
- **Consul** (SDK) pour l'enregistrement et la découverte des microservices.
- **Morgan**, **cors** et **express-session** pour l'observabilité et le support des sessions HTTP.

## Fonctionnalités
- **Gestion des utilisateurs** : inscription, connexion, gestion des rôles et sessions sécurisées via JWT (service `service-authentification`).
- **Publication d'offres** : création, mise à jour, suppression et diffusion d'annonces d'emploi stockées dans MongoDB (service `service-offre`).
- **Gestion des candidats** : création de profils, dépôt de CV, mise à jour des informations et suivi des candidatures via Spring Boot et MySQL (service `service-candidats`).
- **Analyse intelligente des CV** : scoring et enrichissement automatique des profils candidats à l'aide de FastAPI et d'algorithmes de traitement (service `service-Inteligence`).
- **Planification des entretiens** : organisation des entretiens, attribution des recruteurs et suivi des étapes du processus (service `service-entretiens`).
- **Notifications multicanales** : envoi d'e-mails pour les événements clés (nouvelle offre, mot de passe oublié, entretien planifié, etc.) via RabbitMQ (service `service-notifications`).
- **API Gateway unifiée** : centralisation des appels HTTP et routage dynamique vers les microservices.
- **Découverte et observabilité** : enregistrement automatique dans Consul pour permettre un scaling horizontal et une résolution de service dynamique.
- **Architecture événementielle** : diffusion d'événements métier (publication d'offre, réception de CV, planification d'entretien) sur l'échange `recrusmart.events` pour faciliter les intégrations futures.
- **Interface utilisateur moderne** : front-end React typé TypeScript pour offrir une expérience utilisateur riche côté candidats et recruteurs (`frontend/`).

## Mise en place et installation

### Prérequis
- [Docker](https://docs.docker.com/get-docker/) et [Docker Compose](https://docs.docker.com/compose/install/)
- 8 Go de RAM recommandés pour exécuter l'ensemble des services simultanément.

### Lancer toute la plateforme en local
1. Cloner ce dépôt et se placer à sa racine.
2. Lancer l'orchestration Docker Compose fournie dans le dossier `backend/` :
   ```bash
   cd backend
   docker compose up --build
   ```
3. Une fois la compilation terminée :
   - L'API Gateway Nginx est disponible sur [http://localhost](http://localhost).
   - Le frontend React est servi via la gateway sous [http://localhost/app](http://localhost/app).
   - Les requêtes API sont proxyées vers `/api/*`.

Docker Compose démarre automatiquement :
- Les microservices Node.js, Spring Boot et FastAPI.
- Les dépendances MongoDB, MySQL, RabbitMQ et Consul.
- Les scripts d'attente (`wait-for-*`) garantissent l'ordre de démarrage correct.

### Démarrer un service individuellement (optionnel)
Chaque service dispose de son propre `Dockerfile` et de scripts NPM ou Maven. Par exemple, pour lancer le service d'authentification en mode développement :
```bash
cd backend/service-authentification
npm install
npm run dev
```
Assurez-vous de disposer des variables d'environnement nécessaires (voir les fichiers `.env.example` ou la configuration dans `config/`).

## Utilisation

1. **Accès à l'application** : rendez-vous sur [http://localhost/app](http://localhost/app) après avoir démarré la plateforme. Vous pourrez créer un compte, vous connecter et explorer l'interface.
2. **Flux de recrutement type** :
   - Un recruteur se connecte et publie une offre via l'interface. Le service Offre enregistre l'annonce et publie un événement `Offre.Publiee`.
   - Un candidat crée son profil, téléverse son CV (stocké via Cloudinary) et postule. Le service Candidats sauvegarde les données et déclenche l'analyse du CV.
   - Le service Intelligence consomme l'événement de dépôt de CV, calcule un score et renvoie les résultats au service Candidats, qui met à jour le profil.
   - Le service Entretiens planifie les entretiens et émet des événements `Recruitment.Entretien.Planifie`. Les notifications correspondantes sont envoyées par e-mail.
3. **API REST** : toutes les API sont accessibles sous le préfixe `/api/` (ex. `/api/auth/login`, `/api/offres`, `/api/candidats`). Consultez les routes de chaque microservice (`routes/` ou contrôleurs Spring) pour la liste exhaustive des endpoints.
4. **Observabilité et découverte** : Consul est disponible sur [http://localhost:8500](http://localhost:8500) pour vérifier l'état des services. RabbitMQ expose son interface de management sur [http://localhost:15672](http://localhost:15672) (identifiants configurés dans `docker-compose.yml`).

## Structure du dépôt
```
backend/  # Microservices, API Gateway, docker-compose et scripts d'infrastructure
frontend/ # Application React (Vite + TypeScript)
k8s/      # Manifestes Kubernetes pour le déploiement sur cluster
```

Pour plus de détails sur le déploiement Kubernetes, consultez `k8s/README.md`. Chaque microservice contient également sa propre documentation et ses scripts spécifiques.
