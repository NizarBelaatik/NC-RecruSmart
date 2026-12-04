FROM node:18-alpine
WORKDIR /app

# Install netcat for health check
RUN apk add --no-cache netcat-openbsd

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy wait script
COPY wait-for-rabbitmq.sh .
RUN chmod +x wait-for-rabbitmq.sh

# Copy application files
COPY . .

# Replace CMD
CMD ["sh", "wait-for-rabbitmq.sh"]
