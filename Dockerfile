FROM node:lts

WORKDIR /usr/src/api

COPY package.json ./
RUN npm cache clean --force && npm install --quiet 
ENV PATH=/usr/local/myapp/node_modules/.bin:$PATH

COPY tsconfig.json ./

COPY src ./src

COPY /env/.env ./env/

EXPOSE ${PORT}

CMD ["npm", "run" , "dev"]
