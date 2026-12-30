# Experiment 11: Docker with Node.js and MongoDB

## Aim
Containerize a Node.js + Express + Mongoose API and connect it to a MongoDB container using Docker and Docker Compose.

## Concepts Covered
- `Dockerfile` using `node:20-alpine`
- Multi-container orchestration with `docker-compose.yml` (`app` + `mongo:7`)
- Persistent named MongoDB volume (`exp11_mongo_data`)

## Endpoints
- `GET /health`
- `GET /students`
- `POST /students`

## Run with Docker Compose
```bash
docker compose up --build
```
Or locally without Docker:
```bash
npm install
npm start
```
Server listens on `http://localhost:3011`.
