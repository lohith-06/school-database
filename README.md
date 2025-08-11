# School Management API (Node.js + Express + MySQL)

## Overview
Simple Node.js REST API to add schools and list schools sorted by proximity to a user-specified location.

## Features
- Add School: `POST /addSchool`
- List Schools: `GET /listSchools?lat=<lat>&lng=<lng>`
- Uses MySQL for persistence.

## Setup (Local)
1. Install Node.js (v16+ recommended) and MySQL.
2. Clone or extract this project.
3. Create a MySQL database (e.g., `school_db`) and run the SQL in `migrations/create_table.sql`.
4. Copy `.env.example` to `.env` and set your MySQL credentials.
5. Install dependencies:
   ```bash
   npm install
   ```
6. Start server:
   ```bash
   npm run dev
   ```
7. Server runs at `http://localhost:5000`

## Endpoints
- `POST /addSchool`
  - Body JSON: `{ "name": "...", "address": "...", "latitude": <float>, "longitude": <float> }`
- `GET /listSchools?lat=<lat>&lng=<lng>`
  - Query params: `lat`, `lng`

## Postman
A Postman collection `postman_collection.json` is included with example requests.

## Deployment notes
- Use environment variables to store DB credentials.
- For cloud hosting: deploy API (Heroku/Railway/AWS) and use managed MySQL (PlanetScale/Amazon RDS/Google Cloud SQL).
- Ensure the DB allows connections from the host or use a secure tunnel/VPC.

## Haversine formula
Distance between two coordinates is calculated using Haversine formula in meters.
