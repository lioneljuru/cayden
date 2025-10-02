FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Forcefully remove GraphQL packages from node_modules
RUN rm -rf ./node_modules/@nestjs/graphql \
    ./node_modules/@nestjs/apollo \
    ./node_modules/graphql \
    ./node_modules/apollo-server-express \
    ./node_modules/@apollo

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Remove GraphQL from dist
RUN rm -rf ./dist/graphql

# Expose port
EXPOSE 3001

# Start the application
CMD ["npm", "run", "start:prod"]




