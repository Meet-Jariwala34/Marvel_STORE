FROM node:20-alpine
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000

# Add this line to start your app inside the container
CMD ["node", "server.js"]