FROM node:24.8.0-alpine

COPY index.js  /home/app/index.js
COPY package.json  /home/app/package.json
COPY package-lock.json  /home/app/package-lock.json
WORKDIR /home/app

RUN npm install

EXPOSE 3000

CMD ["npm","run","dev"]




