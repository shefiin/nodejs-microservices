FROM node:22
WORKDIR /APP
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3003
CMD [ "node", "index.js" ]
