# Simple Node backend Dockerfile
FROM node:18
WORKDIR /app
COPY server/package.json server/package-lock.json* ./
RUN npm install --only=production
COPY server/ ./
CMD ["node", "index.js"]
