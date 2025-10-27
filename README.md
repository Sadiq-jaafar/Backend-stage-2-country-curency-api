🌍 Country Currency & Exchange API

A RESTful API that fetches country data and exchange rates, computes estimated GDP, and caches everything in a MySQL database.
It provides full CRUD operations, filtering, sorting, and an auto-generated summary image.

🚀 Features

Fetch and cache country data from external APIs

Compute:

estimated_gdp = population × random(1000–2000) ÷ exchange_rate

CRUD operations for countries

Filter and sort data by region, currency, and GDP

View system status and generated summary image

Centralized error handling with consistent JSON responses

Database persistence via MySQL + Knex

🧠 Data Sources

🌐 Countries API:
https://restcountries.com/v2/all?fields=name,capital,region,population,flag,currencies

💱 Exchange Rate API:
https://open.er-api.com/v6/latest/USD

🏗️ Project Structure
country-currency-api/
├── controllers/
│   └── countriesController.js
├── db/
│   └── knexfile.js
├── migrations/
│   └── 20251001_create_countries_table.sql
├── routes/
│   └── countriesRoutes.js
├── services/
│   ├── externalFetch.js
│   └── imageGenerator.js
├── middlewares/
│   ├── validateQuery.js
│   └── errorHandler.js
├── utils/
│   └── helpers.js
├── cache/
│   └── summary.png
├── index.js
├── package.json
├── .env.example
└── README.md

⚙️ Setup Instructions
1️⃣ Clone the Repository
git clone https://github.com/<your-username>/country-currency-api.git
cd country-currency-api

2️⃣ Install Dependencies
npm install

3️⃣ Configure Environment Variables

Create a .env file in the root directory using .env.example:

PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=country_currency_api

4️⃣ Set Up Database

Create a MySQL database:

CREATE DATABASE country_currency_api;


Run migration (or manually execute the SQL script in /migrations):

mysql -u root -p country_currency_api < migrations/20251001_create_countries_table.sql

5️⃣ Start the Server
npm start


Server runs on:

http://localhost:3000

🧩 API Endpoints
1️⃣ POST /countries/refresh

Fetches latest countries and exchange rates, updates database, and generates summary image.

Response (200 OK):

{
  "message": "Countries data refreshed successfully",
  "total_countries": 250,
  "last_refreshed_at": "2025-10-26T12:00:00Z"
}


Error (503):

{
  "error": "External data source unavailable",
  "details": "Could not fetch data from RestCountries API"
}

2️⃣ GET /countries

Get all countries from the database with optional filters and sorting.

Query Parameters:

Parameter	Type	Example	Description
region	string	?region=Africa	Filter by region
currency	string	?currency=NGN	Filter by currency code
sort	string	?sort=gdp_desc	Sort by GDP (asc/desc)

Response (200 OK):

[
  {
    "id": 1,
    "name": "Nigeria",
    "capital": "Abuja",
    "region": "Africa",
    "population": 206139589,
    "currency_code": "NGN",
    "exchange_rate": 1600.23,
    "estimated_gdp": 25767448125.2,
    "flag_url": "https://flagcdn.com/ng.svg",
    "last_refreshed_at": "2025-10-22T18:00:00Z"
  }
]


Error (400):

{ "error": "Invalid query parameter values" }

3️⃣ GET /countries/:name

Retrieve a single country by its name.

Example:
GET /countries/Nigeria

Response (200 OK):

{
  "id": 1,
  "name": "Nigeria",
  "capital": "Abuja",
  "region": "Africa",
  "population": 206139589,
  "currency_code": "NGN",
  "exchange_rate": 1600.23,
  "estimated_gdp": 25767448125.2,
  "flag_url": "https://flagcdn.com/ng.svg",
  "last_refreshed_at": "2025-10-22T18:00:00Z"
}


Error (404):

{ "error": "Country not found" }

4️⃣ DELETE /countries/:name

Deletes a specific country record.

Example:
DELETE /countries/Ghana

Response (204 No Content):
Empty body.

Error (404):

{ "error": "Country not found" }

5️⃣ GET /status

Returns total number of countries and last refresh timestamp.

Response (200 OK):

{
  "total_countries": 250,
  "last_refreshed_at": "2025-10-22T18:00:00Z"
}

6️⃣ GET /countries/image

Serves the generated summary image from /cache/summary.png.

Success (200 OK):

Displays image (content-type: image/png)

Error (404):

{ "error": "Summary image not found" }

⚠️ Error Handling
Status Code	Meaning	Example JSON
400	Bad Request	{ "error": "Validation failed" }
404	Not Found	{ "error": "Country not found" }
422	Unprocessable Entity	{ "error": "Invalid data type" }
503	External Source Error	{ "error": "External data source unavailable" }
500	Internal Server Error	{ "error": "Internal server error" }
🧩 Dependencies
"dependencies": {
  "axios"
  "canvas"
  "cors"
  "dotenv"
  "express"
  "knex"
  "mysql2"
}

🧮 Example .env.example
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=country_currency_api

