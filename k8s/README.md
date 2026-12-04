# RecruSmart Kubernetes Deployment

Ce guide explique comment déployer l'application RecruSmart sur Kubernetes.

## Prérequis

1. **Docker Desktop** avec Kubernetes activé
2. **kubectl** installé et configuré
3. **Toutes les images Docker** construites

## Étapes de déploiement

### 1. Activer Kubernetes dans Docker Desktop

1. Ouvrir Docker Desktop
2. Aller dans Settings (⚙️)
3. Cliquer sur "Kubernetes" dans le menu de gauche
4. Cocher "Enable Kubernetes"
5. Cliquer "Apply & Restart"

### 2. Construire les images Docker

```bash
# Depuis la racine du projet
./k8s/build-images.sh
```

Ou manuellement :

```bash
# Auth Service
cd backend/service-auth && docker build -t auth-service:latest . && cd ../..

# Offre Service
cd backend/service-offre && docker build -t offre-service:latest . && cd ../..

# Intelligence Service
cd backend/service-intelligence && docker build -t intelligence-service:latest . && cd ../..

# Notification Service
cd backend/service-notifications && docker build -t notification-service:latest . && cd ../..

# Entretiens Service
cd backend/service-entretiens && docker build -t entretiens-service:latest . && cd ../..

# Candidat Service
cd backend/service-candidats && docker build -t candidat-service:latest . && cd ../..

# API Gateway
cd backend/api-gateway && docker build -t api-gateway:latest . && cd ../..

# Frontend
cd frontend && docker build -t frontend:latest . && cd ..
```

### 3. Déployer sur Kubernetes

#### Option A: Script PowerShell (Windows)
```powershell
# Depuis la racine du projet
.\k8s\deploy.ps1
```

#### Option B: Commandes manuelles
```bash
# Créer le namespace
kubectl create namespace recrusmart

# Déployer l'application
kubectl apply -f k8s/recrusmart.yaml

# Vérifier le statut
kubectl get pods -n recrusmart
kubectl get services -n recrusmart
```

### 4. Accéder à l'application

#### Port-forward pour accéder aux services :

```bash
# Frontend (React)
kubectl port-forward service/frontend 3000:80 -n recrusmart

# API Gateway
kubectl port-forward service/api-gateway 8080:80 -n recrusmart

# Consul UI
kubectl port-forward service/consul 8500:8500 -n recrusmart

# RabbitMQ Management
kubectl port-forward service/rabbitmq 15672:15672 -n recrusmart
```

#### URLs d'accès :
- **Frontend** : http://localhost:3000
- **API Gateway** : http://localhost:8080
- **Consul UI** : http://localhost:8500
- **RabbitMQ Management** : http://localhost:15672 (guest/guest)

## Architecture Kubernetes

### Services déployés :
- **MongoDB** : Base de données principale
- **MySQL** : Base de données pour le service candidat
- **RabbitMQ** : Message broker
- **Consul** : Service discovery
- **Auth Service** : Service d'authentification
- **Offre Service** : Gestion des offres
- **Intelligence Service** : IA et recommandations
- **Notification Service** : Envoi d'emails
- **Entretiens Service** : Gestion des entretiens
- **Candidat Service** : Gestion des candidats (Spring Boot)
- **API Gateway** : Point d'entrée principal (Nginx)
- **Frontend** : Interface utilisateur (React)

### Ressources allouées :
- **CPU** : 250m-500m par service
- **Mémoire** : 256Mi-1Gi par service
- **Health checks** : Configurés pour tous les services

## Commandes utiles

```bash
# Voir les logs d'un service
kubectl logs -f deployment/candidat-service -n recrusmart

# Redémarrer un service
kubectl rollout restart deployment/candidat-service -n recrusmart

# Voir les événements
kubectl get events -n recrusmart

# Supprimer le déploiement
kubectl delete -f k8s/recrusmart.yaml
kubectl delete namespace recrusmart
```

## Dépannage

### Problèmes courants :

1. **Images non trouvées** : Vérifier que toutes les images sont construites
2. **Services non accessibles** : Vérifier les health checks et les logs
3. **Base de données non connectée** : Vérifier les variables d'environnement

### Vérification du déploiement :

```bash
# Vérifier l'état des pods
kubectl get pods -n recrusmart

# Vérifier les services
kubectl get services -n recrusmart

# Vérifier les endpoints
kubectl get endpoints -n recrusmart
```

## Production

Pour la production, considérez :
- Utiliser un registry Docker (Docker Hub, Azure Container Registry, etc.)
- Configurer des PersistentVolumes pour les bases de données
- Ajouter des Ingress controllers
- Configurer des secrets pour les mots de passe
- Mettre en place un monitoring (Prometheus, Grafana) 