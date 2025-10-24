FROM node:18-alpine

WORKDIR /app

# Copy ONLY the service's package.json and the root package-lock.json
COPY backend/payment-api/package*.json ./
COPY package-lock.json ./

RUN npm ci --only=production

# Copy the service code
COPY backend/payment-api/ ./

EXPOSE 3001

CMD ["npm", "start"]

