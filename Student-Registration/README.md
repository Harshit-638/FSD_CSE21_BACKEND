# Student Registration

Simple Student Registration web application built with Express, Mongoose, MongoDB, HTML, and CSS.

## Features
- Register students (`Name`, `Roll Number`, `Branch`, `Email`) via `POST /register`
- View all registered students via `GET /students`
- Validates required fields and email format
- Handles duplicate roll numbers and duplicate emails with clear error messages

## Setup & Run
1. Copy `.env.example` to `.env` and update `MONGO_URI` if needed:
   ```powershell
   Copy-Item .env.example .env
   ```
2. Install dependencies and start the server:
   ```bash
   npm install
   npm start
   ```
3. Open `http://localhost:3000` in your browser.
