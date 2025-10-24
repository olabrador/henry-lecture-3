FROM node:18-alpine

WORKDIR /app

# Copy ONLY the service's package.json and the root package-lock.json
COPY backend/user-api/package*.json ./
COPY package-lock.json ./

RUN npm ci --only=production

# Copy the service code
COPY backend/user-api/ ./

EXPOSE 3002

CMD ["npm", "start"]

