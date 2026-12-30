# Experiment 10: Mongoose MVC Architecture

## Aim
Build a modular Express + Mongoose Student REST API following the Model-View-Controller (MVC) pattern.

## Concepts Covered
- Separation of concerns across `config/db.js`, `models/Student.js`, `controllers/studentController.js`, `routes/studentRoutes.js`, `app.js`, and `server.js`
- Centralized 404 and error-handling middleware

## Endpoints
- `GET /health`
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
Defaults to `http://localhost:3010` (see `.env.example`).
