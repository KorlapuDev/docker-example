FROM node:22.16.0

COPY . .

RUN npm install

EXPOSE 5000

CMD ["node", "server.js"]