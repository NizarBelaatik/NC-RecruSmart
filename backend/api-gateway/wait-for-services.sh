#!/bin/sh

echo "Waiting for auth-service to be ready..."

# Wait for auth-service to be available
until nc -z auth-service 5000; do
  echo "Waiting for auth-service..."
  sleep 2
done

echo "auth-service is up - starting NGINX..."
exec nginx -g "daemon off;" 