# Stage 1: Build frontend
FROM node:18-alpine AS frontend-builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --legacy-peer-deps

# Copy source files
COPY . .

# Build the app
RUN npm run build

# Stage 2: Build backend
FROM node:18-alpine AS backend-builder

WORKDIR /app/server

# Copy server package files
COPY server/package*.json ./

# Install dependencies
RUN npm install --production

# Copy server source
COPY server/*.js ./
# Copy shared defaults used by backend
COPY shared ./shared

# Stage 3: Production image
FROM node:18-alpine AS production

# Install nginx
RUN apk add --no-cache nginx

WORKDIR /app

# Copy built frontend (Vite outputs to 'build' directory)
COPY --from=frontend-builder /app/build /usr/share/nginx/html

# Copy backend
COPY --from=backend-builder /app/server /app/server
# Copy shared defaults for backend runtime (server/db.js requires ../shared/defaultData.json)
COPY --from=backend-builder /app/server/shared /app/shared

# Copy nginx config
COPY nginx.conf /etc/nginx/nginx.conf

# Copy start script
COPY start.sh /app/start.sh
RUN chmod +x /app/start.sh

# Create data directory
RUN mkdir -p /app/data

# Expose port 80 for nginx
EXPOSE 80

# Set environment variables
ENV DATA_PATH=/app/data
ENV PORT=3001

CMD ["/app/start.sh"]
