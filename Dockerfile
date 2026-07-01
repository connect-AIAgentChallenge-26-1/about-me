FROM node:22-alpine

WORKDIR /app

COPY server.js ./
COPY src/static ./src/static

EXPOSE 3000

CMD ["node", "server.js"]
