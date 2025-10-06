FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --only=production

COPY . .

ENV PORT=8083
ENV EUREKA_HOST=eureka-server
ENV EUREKA_PORT=8761
ENV MONGODB_URI=mongodb://mongodb:27017/orderdb

EXPOSE 8083

CMD ["node", "server.js"]