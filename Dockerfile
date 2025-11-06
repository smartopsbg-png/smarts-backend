FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --only=production && npm cache clean --force
COPY . .
RUN npx prisma generate
ENV PORT=3000
EXPOSE 3000
CMD sh -c "npx prisma migrate deploy && node prisma/seed.js || true && node src/index.js"
