#STAGE-1
FROM node:24-alpine AS builder

WORKDIR /app

COPY package*.json .

RUN npm install

COPY . . 

RUN npm run build

#STAGE-2

FROM node:24-slim as runner

WORKDIR /builder/app

COPY --from=builder /app/dist ./dist
COPY --from=builder ./app/package*.json .

RUN npm ci --omit=dev

CMD [ "node","dist/server.js" ]

