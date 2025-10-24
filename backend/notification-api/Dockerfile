FROM node:18-alpine

WORKDIR /app

# Copy ONLY the service's package.json and the root package-lock.json
COPY backend/notification-api/package*.json ./
COPY package-lock.json ./

RUN npm ci --only=production

# Copy the service code
COPY backend/notification-api/ ./

EXPOSE 3004

CMD ["npm", "start"]

