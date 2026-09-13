FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

COPY . .

RUN npm run build
RUN npm run start
RUN mkdir -p logs/

EXPOSE 3000

CMD ["node", "dist/main.js"]