# Use latest Node version
FROM node:24-alpine

# Set working directory
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all project files
COPY . .

# Expose Next.js port
EXPOSE 3000

# Start the application
CMD ["npm", "run", "dev"]