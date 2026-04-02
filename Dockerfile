# Stage 1: Build the React Application
FROM node:20-alpine AS build

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm ci

# Copy the rest of the application
COPY . .

# Build the app for production (Vite)
RUN npm run build

# Stage 2: Serve the app + API proxy
FROM node:20-alpine

WORKDIR /app

# Copy the server files and install prod backend dependencies
COPY package*.json ./
RUN npm install --production

# Copy the server script
COPY server.js .

# Copy the built React app from the build stage
COPY --from=build /app/dist ./dist

# Start the Express server
EXPOSE 8080
CMD ["node", "server.js"]
