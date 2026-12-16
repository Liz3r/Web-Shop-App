FROM node:20-alpine as base

WORKDIR /App

COPY package*.json ./
COPY ./frontend/package*.json ./frontend/
COPY ./backend/package*.json ./backend/

RUN npm install

COPY . .

EXPOSE 4200 3306
