FROM node:18-alpine

WORKDIR /app

# Copy ONLY the service's package.json and the root package-lock.json
COPY backend/transaction-api/package*.json ./
COPY package-lock.json ./

RUN npm ci --only=production

# Copy the service code
COPY backend/transaction-api/ ./

EXPOSE 3003

CMD ["npm", "start"]

