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

# Stage 2: Serve the app with Nginx
FROM nginx:alpine

# The Nginx alpine image has envsubst built-in. 
# It will read templates from /etc/nginx/templates/ 
# and output standard config files to /etc/nginx/conf.d/, substituting $PORT.
COPY nginx.conf /etc/nginx/templates/default.conf.template

# Copy the built React app from the build stage
COPY --from=build /app/dist /usr/share/nginx/html

# The standard nginx entrypoint script handles template substitution and starting nginx
CMD ["nginx", "-g", "daemon off;"]
