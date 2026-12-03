# Fan Center : image pour l'hébergement en ligne (aucune dépendance, juste Node)
FROM node:20-alpine
WORKDIR /app
COPY . .
ENV PORT=8080 PUBLIC=1 DATA_DIR=/data
EXPOSE 8080
CMD ["node", "server.js"]
