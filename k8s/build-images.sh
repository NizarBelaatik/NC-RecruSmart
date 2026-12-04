#!/bin/bash

# Script to build all Docker images for Kubernetes deployment
# Run this script from the project root directory

echo "Building Docker images for Kubernetes deployment..."

# Build auth-service
echo "Building auth-service..."
cd backend/service-auth
docker build -t auth-service:latest .
cd ../..

# Build offre-service
echo "Building offre-service..."
cd backend/service-offre
docker build -t offre-service:latest .
cd ../..

# Build intelligence-service
echo "Building intelligence-service..."
cd backend/service-intelligence
docker build -t intelligence-service:latest .
cd ../..

# Build notification-service
echo "Building notification-service..."
cd backend/service-notifications
docker build -t notification-service:latest .
cd ../..

# Build entretiens-service
echo "Building entretiens-service..."
cd backend/service-entretiens
docker build -t entretiens-service:latest .
cd ../..

# Build candidat-service
echo "Building candidat-service..."
cd backend/service-candidats
docker build -t candidat-service:latest .
cd ../..

# Build api-gateway
echo "Building api-gateway..."
cd backend/api-gateway
docker build -t api-gateway:latest .
cd ../..

# Build frontend
echo "Building frontend..."
cd frontend
docker build -t frontend:latest .
cd ..

echo "All images built successfully!"
echo "You can now deploy to Kubernetes with: kubectl apply -f k8s/recrusmart.yaml" 