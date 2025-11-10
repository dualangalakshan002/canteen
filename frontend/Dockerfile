FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

# Run Vite dev server, accessible from outside
CMD ["npm", "run", "dev", "--", "--host"]
