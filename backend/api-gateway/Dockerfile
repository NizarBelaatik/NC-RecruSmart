# Image de base légère avec NGINX
FROM nginx:alpine

# Install netcat and curl for health checks
RUN apk add --no-cache netcat-openbsd curl

# Copie du fichier de configuration nginx.conf personnalisé
COPY nginx.conf /etc/nginx/nginx.conf

# Création du dossier pour les pages d'erreur personnalisées
RUN mkdir -p /usr/share/nginx/html

# Copie des pages d'erreur personnalisées
COPY error_pages/404.html /usr/share/nginx/html/404.html
COPY error_pages/50x.html /usr/share/nginx/html/50x.html

# Copy wait script
COPY wait-for-services.sh .
RUN chmod +x wait-for-services.sh

# Exposition du port 80 pour l'accès HTTP
EXPOSE 80

# Commande de démarrage avec wait script
CMD ["sh", "wait-for-services.sh"]
