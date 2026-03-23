# Base image အဖြစ် Node သုံးမယ်
FROM node:20-alpine

WORKDIR /app

# Dependency တွေ အရင်ကူးမယ်
COPY package*.json ./
RUN npm install

# Source code အကုန်ကူးမယ်
COPY . .

# Next.js ကို Build လုပ်မယ်
RUN npm run build

# Port 3000 ကို ဖွင့်ပေးမယ်
EXPOSE 3000

# App ကို Run မယ်
CMD ["npm", "start"]