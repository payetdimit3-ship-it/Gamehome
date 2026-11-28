# LIFEISGAMETZ — Docker image (Node 20, ndogo, si root)
FROM node:20-alpine
ENV NODE_ENV=production PORT=3000 DATA_DIR=/data MEDIA_DIR=/media
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev --no-audit --no-fund && npm cache clean --force
COPY . .
# folda za data na uploads (zinawekwa kwenye volume ili zisipotee container ikizimwa)
RUN mkdir -p /data /media && chown -R node:node /app /data /media
USER node
VOLUME ["/data", "/media"]
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/healthz || exit 1
# --max-old-space-size inazuia memory kuzidi kikomo cha container
CMD ["node", "--max-old-space-size=384", "server.js"]
