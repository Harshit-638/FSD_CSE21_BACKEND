# Experiment 9: Student REST API

## Aim
Create a RESTful CRUD API for managing student records using Express.js and Mongoose.

## Concepts Covered
- Mongoose Schema & Model (`Student`) with unique `rollNumber` and field validation
- REST endpoints (`GET`, `POST`, `PUT`, `DELETE`) and `ObjectId` validation

## Endpoints
- `GET /students`
- `GET /students/:id`
- `POST /students`
- `PUT /students/:id`
- `DELETE /students/:id`

## Run
```bash
npm install
npm start
```
Server defaults to `http://localhost:3009` and `mongodb://127.0.0.1:27017/studentDB` (see `.env.example`).
