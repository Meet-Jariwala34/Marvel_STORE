# ==========================================
# STAGE 1: Build the React Application
# ==========================================
FROM node:20-alpine AS builder
WORKDIR /app

# Install dependencies first (better Docker caching)
COPY package*.json ./
RUN npm install

# Copy source files and build the production assets
COPY . .
RUN npm run build

# ==========================================
# STAGE 2: Serve using Lightweight Nginx
# ==========================================
FROM nginx:stable-alpine

# Copy compiled static assets from Stage 1 to Nginx public folder
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80 for web traffic
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]