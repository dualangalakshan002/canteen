FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5002

# Nodemon for auto reload in dev
CMD ["npx", "nodemon", "src/index.js"]
