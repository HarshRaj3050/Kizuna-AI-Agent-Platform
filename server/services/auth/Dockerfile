FROM node

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY ./services/auth/package*.json ./services/chat/
RUN cd services/chat && npm install

COPY services/chat ./services/chat
COPY shared ./shared

WORKDIR /app/services/chat

EXPOSE 3002

CMD [ "npm", "start" ]



