# Lab 5 - Express and PostgreSQL CRUD

**Course:** IT321 - Web Technologies (Lab)
**University:** International Islamic University, Islamabad

## About

This is a small Notice Board API. It uses **Express** (Node.js) and a **PostgreSQL** database. The API can create, read, update and delete notices. (This is called CRUD.) I tested every route with Postman.

## Technologies

- Node.js and Express
- PostgreSQL (package: `pg`)
- dotenv (to keep database settings in a `.env` file)
- DBeaver (to see the database) and Postman (to test the API)

## Database

Database name: `notice_db`



## How to run

1. Install the packages:
   ```

2. Start the server:
   ```
   node app.js
   ```
3. Open `http://localhost:3000` in the browser. You should see: Notice Board API is running

## API routes

| Method | Route | What it does | Success answer |
|--------|-------|--------------|----------------|
| GET | `/` | Check that the server runs | Text message |
| GET | `/notices` | Get all notices | List of notices |
| GET | `/notices/:id` | Get one notice | One notice, or 404 |
| POST | `/notices` | Add a new notice | 201 and the new notice |
| PUT | `/notices/:id` | Change a notice | "Notice updated", or 404 |
| DELETE | `/notices/:id` | Delete a notice | "Notice deleted", or 404 |

Other status codes used:
- `400` - title or category is missing
- `404` - notice or route not found
- `500` - database error


## Note

The `.env` file is not on GitHub because it has the database password. Make your own `.env` file.