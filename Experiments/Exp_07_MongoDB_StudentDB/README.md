# Experiment 7: MongoDB StudentDB Setup

## Aim
Connect to MongoDB using the official Node.js `mongodb` driver, create the `studentDB` database and `students` collection, and list existing collections.

## Concepts Covered
- `MongoClient` connection lifecycle
- Creating and listing collections in `studentDB`
- Configuring `MONGO_URI` via environment variables (see `.env.example`)

## Run
```bash
npm install
npm start
```
Optional Atlas / custom URI:
```powershell
$env:MONGO_URI="mongodb://127.0.0.1:27017"
npm start
```
