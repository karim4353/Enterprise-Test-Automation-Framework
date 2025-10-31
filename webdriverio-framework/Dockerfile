
FROM node:18-bullseye
WORKDIR /workspace
COPY package.json /workspace/
RUN npm ci --no-audit --no-fund || true
COPY . /workspace
CMD ["npx", "wdio", "run", "wdio.conf.js"]
